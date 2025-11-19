#!/bin/bash

echo "========================================"
echo "LEGAL.ai - Quick Setup Script"
echo "========================================"
echo ""

echo "[1/3] Checking if Node.js is installed..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please download and install Node.js from: https://nodejs.org/"
    exit 1
fi
echo "✓ Node.js is installed ($(node --version))"
echo ""

echo "[2/3] Checking if pnpm is installed..."
if ! command -v pnpm &> /dev/null; then
    echo "pnpm not found. Installing pnpm..."
    npm install -g pnpm
    if [ $? -ne 0 ]; then
        echo "ERROR: Failed to install pnpm"
        exit 1
    fi
fi
echo "✓ pnpm is installed ($(pnpm --version))"
echo ""

echo "[3/3] Installing project dependencies..."
pnpm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies"
    exit 1
fi
echo "✓ Dependencies installed"
echo ""

echo "========================================"
echo "Setup Complete! 🎉"
echo "========================================"
echo ""
echo "To start the development server, run:"
echo "  pnpm dev"
echo ""
echo "Then open your browser to: http://localhost:5173/"
echo ""
