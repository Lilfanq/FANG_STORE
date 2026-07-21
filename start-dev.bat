@echo off
rem Start Next.js dev server
cd /d "%~dp0"
if not exist package.json (
  echo package.json not found in %cd%
  pause
  exit /b 1
)
echo Starting dev server...
npm run dev