@echo off
REM Cinemo Full Stack Startup Script (Windows)
REM Starts Backend API and Frontend Web App

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║           🎬 CINEMO STREAMING APP - Full Stack                ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

cd /d "%~dp0"

REM Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Error: Node.js not found!
    echo.
    echo Install from: https://nodejs.org
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js ready
echo.

echo ========================================
echo Starting Backend API...
echo ========================================
start "Cinemo Backend" cmd /k "cd backend && npm start"

echo ✅ Backend started (http://localhost:5000)
echo.

timeout /t 3 /nobreak

echo ========================================
echo Starting Frontend Web App...
echo ========================================
start "Cinemo Frontend" cmd /k "cd frontend && npm start"

echo ✅ Frontend started (http://localhost:3000)
echo.

echo ========================================
echo 🚀 Cinemo is running!
echo ========================================
echo.
echo 📱 Access your app:
echo   Web: http://localhost:3000
echo   API: http://localhost:5000
echo.
echo 📋 Next steps:
echo   1. Open http://localhost:3000
echo   2. Register a new account
echo   3. Search for content
echo   4. Click play to watch
echo   5. Try dark/light mode
echo.
echo ⚠️  Close the backend/frontend windows to stop
echo.
pause
