@echo off
title TypeTester
set "HTML=%~dp0..\app\app.html"
set "URL=%HTML:\=/%"
set "URL=file:///%URL%"

REM Try Chrome in app mode (no address bar, no tabs)
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
  start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --app="%URL%"
  exit /b
)
if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
  start "" "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" --app="%URL%"
  exit /b
)

REM Try Edge in app mode
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
  start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app="%URL%"
  exit /b
)
if exist "C:\Program Files\Microsoft\Edge\Application\msedge.exe" (
  start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" --app="%URL%"
  exit /b
)

REM Fallback: open in default browser (will show full browser window)
start "" "%URL%"
