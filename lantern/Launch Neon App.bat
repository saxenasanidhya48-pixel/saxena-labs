@echo off
title Neon RGB Studio Launcher
cd /d "%~dp0"

echo ======================================================
echo    Launching Neon RGB PC Studio Desktop App
echo ======================================================

:: Check if server is already running on port 3000
netstat -ano | findstr ":3000" >nul
if %errorlevel% neq 0 (
    echo Starting local background server...
    start /b node server.js
    timeout /t 1 /nobreak >nul
)

:: Launch standalone App Window (Edge or Chrome --app mode)
start msedge --app=http://localhost:3000 2>nul || start chrome --app=http://localhost:3000 2>nul || start http://localhost:3000

echo.
echo Desktop App is running in standalone window!
echo (You can close this launcher window anytime)
timeout /t 3 >nul
exit
