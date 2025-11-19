@echo off
echo ========================================
echo LEGAL.ai - Quick Setup Script
echo ========================================
echo.

echo [1/3] Checking if Node.js is installed...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js is installed
echo.

echo [2/3] Checking if pnpm is installed...
where pnpm >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo pnpm not found. Installing pnpm...
    npm install -g pnpm
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Failed to install pnpm
        pause
        exit /b 1
    )
)
echo ✓ pnpm is installed
echo.

echo [3/3] Installing project dependencies...
pnpm install
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed
echo.

echo ========================================
echo Setup Complete! 🎉
echo ========================================
echo.
echo To start the development server, run:
echo   pnpm dev
echo.
echo Then open your browser to: http://localhost:5173/
echo.
pause
