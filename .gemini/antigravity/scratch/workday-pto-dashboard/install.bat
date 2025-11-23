@echo off
echo Installing Server Dependencies...
cd server
call npm install
if %errorlevel% neq 0 pause && exit /b %errorlevel%

echo.
echo Installing Client Dependencies...
cd ../client
call npm install
if %errorlevel% neq 0 pause && exit /b %errorlevel%

echo.
echo All dependencies installed successfully!
pause
