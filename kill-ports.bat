@echo off
echo ================================
echo   KILLING FIREBASE EMULATOR PORTS
echo ================================

set ports=4000 4400 5001 8080 9099 9199

for %%p in (%ports%) do (
    echo Checking port %%p...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :%%p') do (
        echo Killing PID %%a (port %%p)...
        taskkill /PID %%a /F >nul 2>&1
    )
)

echo ================================
echo   ALL SPECIFIED PORTS CLEANED
echo ================================
pause
