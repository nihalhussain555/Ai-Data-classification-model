@echo off
REM Quick Start Script for AI Data Classification Project
REM This script starts both frontend and backend

echo.
echo =========================================================
echo AI Data Classification - Quick Start
echo =========================================================
echo.
echo Starting Backend and Frontend...
echo.

REM Start Backend
echo [1/2] Starting Backend (Flask)...
start cmd /k "cd backend && python -m venv venv && venv\Scripts\activate && pip install -r requirements.txt && python app.py"

REM Wait a moment for backend to initialize
timeout /t 3 /nobreak

REM Start Frontend
echo [2/2] Starting Frontend (React)...
start cmd /k "cd frontend && npm install && npm start"

echo.
echo =========================================================
echo Setup Complete!
echo =========================================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Frontend will open automatically when ready.
echo.
pause
