"""
Smart Campus Management System - Local HTTP Server
Serves the student portal on http://localhost:5173 and automatically opens the browser.
"""

import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 5173
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Enable CORS and disable aggressive caching for smooth demo development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        super().end_headers()

def run():
    os.chdir(DIRECTORY)
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            url = f"http://localhost:{PORT}/"
            print("=" * 65)
            print("  🏫 APEX SMART CAMPUS MANAGEMENT SYSTEM - STUDENT PORTAL")
            print("=" * 65)
            print(f"  Portal running live at: {url}")
            print("  Press Ctrl+C to stop the server.")
            print("=" * 65)
            
            # Open browser automatically
            try:
                webbrowser.open(url)
            except Exception as e:
                print(f"Could not open browser automatically: {e}")
                
            httpd.serve_forever()
    except OSError as e:
        if e.errno == 98 or e.winerror == 10048:
            print(f"Port {PORT} is already in use. Trying port 5174...")
            # Fallback to alternate port
            with socketserver.TCPServer(("", 5174), Handler) as httpd:
                url = "http://localhost:5174/"
                print(f"Portal running at: {url}")
                webbrowser.open(url)
                httpd.serve_forever()
        else:
            raise

if __name__ == "__main__":
    run()
