#include "GRenderHttpServer.hpp"

#include <algorithm>
#include <array>
#include <cctype>
#include <iomanip>
#include <random>
#include <sstream>
#include <vector>

#include <boost/algorithm/string/case_conv.hpp>
#include <boost/asio/post.hpp>
#include <boost/asio/write.hpp>
#include <boost/beast/core.hpp>
#include <boost/beast/http.hpp>
#include <boost/filesystem/operations.hpp>
#include <boost/log/trivial.hpp>
#include <boost/nowide/fstream.hpp>

namespace beast = boost::beast;
namespace http  = beast::http;
namespace asio  = boost::asio;
using tcp       = asio::ip::tcp;

namespace Slic3r {
namespace GUI {

namespace {

constexpr size_t kStreamChunkBytes = 65536;

std::string generate_random_token()
{
    std::random_device rd;
    std::mt19937_64 gen((static_cast<uint64_t>(rd()) << 32) ^ static_cast<uint64_t>(rd()));
    std::ostringstream oss;
    oss << std::hex << std::setfill('0') << std::setw(16) << gen() << std::setw(16) << gen();
    return oss.str();
}

int hex_val(char c)
{
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'a' && c <= 'f') return 10 + (c - 'a');
    if (c >= 'A' && c <= 'F') return 10 + (c - 'A');
    return -1;
}

bool percent_decode_path(const std::string& in, std::string& out)
{
    out.clear();
    out.reserve(in.size());
    for (size_t i = 0; i < in.size(); ++i) {
        if (in[i] == '%') {
            if (i + 2 >= in.size())
                return false;
            int hi = hex_val(in[i + 1]);
            int lo = hex_val(in[i + 2]);
            if (hi < 0 || lo < 0)
                return false;
            char ch = static_cast<char>((hi << 4) | lo);
            if (ch == '\0')
                return false;
            out.push_back(ch);
            i += 2;
        } else {
            if (in[i] == '\0')
                return false;
            out.push_back(in[i]);
        }
    }
    return true;
}

bool is_path_within_root(const boost::filesystem::path& root_canon, const boost::filesystem::path& cand_canon)
{
    auto r_it = root_canon.begin();
    auto c_it = cand_canon.begin();
    while (r_it != root_canon.end() && c_it != cand_canon.end()) {
        if (*r_it != *c_it)
            return false;
        ++r_it;
        ++c_it;
    }
    return r_it == root_canon.end();
}

} // namespace

class GRenderHttpServer::Session : public std::enable_shared_from_this<GRenderHttpServer::Session>
{
public:
    Session(GRenderHttpServer& server, tcp::socket socket)
        : m_server(server)
        , m_socket(std::move(socket))
    {
    }

    ~Session()
    {
        m_server.unregister_session(this);
    }

    void start()
    {
        do_read();
    }

    void force_close()
    {
        std::lock_guard<std::mutex> lock(m_socket_mutex);
        boost::system::error_code ec;
        m_socket.cancel(ec);
        m_socket.shutdown(tcp::socket::shutdown_both, ec);
        m_socket.close(ec);
    }

private:
    void do_read()
    {
        if (m_server.m_stopping.load(std::memory_order_acquire))
            return;

        m_req = {};
        http::async_read(
            m_socket,
            m_buffer,
            m_req,
            [self = shared_from_this()](beast::error_code ec, std::size_t /*bytes_transferred*/) {
                self->on_read(ec);
            });
    }

    void send_error_response(http::status status, const std::string& body)
    {
        std::ostringstream oss;
        oss << "HTTP/1.1 " << static_cast<unsigned>(status) << " " << http::obsolete_reason(status) << "\r\n"
            << "Content-Type: text/plain; charset=utf-8\r\n"
            << "Content-Length: " << body.size() << "\r\n"
            << "Cache-Control: no-store\r\n"
            << "X-Content-Type-Options: nosniff\r\n"
            << "Connection: close\r\n\r\n";
        if (m_req.method() != http::verb::head)
            oss << body;
        m_header_buf = oss.str();

        asio::async_write(
            m_socket,
            asio::buffer(m_header_buf),
            [self = shared_from_this()](beast::error_code /*ec*/, std::size_t /*bytes*/) {
                self->close_gracefully();
            });
    }

