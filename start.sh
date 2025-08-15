#!/bin/bash

echo "🚀 Starting Nostr Classroom..."
echo

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to start Python server
start_python() {
    echo "✅ Found Python"
    echo "🌐 Starting server with Python..."
    python3 start.py || python start.py
}

# Function to start Node.js server
start_node() {
    echo "✅ Found Node.js"
    echo "🌐 Starting server with Node.js..."
    npx http-server -p 8000 -o
}

# Function to try alternative methods
try_alternatives() {
    echo "💡 Trying alternative methods..."
    echo
    
    if command_exists php; then
        echo "✅ Found PHP"
        echo "🌐 Starting server with PHP..."
        echo "📡 Server will be at: http://localhost:8000"
        echo "✋ Press Ctrl+C to stop"
        echo
        sleep 2
        open http://localhost:8000/test.html 2>/dev/null || xdg-open http://localhost:8000/test.html 2>/dev/null &
        php -S localhost:8000
        exit 0
    fi
    
    if command_exists ruby; then
        echo "✅ Found Ruby"
        echo "🌐 Starting server with Ruby..."
        echo "📡 Server will be at: http://localhost:8000"
        echo "✋ Press Ctrl+C to stop"
        echo
        sleep 2
        open http://localhost:8000/test.html 2>/dev/null || xdg-open http://localhost:8000/test.html 2>/dev/null &
        ruby -run -e httpd . -p 8000
        exit 0
    fi
    
    echo "❌ No suitable HTTP server found."
    echo
    echo "📖 Please install one of the following:"
    echo "   - Python 3: https://python.org"
    echo "   - Node.js: https://nodejs.org" 
    echo "   - PHP: https://php.net"
    echo
    echo "💡 Or use any other HTTP server like:"
    echo "   - Apache"
    echo "   - Nginx" 
    echo "   - Live Server (VS Code extension)"
    exit 1
}

# Main logic
echo "📋 Checking for available servers..."

if command_exists python3; then
    start_python
elif command_exists python; then
    start_python
elif command_exists node; then
    start_node
else
    try_alternatives
fi
