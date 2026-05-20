#!/usr/bin/env python3
"""
Retail Inventory and Sales Management System
Run this script to start a local static server for the project.
"""
import http.server
import socketserver

PORT = 8000

class Handler(http.server.SimpleHTTPRequestHandler):
    """Serve files from the current directory."""
    pass

if __name__ == '__main__':
    with socketserver.TCPServer(('127.0.0.1', PORT), Handler) as httpd:
        print(f'Running local server at http://127.0.0.1:{PORT}')
        print('Press Ctrl+C to stop.')
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print('\nServer stopped.')