    void on_read(beast::error_code ec)
    {
        if (ec || m_server.m_stopping.load(std::memory_order_acquire))
            return;

        const http::verb method = m_req.method();
        if (method != http::verb::get && method != http::verb::head) {
            send_error_response(http::status::method_not_allowed, "Method Not Allowed");
            return;
        }

        std::string target = std::string(m_req.target());
        if (auto qpos = target.find('?'); qpos != std::string::npos)
            target.resize(qpos);
        if (auto fpos = target.find('#'); fpos != std::string::npos)
            target.resize(fpos);

        const std::string prefix = "/" + m_server.m_token + "/";
        if (target.size() < prefix.size() || target.compare(0, prefix.size(), prefix) != 0) {
            send_error_response(http::status::not_found, "Not Found");
            return;
        }

        const std::string subpath = target.substr(prefix.size());
        boost::filesystem::path file_path;
        std::string mime_type;
        std::string cache_control;

        if (subpath == "data/job.gcode") {
            file_path     = m_server.m_data_root / "job.gcode";
            mime_type     = "text/plain; charset=utf-8";
            cache_control = "no-store, no-cache, must-revalidate";
        } else if (subpath == "data/meta.json") {
            file_path     = m_server.m_data_root / "meta.json";
            mime_type     = "application/json";
            cache_control = "no-store, no-cache, must-revalidate";
        } else if (subpath == "data" || subpath.rfind("data/", 0) == 0) {
            // Assembly sessions stage their G-code + metadata files under
            // <data root>/assembly_<sessionId>/. Serve any file below the
            // data root through the same traversal-safe resolver.
            const std::string rel_path = subpath.size() > 5 ? subpath.substr(5) : std::string();
            file_path = GRenderHttpServer::resolve_safe_path(m_server.m_data_root, rel_path);
            if (file_path.empty()) {
                send_error_response(http::status::not_found, "Not Found");
                return;
            }
            mime_type     = GRenderHttpServer::mime_type_for_extension(
                boost::algorithm::to_lower_copy(file_path.extension().string()));
            cache_control = "no-store, no-cache, must-revalidate";
        } else {
            file_path = GRenderHttpServer::resolve_safe_path(m_server.m_static_root, subpath);
            if (file_path.empty()) {
                send_error_response(http::status::forbidden, "Forbidden");
                return;
            }
            const std::string ext = boost::algorithm::to_lower_copy(file_path.extension().string());
            mime_type             = GRenderHttpServer::mime_type_for_extension(ext);
            cache_control         = "no-cache";
        }

        boost::system::error_code fs_ec;
        if (!boost::filesystem::is_regular_file(file_path, fs_ec)) {
            send_error_response(http::status::not_found, "Not Found");
            return;
        }

        const uintmax_t file_size = boost::filesystem::file_size(file_path, fs_ec);
        if (fs_ec) {
            send_error_response(http::status::not_found, "Not Found");
            return;
        }

        m_file.open(file_path, std::ios::binary);
        if (!m_file.is_open()) {
            send_error_response(http::status::not_found, "Not Found");
            return;
        }

        m_remaining_bytes = static_cast<uint64_t>(file_size);
        m_is_head         = (method == http::verb::head);

        std::ostringstream oss;
        oss << "HTTP/1.1 200 OK\r\n"
            << "Content-Type: " << mime_type << "\r\n"
            << "Content-Length: " << file_size << "\r\n"
            << "Cache-Control: " << cache_control << "\r\n"
            << "X-Content-Type-Options: nosniff\r\n"
            << "Connection: close\r\n\r\n";
        m_header_buf = oss.str();

        asio::async_write(
            m_socket,
            asio::buffer(m_header_buf),
            [self = shared_from_this()](beast::error_code write_ec, std::size_t /*bytes*/) {
                if (write_ec || self->m_server.m_stopping.load(std::memory_order_acquire)) {
                    self->close_gracefully();
                    return;
                }
                if (self->m_is_head || self->m_remaining_bytes == 0) {
                    self->close_gracefully();
                    return;
                }
                self->stream_next_chunk();
            });
    }

