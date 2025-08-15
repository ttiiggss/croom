@echo off
echo 🚀 Starting Nostr Classroom...
echo.
echo 📋 Checking for Python...

python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python not found. Please install Python from https://python.org
    echo.
    echo 🌐 Trying alternative methods...
    echo.
    
    echo Checking for Node.js...
    node --version >nul 2>&1
    if %errorlevel% neq 0 (
        echo ❌ Node.js not found either.
        echo.
        echo 📖 Please install either Python or Node.js to run the server.
        echo Python: https://python.org
        echo Node.js: https://nodejs.org
        echo.
        echo 💡 Alternatively, you can use any other HTTP server like:
        echo    - XAMPP (https://www.apachefriends.org/)
        echo    - Live Server extension in VS Code
        echo    - IIS on Windows
        pause
        exit /b 1
    ) else (
        echo ✅ Found Node.js
        echo 🌐 Starting server with Node.js...
        npx http-server -p 8000 -o
        exit /b 0
    )
)

echo ✅ Found Python
echo 🌐 Starting server with Python...
python start.py

pause
