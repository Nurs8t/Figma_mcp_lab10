@echo off
REM Brew - Lab 10. Double-click this file on Windows to open the site.
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8000/
  echo Starting the site on http://localhost:8000  ^(close this window to stop^)
  python -m http.server 8000
) else (
  start "" index.html
)
