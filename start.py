#!/usr/bin/env python3
"""
Simple HTTP server to run Nostr Classroom
Usage: python start.py [port]
"""
import sys
import webbrowser
import time
from http.server import HTTPServer, SimpleHTTPRequestHandler
import threading

def start_server(port=8000):
    """Start HTTP server on specified port"""
    server_address = ('localhost', port)
    
    class QuietHTTPRequestHandler(SimpleHTTPRequestHandler):
        def log_message(self, format, *args):
            # Only log errors, not every request
            if args[1] not in ['200', '304']:
                super().log_message(format, *args)
    
    httpd = HTTPServer(server_address, QuietHTTPRequestHandler)
    
    print(f"🚀 Starting Nostr Classroom server...")
    print(f"📡 Server running at: http://localhost:{port}")
    print(f"🔗 Main app: http://localhost:{port}/index.html")
    print(f"🧪 Debug test: http://localhost:{port}/test.html")
    print(f"📖 Demo guide: http://localhost:{port}/demo.html")
    print(f"\n✋ Press Ctrl+C to stop the server\n")
    
    # Open browser after a short delay
    def open_browser():
        time.sleep(1)
        print("🌐 Opening browser...")
        webbrowser.open(f'http://localhost:{port}/test.html')
    
    browser_thread = threading.Thread(target=open_browser)
    browser_thread.daemon = True
    browser_thread.start()
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\n👋 Shutting down server...")
        httpd.server_close()

if __name__ == "__main__":
    port = 8000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print("Invalid port number. Using default port 8000.")
    
    start_server(port)