    void stream_next_chunk()
    {
        if (m_server.m_stopping.load(std::memory_order_acquire) || m_remaining_bytes == 0) {
            close_gracefully();
            return;
        }

        const size_t to_read = static_cast<size_t>(std::min<uint64_t>(m_remaining_bytes, kStreamChunkBytes));
        m_file.read(m_chunk_buf.data(), static_cast<std::streamsize>(to_read));
        const std::streamsize bytes_read = m_file.gcount();
        if (bytes_read <= 0) {
            close_gracefully();
            return;
        }

        m_remaining_bytes -= static_cast<uint64_t>(bytes_read);
        asio::async_write(
            m_socket,
            asio::buffer(m_chunk_buf.data(), static_cast<size_t>(bytes_read)),
            [self = shared_from_this()](beast::error_code write_ec, std::size_t /*bytes*/) {
                if (write_ec || self->m_server.m_stopping.load(std::memory_order_acquire)) {
                    self->close_gracefully();
                    return;
                }
                if (self->m_remaining_bytes == 0) {
                    self->close_gracefully();
                    return;
                }
                self->stream_next_chunk();
            });
    }

    void close_gracefully()
    {
        if (m_file.is_open())
            m_file.close();
        std::lock_guard<std::mutex> lock(m_socket_mutex);
        boost::system::error_code ec;
        m_socket.shutdown(tcp::socket::shutdown_send, ec);
        m_socket.close(ec);
    }

