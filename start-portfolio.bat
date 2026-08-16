@echo off
title Launching Prateek's Portfolio Website...
echo ========================================================
echo   🚀 STARTING FULL-STACK PORTFOLIO WEBSITE
echo ========================================================
echo.

set JAVA_HOME=C:\Program Files\Java\jdk-17

echo 1. Starting Spring Boot Backend (Port 8080)...
start "Portfolio Backend Server (Spring Boot)" cmd /k "cd /d %~dp0portfolio-backend && set JAVA_HOME=C:\Program Files\Java\jdk-17 && mvn spring-boot:run"

echo 2. Starting Angular Frontend (Port 4200)...
start "Portfolio Frontend Server (Angular)" cmd /k "cd /d %~dp0portfolio-frontend && npm start"

echo.
echo ⏳ Waiting for servers to initialize...
timeout /t 5 /nobreak > NUL

echo 3. Opening Portfolio Website in your Browser...
start http://localhost:4200

echo.
echo ========================================================
echo   ✅ SUCCESS! Both servers are launching in separate windows.
echo   • Public Portfolio: http://localhost:4200
echo   • Admin Panel:     http://localhost:4200/admin/login
echo   • Backend API:      http://localhost:8080
echo ========================================================
echo.
pause
