@echo off
title Apex Smart Campus - Full Stack Portal (Node.js & MongoDB Atlas)
cls
echo ===================================================================
echo     APEX SMART CAMPUS MANAGEMENT SYSTEM - FULL STACK PORTAL
echo ===================================================================
echo.
echo  Starting Node.js & Express Backend with MongoDB Atlas...
echo.

cd /d "%~dp0backend"
if exist "..\..\nodejs\node.exe" (
    start "" "..\..\nodejs\node.exe" server.js
) else (
    where node >nul 2>nul
    if %errorlevel% equ 0 (
        start "" node server.js
    ) else (
        echo Node.js not detected in system PATH. Starting Python server fallback...
        cd /d "%~dp0"
        python serve.py
        goto end
    )
)

timeout /t 2 >nul
start "" "http://localhost:5000/"

:end
echo.
echo Server initialized at http://localhost:5000/
echo.
pause
