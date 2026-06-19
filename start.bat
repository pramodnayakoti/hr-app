@echo off
echo ============================================
echo HR Application - Startup Script
echo ============================================

:: Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo Error installing dependencies. Please check your Node.js installation.
        pause
        exit /b 1
    )
)

:: Check server dependencies
if not exist "server\node_modules\" (
    echo Installing server dependencies...
    cd server
    call npm install
    cd ..
    if %errorlevel% neq 0 (
        echo Error installing server dependencies.
        pause
        exit /b 1
    )
)

:: Check client dependencies
if not exist "client\node_modules\" (
    echo Installing client dependencies...
    cd client
    call npm install
    cd ..
    if %errorlevel% neq 0 (
        echo Error installing client dependencies.
        pause
        exit /b 1
    )
)

echo.
echo Starting HR Application...
echo.
echo Backend: http://localhost:3001
echo Frontend: http://localhost:5173
echo.
echo Press CTRL+C to stop both servers
echo.

call npm run dev
pause
