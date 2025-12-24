# TaskFlow Lite - Start Script
# This script refreshes PATH and starts the development server

# Refresh PATH environment variable
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Write-Host "Starting TaskFlow Lite..." -ForegroundColor Green
Write-Host ""

# Check if npm is available
try {
    $npmVersion = npm --version
    Write-Host "npm version: $npmVersion" -ForegroundColor Cyan
    Write-Host ""
    
    # Start the server
    npm start
} catch {
    Write-Host "Error: npm not found. Please ensure Node.js is installed." -ForegroundColor Red
    Write-Host "Download Node.js from: https://nodejs.org/" -ForegroundColor Yellow
    pause
}

