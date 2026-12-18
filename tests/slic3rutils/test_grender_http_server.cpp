#include <catch2/catch_all.hpp>

#include "libslic3r/AppConfig.hpp"
#include "slic3r/GUI/GRenderHttpServer.hpp"

#include <boost/asio/connect.hpp>
#include <boost/asio/io_context.hpp>
#include <boost/asio/ip/tcp.hpp>
#include <boost/asio/read.hpp>
#include <boost/asio/read_until.hpp>
#include <boost/asio/streambuf.hpp>
#include <boost/asio/write.hpp>
#include <boost/filesystem/operations.hpp>
#include <boost/nowide/fstream.hpp>

#include <cctype>
#include <string>
#include <vector>

using namespace Slic3r::GUI;
namespace asio = boost::asio;
using tcp      = asio::ip::tcp;

namespace {

struct HttpResponseData
{
    int status_code = 0;
    std::string headers_raw;
    std::string body;
};

HttpResponseData http_get_loopback(uint16_t port, const std::string& target, const std::string& method = "GET")
{
    asio::io_context ioc;
    tcp::socket sock(ioc);
    tcp::endpoint ep(asio::ip::make_address_v4("127.0.0.1"), port);
    sock.connect(ep);

    const std::string req = method + " " + target + " HTTP/1.1\r\nHost: 127.0.0.1:" + std::to_string(port) + "\r\nConnection: close\r\n\r\n";
    asio::write(sock, asio::buffer(req));

    asio::streambuf buf;
    boost::system::error_code ec;
    asio::read(sock, buf, asio::transfer_all(), ec);

    std::istream is(&buf);
    std::string full((std::istreambuf_iterator<char>(is)), std::istreambuf_iterator<char>());

    HttpResponseData res;
    const size_t hdr_end = full.find("\r\n\r\n");
    REQUIRE(hdr_end != std::string::npos);

    res.headers_raw = full.substr(0, hdr_end);
    res.body        = full.substr(hdr_end + 4);

    const size_t sp1 = res.headers_raw.find(' ');
    REQUIRE(sp1 != std::string::npos);
    res.status_code = std::stoi(res.headers_raw.substr(sp1 + 1, 3));
    return res;
}

std::string to_lower_copy(std::string s)
{
    for (char& ch : s)
        ch = static_cast<char>(std::tolower(static_cast<unsigned char>(ch)));
    return s;
}

struct TempDirGuard
{
    boost::filesystem::path dir;
    explicit TempDirGuard(const std::string& name)
    {
        dir = boost::filesystem::temp_directory_path() / boost::filesystem::unique_path(name + "_%%%%-%%%%");
        boost::filesystem::create_directories(dir);
    }
    ~TempDirGuard()
    {
        boost::system::error_code ec;
        boost::filesystem::remove_all(dir, ec);
    }
};

void write_text_file(const boost::filesystem::path& p, const std::string& content)
{
    boost::filesystem::create_directories(p.parent_path());
    boost::nowide::ofstream ofs(p, std::ios::binary | std::ios::trunc);
    REQUIRE(ofs.is_open());
    ofs.write(content.data(), static_cast<std::streamsize>(content.size()));
    ofs.flush();
    REQUIRE(ofs.good());
}

} // namespace

TEST_CASE("GRender AppConfig default for enable_grender_preview is false", "[GRender][AppConfig]")
{
    Slic3r::AppConfig cfg;
    REQUIRE(cfg.get("enable_grender_preview") == "false");
    REQUIRE_FALSE(cfg.get_bool("enable_grender_preview"));
}

