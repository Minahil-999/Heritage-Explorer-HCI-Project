@echo off
title Heritage Explorer - Running Locally
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
echo ======================================================
echo   HERITAGE EXPLORER - Interactive Museum ^& Site Guide
echo ======================================================
echo.
echo Starting local server on http://127.0.0.1:4173 ...
echo Keep this window open while using the website.
echo Press Ctrl+C to stop the server.
echo.
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://127.0.0.1:4173"
call "C:\Program Files\nodejs\npm.cmd" run preview -- --port 4173 --host 127.0.0.1
pause
