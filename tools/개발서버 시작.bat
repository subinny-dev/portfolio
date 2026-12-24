@echo off
setlocal
cd /d "%~dp0.." || exit /b 1
title Portfolio - Vite
set "NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not exist "%NODE%" set "NODE=node"
if not exist "node_modules\vite\bin\vite.js" (
    call npm.cmd ci --no-fund --no-audit
    if errorlevel 1 (
        echo Install Node.js 22 or newer and try again.
        pause
        exit /b 1
    )
)

echo Keep this window open while editing. Close it to stop the server.
"%NODE%" "node_modules\vite\bin\vite.js" --host 127.0.0.1 --open
if errorlevel 1 pause
