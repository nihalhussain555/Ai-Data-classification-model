#!/bin/bash
# Quick Start Script for AI Data Classification Project
# This script starts both frontend and backend

echo ""
echo "========================================================="
echo "AI Data Classification - Quick Start"
echo "========================================================="
echo ""
echo "Starting Backend and Frontend..."
echo ""

# Start Backend
echo "[1/2] Starting Backend (Flask)..."
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py &
BACKEND_PID=$!

# Wait for backend to initialize
sleep 3

# Start Frontend
echo "[2/2] Starting Frontend (React)..."
cd ../frontend
npm install
npm start &
FRONTEND_PID=$!

echo ""
echo "========================================================="
echo "Setup Complete!"
echo "========================================================="
echo ""
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Frontend will open automatically when ready."
echo ""
echo "Press Ctrl+C to stop all services."
echo ""

# Keep the script running
wait
