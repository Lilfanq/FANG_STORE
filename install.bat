@echo off
rem Run from the project folder to install dependencies
cd /d "%~dp0"
if not exist package.json (
  echo package.json not found in %cd%
  pause
  exit /b 1
)
echo Installing npm dependencies...
npm install
echo\
echo Done. To start dev server: npm run dev
pause