#!/usr/bin/env python3
"""
Simple HTTP server to serve Cinemo frontend
Run: python serve_frontend.py
"""

import http.server
import socketserver
import os
from pathlib import Path

PORT = 3000
BUILD_DIR = Path(__file__).parent / "frontend" / "build"

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BUILD_DIR), **kwargs)
    
    def do_GET(self):
        # Route all 404s to index.html for React Router
        if self.path == '/':
            self.path = '/index.html'
        elif '.' not in Path(self.path).name:  # No file extension = route
            self.path = '/index.html'
        
        return super().do_GET()
    
    def end_headers(self):
        # Add PWA cache headers
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('Service-Worker-Allowed', '/')
        return super().end_headers()

if __name__ == '__main__':
    if not BUILD_DIR.exists():
        print(f"❌ Error: {BUILD_DIR} not found!")
        print("Run: npm run build (from frontend/)")
        exit(1)
    
    Handler = MyHTTPRequestHandler
    
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"✅ Frontend server running")
        print(f"📍 Open: http://localhost:{PORT}")
        print(f"📁 Serving from: {BUILD_DIR}")
        print(f"")
        print("Press Ctrl+C to stop")
        print("")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n✋ Server stopped")
