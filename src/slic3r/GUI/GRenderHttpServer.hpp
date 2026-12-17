#ifndef slic3r_GUI_GRenderHttpServer_hpp_
#define slic3r_GUI_GRenderHttpServer_hpp_

#include <atomic>
#include <cstdint>
#include <memory>
#include <mutex>
#include <set>
#include <string>
#include <thread>

#include <boost/asio/io_context.hpp>
#include <boost/asio/ip/tcp.hpp>
#include <boost/filesystem/path.hpp>

namespace Slic3r {
namespace GUI {

class GRenderHttpServer
{
public:
    GRenderHttpServer();
    ~GRenderHttpServer();

    GRenderHttpServer(const GRenderHttpServer&) = delete;
    GRenderHttpServer& operator=(const GRenderHttpServer&) = delete;
    GRenderHttpServer(GRenderHttpServer&&) = delete;
    GRenderHttpServer& operator=(GRenderHttpServer&&) = delete;

    // Bind strictly to 127.0.0.1:0, generate random path token, and start background io_context thread.
    bool start(const boost::filesystem::path& static_root, const boost::filesystem::path& data_root);

    // Cancel active connections, stop io_context, and join worker thread safely.
    void stop();

    bool is_running() const { return m_running.load(std::memory_order_acquire); }
    uint16_t port() const { return m_port.load(std::memory_order_acquire); }
    std::string token() const { return m_token; }
    std::string entry_url(const std::string& query = std::string()) const;

    static std::string mime_type_for_extension(const std::string& ext_lower);
    static boost::filesystem::path resolve_safe_path(const boost::filesystem::path& root_dir, const std::string& rel_url_path);

private:
    class Session;
    friend class Session;

    void do_accept();
    void register_session(const std::shared_ptr<Session>& session);
    void unregister_session(Session* session);

    boost::filesystem::path m_static_root;
    boost::filesystem::path m_data_root;
    std::string m_token;

    boost::asio::io_context m_ioc;
    boost::asio::ip::tcp::acceptor m_acceptor;
    std::thread m_thread;

    std::mutex m_sessions_mutex;
    std::set<std::weak_ptr<Session>, std::owner_less<std::weak_ptr<Session>>> m_sessions;

    std::atomic<uint16_t> m_port{ 0 };
    std::atomic<bool> m_running{ false };
    std::atomic<bool> m_stopping{ false };
};

} // namespace GUI
} // namespace Slic3r

#endif // slic3r_GUI_GRenderHttpServer_hpp_