    GRenderHttpServer& m_server;
    std::mutex m_socket_mutex;
    tcp::socket m_socket;
    beast::flat_buffer m_buffer;
    http::request<http::string_body> m_req;
    std::string m_header_buf;
    boost::nowide::ifstream m_file;
    std::array<char, kStreamChunkBytes> m_chunk_buf{};
    uint64_t m_remaining_bytes{ 0 };
    bool m_is_head{ false };
};

GRenderHttpServer::GRenderHttpServer()
    : m_ioc(1)
    , m_acceptor(m_ioc)
{
}

GRenderHttpServer::~GRenderHttpServer()
{
    stop();
}

bool GRenderHttpServer::start(const boost::filesystem::path& static_root, const boost::filesystem::path& data_root)
{
    stop();

    boost::system::error_code ec;
    m_static_root = boost::filesystem::weakly_canonical(static_root, ec);
    if (ec)
        m_static_root = static_root;

    ec.clear();
    m_data_root = boost::filesystem::weakly_canonical(data_root, ec);
    if (ec)
        m_data_root = data_root;

    m_token = generate_random_token();
    m_stopping.store(false, std::memory_order_release);
    m_ioc.restart();

    const tcp::endpoint endpoint(asio::ip::make_address_v4("127.0.0.1"), 0);
    m_acceptor.open(endpoint.protocol(), ec);
    if (ec) {
        BOOST_LOG_TRIVIAL(error) << "GRenderHttpServer: failed to open acceptor: " << ec.message();
        return false;
    }

    m_acceptor.set_option(asio::socket_base::reuse_address(true), ec);
    m_acceptor.bind(endpoint, ec);
    if (ec) {
        BOOST_LOG_TRIVIAL(error) << "GRenderHttpServer: failed to bind 127.0.0.1:0: " << ec.message();
        m_acceptor.close(ec);
        return false;
    }

    m_acceptor.listen(asio::socket_base::max_listen_connections, ec);
    if (ec) {
        BOOST_LOG_TRIVIAL(error) << "GRenderHttpServer: failed to listen: " << ec.message();
        m_acceptor.close(ec);
        return false;
    }

    const tcp::endpoint local_ep = m_acceptor.local_endpoint(ec);
    if (ec || local_ep.port() == 0) {
        BOOST_LOG_TRIVIAL(error) << "GRenderHttpServer: failed to query bound port: " << ec.message();
        m_acceptor.close(ec);
        return false;
    }

    m_port.store(local_ep.port(), std::memory_order_release);
    m_running.store(true, std::memory_order_release);

    do_accept();
    m_thread = std::thread([this]() {
        try {
            m_ioc.run();
        } catch (const std::exception& ex) {
            BOOST_LOG_TRIVIAL(error) << "GRenderHttpServer io_context exception: " << ex.what();
        }
    });

    BOOST_LOG_TRIVIAL(info) << "GRenderHttpServer listening on 127.0.0.1:" << m_port.load();
    return true;
}

void GRenderHttpServer::stop()
{
    m_stopping.store(true, std::memory_order_release);

    // Stop the single-threaded io_context and join first so no handler runs concurrently
    // while we close the acceptor and active sockets.
    m_ioc.stop();
    if (m_thread.joinable()) {
        m_thread.join();
    }

    boost::system::error_code ec;
    if (m_acceptor.is_open()) {
        m_acceptor.cancel(ec);
        m_acceptor.close(ec);
    }

    std::vector<std::shared_ptr<Session>> active_sessions;
    {
        std::lock_guard<std::mutex> lock(m_sessions_mutex);
        for (const auto& weak_sess : m_sessions) {
            if (auto s = weak_sess.lock())
                active_sessions.push_back(std::move(s));
        }
        m_sessions.clear();
    }

    for (const auto& sess : active_sessions) {
        sess->force_close();
    }

    m_port.store(0, std::memory_order_release);
    m_running.store(false, std::memory_order_release);
}

std::string GRenderHttpServer::entry_url(const std::string& query) const
{
    const uint16_t p = m_port.load(std::memory_order_acquire);
    if (p == 0 || m_token.empty())
        return {};
    std::string url = "http://127.0.0.1:" + std::to_string(p) + "/" + m_token + "/index.html";
    if (!query.empty()) {
        if (query[0] == '?')
            url += query;
        else
            url += "?" + query;
    }
    return url;
}

void GRenderHttpServer::do_accept()
{
    if (m_stopping.load(std::memory_order_acquire))
        return;

    m_acceptor.async_accept([this](beast::error_code ec, tcp::socket socket) {
        if (!ec && !m_stopping.load(std::memory_order_acquire)) {
            auto session = std::make_shared<Session>(*this, std::move(socket));
            register_session(session);
            session->start();
        }
        if (!m_stopping.load(std::memory_order_acquire) && m_acceptor.is_open()) {
            do_accept();
        }
    });
}

void GRenderHttpServer::register_session(const std::shared_ptr<Session>& session)
{
    std::lock_guard<std::mutex> lock(m_sessions_mutex);
    m_sessions.insert(session);
}

void GRenderHttpServer::unregister_session(Session* session)
{
    std::lock_guard<std::mutex> lock(m_sessions_mutex);
    for (auto it = m_sessions.begin(); it != m_sessions.end();) {
        auto sp = it->lock();
        if (!sp || sp.get() == session)
            it = m_sessions.erase(it);
        else
            ++it;
    }
}

std::string GRenderHttpServer::mime_type_for_extension(const std::string& ext_lower)
{
    if (ext_lower == ".js" || ext_lower == ".mjs")
        return "application/javascript";
    if (ext_lower == ".wasm")
        return "application/wasm";
    if (ext_lower == ".css")
        return "text/css";
    if (ext_lower == ".html" || ext_lower == ".htm")
        return "text/html; charset=utf-8";
    if (ext_lower == ".json")
        return "application/json";
    if (ext_lower == ".hdr")
        return "application/octet-stream";
    if (ext_lower == ".gcode" || ext_lower == ".gco" || ext_lower == ".g")
        return "text/plain; charset=utf-8";
    if (ext_lower == ".svg")
        return "image/svg+xml";
    if (ext_lower == ".png")
        return "image/png";
    if (ext_lower == ".ico")
        return "image/x-icon";
    return "application/octet-stream";
}

boost::filesystem::path GRenderHttpServer::resolve_safe_path(
    const boost::filesystem::path& root_dir,
    const std::string& rel_url_path)
{
    std::string decoded;
    if (!percent_decode_path(rel_url_path, decoded))
        return {};

    if (decoded.find('\\') != std::string::npos)
        return {};

    size_t start = 0;
    while (start < decoded.size() && decoded[start] == '/')
        ++start;
    std::string clean = decoded.substr(start);
    if (clean.empty())
        clean = "index.html";
    else if (clean.back() == '/')
        clean += "index.html";

    boost::filesystem::path rel_path;
    std::istringstream iss(clean);
    std::string segment;
    while (std::getline(iss, segment, '/')) {
        if (segment.empty())
            continue;
        if (segment == "." || segment == "..")
            return {};
        rel_path /= segment;
    }

    if (rel_path.empty())
        rel_path = "index.html";

    boost::system::error_code ec;
    const boost::filesystem::path root_canon = boost::filesystem::weakly_canonical(root_dir, ec);
    if (ec || root_canon.empty())
        return {};

    const boost::filesystem::path cand_canon = boost::filesystem::weakly_canonical(root_canon / rel_path, ec);
    if (ec || cand_canon.empty())
        return {};

    if (!is_path_within_root(root_canon, cand_canon))
        return {};

    return cand_canon;
}

} // namespace GUI
} // namespace Slic3r
