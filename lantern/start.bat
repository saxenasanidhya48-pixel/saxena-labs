@echo off
title Neon RGB Controller - Magic Lantern
cd /d "%~dp0"
echo ======================================================
echo    Starting Neon RGB PC Controller (Magic Lantern)
echo ======================================================
echo.
node server.js
pause