TEST_CASE("GRenderHttpServer binds loopback, enforces token & traversal safety, serves MIME types, and streams large G-code", "[GRender][HttpServer]")
{
    TempDirGuard static_guard("grender_test_static");
    TempDirGuard data_guard("grender_test_data");

    write_text_file(static_guard.dir / "index.html", "<!doctype html><html><body>GRender</body></html>");
    write_text_file(static_guard.dir / "assets" / "app.js", "console.log('ok');");
    write_text_file(static_guard.dir / "assets" / "style.css", "body{margin:0}");
    write_text_file(static_guard.dir / "assets" / "module.wasm", std::string("\x00\x61\x73\x6d", 4));
    write_text_file(static_guard.dir / "hdri" / "studio.hdr", "HDRDATA");

    // Generate ~2 MB G-code (> 30 chunks of 64KB) to exercise streaming transfer
    std::string large_gcode;
    large_gcode.reserve(2 * 1024 * 1024 + 1024);
    const std::string line = "G1 X10.500 Y20.250 E0.04215 F1800\n";
    while (large_gcode.size() < 2 * 1024 * 1024)
        large_gcode += line;
    write_text_file(data_guard.dir / "job.gcode", large_gcode);
    write_text_file(data_guard.dir / "meta.json", R"({"fileName":"benchy.gcode","layerHeight":0.2})");
    write_text_file(data_guard.dir / "assembly_test" / "plate_1.gcode", "; printing object part id:1 copy 0\nG1 X1\n");
    write_text_file(data_guard.dir / "assembly_test" / "3dmodel.model", "<model/>");

    GRenderHttpServer server;
    REQUIRE(server.start(static_guard.dir, data_guard.dir));
    REQUIRE(server.is_running());
    REQUIRE(server.port() > 0);
    REQUIRE(server.token().size() >= 16);

    const uint16_t port = server.port();
    const std::string prefix = "/" + server.token() + "/";

    SECTION("Serves static routes with exact MIME types")
    {
        auto r_root = http_get_loopback(port, prefix);
        REQUIRE(r_root.status_code == 200);
        REQUIRE(to_lower_copy(r_root.headers_raw).find("content-type: text/html; charset=utf-8") != std::string::npos);
        REQUIRE(r_root.body.find("GRender") != std::string::npos);

        const std::string lang_entry = server.entry_url("embedded=1&empty=1&lang=zh_TW");
        REQUIRE(lang_entry.find("?embedded=1&empty=1&lang=zh_TW") != std::string::npos);
        auto r_lang_entry = http_get_loopback(port, prefix + "index.html?embedded=1&empty=1&lang=zh_TW");
        REQUIRE(r_lang_entry.status_code == 200);
        REQUIRE(r_lang_entry.body.find("GRender") != std::string::npos);

        auto r_js = http_get_loopback(port, prefix + "assets/app.js");
        REQUIRE(r_js.status_code == 200);
        REQUIRE(to_lower_copy(r_js.headers_raw).find("content-type: application/javascript") != std::string::npos);

        auto r_css = http_get_loopback(port, prefix + "assets/style.css");
        REQUIRE(r_css.status_code == 200);
        REQUIRE(to_lower_copy(r_css.headers_raw).find("content-type: text/css") != std::string::npos);

        auto r_wasm = http_get_loopback(port, prefix + "assets/module.wasm");
        REQUIRE(r_wasm.status_code == 200);
        REQUIRE(to_lower_copy(r_wasm.headers_raw).find("content-type: application/wasm") != std::string::npos);

        auto r_hdr = http_get_loopback(port, prefix + "hdri/studio.hdr");
        REQUIRE(r_hdr.status_code == 200);
        REQUIRE(to_lower_copy(r_hdr.headers_raw).find("content-type: application/octet-stream") != std::string::npos);
        REQUIRE(r_hdr.body == "HDRDATA");
    }

    SECTION("Rejects missing/wrong token, non-GET methods, and directory traversal")
    {
        REQUIRE(http_get_loopback(port, "/index.html").status_code == 404);
        REQUIRE(http_get_loopback(port, "/wrongtoken/index.html").status_code == 404);
        REQUIRE(http_get_loopback(port, prefix + "index.html", "POST").status_code == 405);
        REQUIRE(http_get_loopback(port, prefix + "../secret.txt").status_code == 403);
        REQUIRE(http_get_loopback(port, prefix + "assets/%2e%2e/secret.txt").status_code == 403);
        REQUIRE(http_get_loopback(port, prefix + "assets\\app.js").status_code == 403);
        REQUIRE(http_get_loopback(port, prefix + "data/other.txt").status_code == 404);
    }

    SECTION("Streams multi-MB job.gcode and meta.json with no-store Cache-Control")
    {
        auto r_gcode = http_get_loopback(port, prefix + "data/job.gcode?_ts=123456");
        REQUIRE(r_gcode.status_code == 200);
        REQUIRE(to_lower_copy(r_gcode.headers_raw).find("content-type: text/plain; charset=utf-8") != std::string::npos);
        REQUIRE(to_lower_copy(r_gcode.headers_raw).find("cache-control: no-store") != std::string::npos);
        REQUIRE(r_gcode.body.size() == large_gcode.size());
        REQUIRE(r_gcode.body == large_gcode);

        auto r_meta = http_get_loopback(port, prefix + "data/meta.json?_ts=123456");
        REQUIRE(r_meta.status_code == 200);
        REQUIRE(to_lower_copy(r_meta.headers_raw).find("content-type: application/json") != std::string::npos);
        REQUIRE(to_lower_copy(r_meta.headers_raw).find("cache-control: no-store") != std::string::npos);
        REQUIRE(r_meta.body.find("benchy.gcode") != std::string::npos);
    }

    SECTION("Serves nested assembly session files from the data root")
    {
        auto r_gcode = http_get_loopback(port, prefix + "data/assembly_test/plate_1.gcode");
        REQUIRE(r_gcode.status_code == 200);
        REQUIRE(to_lower_copy(r_gcode.headers_raw).find("content-type: text/plain; charset=utf-8") != std::string::npos);
        REQUIRE(to_lower_copy(r_gcode.headers_raw).find("cache-control: no-store") != std::string::npos);
        REQUIRE(r_gcode.body.find("printing object") != std::string::npos);

        auto r_model = http_get_loopback(port, prefix + "data/assembly_test/3dmodel.model");
        REQUIRE(r_model.status_code == 200);
        REQUIRE(r_model.body == "<model/>");

        REQUIRE(http_get_loopback(port, prefix + "data/assembly_test/%2e%2e/secret.txt").status_code == 404);
    }

    SECTION("Clean stop and restart cycle")
    {
        server.stop();
        REQUIRE_FALSE(server.is_running());
        REQUIRE(server.port() == 0);

        REQUIRE(server.start(static_guard.dir, data_guard.dir));
        REQUIRE(server.is_running());
        REQUIRE(server.port() > 0);
        auto r = http_get_loopback(server.port(), "/" + server.token() + "/index.html");
        REQUIRE(r.status_code == 200);
        server.stop();
    }
}
