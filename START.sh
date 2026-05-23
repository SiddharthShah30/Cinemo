#!/bin/bash
# Cinemo Full Stack Startup Script (macOS/Linux)
# Starts Backend API and Frontend Web App

clear

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║           🎬 CINEMO STREAMING APP - Full Stack                ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js not found!"
    echo ""
    echo "Install from: https://nodejs.org"
    echo ""
    exit 1
fi

echo "✅ Node.js ready"
echo ""

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "========================================"
echo "Starting Backend API..."
echo "========================================"

cd backend
npm start &
BACKEND_PID=$!

echo "✅ Backend started (PID: $BACKEND_PID)"
sleep 3

cd ..

echo ""
echo "========================================"
echo "Starting Frontend Web App..."
echo "========================================"

cd frontend
npm start &
FRONTEND_PID=$!

echo "✅ Frontend started (PID: $FRONTEND_PID)"

echo ""
echo "========================================"
echo "🚀 Cinemo is running!"
echo "========================================"
echo ""
echo "📱 Access your app:"
echo "   Web: http://localhost:3000"
echo "   API: http://localhost:5000"
echo ""
echo "📋 Next steps:"
echo "   1. Open http://localhost:3000"
echo "   2. Register a new account"
echo "   3. Search for content"
echo "   4. Click play to watch"
echo "   5. Try dark/light mode"
echo ""
echo "⚠️  Press Ctrl+C to stop (will stop both services)"
echo ""

# Handle cleanup on exit
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" EXIT

wait
