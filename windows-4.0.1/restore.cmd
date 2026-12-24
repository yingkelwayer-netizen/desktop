@echo off
setlocal
node "%~dp0patch.cjs" restore
set "status=%ERRORLEVEL%"
pause
exit /b %status%
