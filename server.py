import http.server
import socketserver
import sys
import traceback

PORT = 8080

log_file = open("server.log", "w", buffering=1)
sys.stdout = log_file
sys.stderr = log_file

class SafeHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        super().end_headers()

SafeHTTPRequestHandler.extensions_map.update({
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.html': 'text/html',
})

socketserver.TCPServer.allow_reuse_address = True

try:
    print(f"Starting server on 127.0.0.1 at port {PORT}...")
    with socketserver.TCPServer(("127.0.0.1", PORT), SafeHTTPRequestHandler) as httpd:
        print(f"Server successfully started on http://127.0.0.1:{PORT}")
        httpd.serve_forever()
except Exception as e:
    print(f"Exception starting server: {e}")
    traceback.print_exc()
finally:
    log_file.close()
