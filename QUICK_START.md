# Quick Start Guide - TaskFlow Lite

## How to Run (PowerShell)

### Option 1: Use the Start Script (Easiest)
```powershell
cd taskflow-lite
.\start.ps1
```

### Option 2: Manual Command with PATH Refresh
```powershell
cd taskflow-lite
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
npm start
```

### Option 3: Restart PowerShell
1. Close your current PowerShell window
2. Open a new PowerShell window
3. Navigate to the project:
   ```powershell
   cd "D:\Users\Shivam Gupta\OneDrive\Desktop\shikha\soft nexis\taskflow-lite"
   ```
4. Run:
   ```powershell
   npm start
   ```

## Alternative: Open Directly in Browser

Since TaskFlow Lite is a static HTML file, you can also simply:
1. Navigate to the `taskflow-lite` folder
2. Double-click `index.html`
3. The app will open in your browser

**Note:** Some features work better with a server, but basic functionality works without one.

## What Happens When Server Starts?

- Development server starts on `http://localhost:8080`
- Your browser should open automatically
- If not, manually visit: `http://localhost:8080`

## To Stop the Server

Press `Ctrl + C` in the terminal where the server is running.

