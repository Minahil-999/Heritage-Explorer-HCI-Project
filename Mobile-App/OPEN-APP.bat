@echo off
title Heritage Explorer Mobile App
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"

echo ========================================================
echo   HERITAGE EXPLORER - Mobile App Preview
echo ========================================================
echo.

if not exist "node_modules" (
  echo Installing dependencies first...
  call "C:\Program Files\nodejs\npm.cmd" install --prefer-offline --no-audit --no-fund
)

if not exist "dist\index.html" (
  echo Building mobile app for browser preview...
  call "C:\Program Files\nodejs\npm.cmd" run build
)

echo Starting local server on http://127.0.0.1:4174 ...
echo Keep this window open while using the mobile app.
echo Press Ctrl+C to stop the server.
echo.

start "" cmd /c "timeout /t 2 /nobreak >nul && start http://127.0.0.1:4174"
call "C:\Program Files\nodejs\npm.cmd" run preview -- --port 4174 --host 127.0.0.1
pause
