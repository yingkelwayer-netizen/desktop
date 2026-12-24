@echo off
setlocal
node "%~dp0patch.cjs" install
set "status=%ERRORLEVEL%"
pause
exit /b %status%
