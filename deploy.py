#!/usr/bin/env python3
import http.server
import socketserver
import webbrowser
import threading
import time
import sys

PORT = 8000

def start_server():
    Handler = http.server.SimpleHTTPRequestHandler
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"🌐 本地服务器已启动: http://localhost:{PORT}")
        print(f"📁 服务目录: {sys.path[0]}")
        print("🔄 按 Ctrl+C 停止服务器")
        httpd.serve_forever()

def open_browser():
    time.sleep(1)
    webbrowser.open(f"http://localhost:{PORT}")

if __name__ == "__main__":
    server_thread = threading.Thread(target=start_server)
    server_thread.daemon = True
    server_thread.start()
    
    open_browser()
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n🛑 服务器已停止")
        sys.exit(0)
