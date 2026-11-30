@echo off
setlocal EnableExtensions DisableDelayedExpansion
title LYCAD - Local Research Server
rem Place this file beside index.html and requirements.txt, not inside static.
rem Supports Windows x64. First setup may need internet and install permission.
set "PYTHONHOME="
set "PYTHONPATH="
set "PYTHONNOUSERSITE=1"
set "PIP_DISABLE_PIP_VERSION_CHECK=1"
set "PROJECT=%~dp0"
if exist "%PROJECT%backend\app.py" goto project_found
if exist "%PROJECT%LYCAD-integrated\backend\app.py" set "PROJECT=%PROJECT%LYCAD-integrated\"
:project_found
pushd "%PROJECT%" || goto fail
if not exist "backend\app.py" goto missing_project
if not exist "requirements.txt" goto missing_project
if not exist "index.html" goto missing_project
if not exist "engineer.html" goto missing_project
if not exist "static\engineer.js" goto missing_project
if not exist "models\model_registry.json" goto missing_project
set "PROJECT=%CD%"
echo.
echo LYCAD - Research and demonstration use only
echo Project: "%PROJECT%"
echo.
rem Avoid overwriting or killing another process on the fixed API port.
powershell.exe -NoProfile -Command "$c=New-Object Net.Sockets.TcpClient; try { $c.Connect('127.0.0.1',8000); exit 1 } catch { exit 0 } finally { $c.Dispose() }"
if errorlevel 1 goto port_busy
rem Reuse an existing portable runtime or a working virtual environment.
set "PYEXE="
call :tryenv "%PROJECT%\runtime\python.exe"
call :tryenv "%PROJECT%\.venv\Scripts\python.exe"
if exist "%PROJECT%\..\legacy_backup" call :tryenv "%PROJECT%\..\.venv\Scripts\python.exe"
if defined PYEXE goto check_project
rem Never overwrite a broken virtual environment copied from another PC.
if exist "%PROJECT%\.venv" goto broken_venv
set "BASE_CMD="
call :find_base
if defined BASE_CMD goto create_venv
where winget.exe >nul 2>&1
if errorlevel 1 goto no_python
echo Python 3.10, 3.11 or 3.12 x64 was not found.
choice /C YN /N /M "Install Python 3.12 from Windows Package Manager? [Y/N] "
if errorlevel 2 goto no_python
winget install --id Python.Python.3.12 --exact --source winget --scope user --architecture x64
if errorlevel 1 goto no_python
call :find_base
if not defined BASE_CMD goto no_python
:create_venv
echo Creating a local Python virtual environment...
%BASE_CMD% -m venv "%PROJECT%\.venv"
if errorlevel 1 goto fail
set "PYEXE=%PROJECT%\.venv\Scripts\python.exe"
:check_project
echo Python: "%PYEXE%"
"%PYEXE%" --version
if errorlevel 1 goto fail
rem Validate every registry weight path. Small files may be Git LFS pointers.
"%PYEXE%" -c "import json,pathlib,sys; r=json.loads(pathlib.Path('models/model_registry.json').read_text(encoding='utf-8-sig')); bad=[m['weight_path'] for m in r if not pathlib.Path(m['weight_path']).is_file() or pathlib.Path(m['weight_path']).stat().st_size <= 1024]; print('Missing or incomplete model weights: '+', '.join(bad) if bad else 'Model weight files found: '+str(len(r))); sys.exit(bool(bad))"
if errorlevel 1 goto missing_models
rem Avoid reinstalling packages at every launch if the existing environment works.
call :check_deps
if not errorlevel 1 goto ready
echo Installing project requirements. Internet access and free disk space are needed.
"%PYEXE%" -m pip install -r "%PROJECT%\requirements.txt"
if errorlevel 1 goto fail
call :check_deps
if errorlevel 1 goto fail
:ready
echo.
echo Starting FastAPI on http://127.0.0.1:8000/
echo Doctor and Engineer pages will open after the model is ready.
echo Keep this window open. Press Ctrl+C to stop the server.
echo.
rem Poll the real health endpoint; require a loaded model, not only HTTP 200.
start "LYCAD browser startup" /min powershell.exe -NoProfile -Command "$deadline=(Get-Date).AddMinutes(5); while ((Get-Date) -lt $deadline) { try { $h=Invoke-RestMethod -Uri 'http://127.0.0.1:8000/health' -TimeoutSec 3; if ($h.status -eq 'online' -and $h.model_loaded -eq $true -and $h.model_id) { Start-Process 'http://127.0.0.1:8000/'; Start-Process 'http://127.0.0.1:8000/engineer'; exit 0 } } catch {}; Start-Sleep -Seconds 2 }; Write-Host 'Server did not become ready. Check the LYCAD console.'"
"%PYEXE%" -m uvicorn backend.app:app --host 127.0.0.1 --port 8000 --workers 1
set "RESULT=%ERRORLEVEL%"
echo Server stopped. Exit code: %RESULT%
popd
pause
exit /b %RESULT%

:tryenv
if defined PYEXE exit /b 0
if not exist "%~1" exit /b 0
"%~1" -c "import sys,struct,platform; sys.exit(not (sys.version_info[:2] in [(3,10),(3,11),(3,12)] and struct.calcsize('P')==8 and platform.machine().lower() in ('amd64','x86_64')))" >nul 2>&1
if not errorlevel 1 set "PYEXE=%~f1"
exit /b 0

:find_base
call :trybase py -3.10
call :trybase py -3.12
call :trybase py -3.11
call :trybase "%LOCALAPPDATA%\Programs\Python\Python312\python.exe"
call :trybase "%LOCALAPPDATA%\Programs\Python\Python311\python.exe"
call :trybase "%LOCALAPPDATA%\Programs\Python\Python310\python.exe"
call :trybase pymanager exec -V:3.10
call :trybase pymanager exec -V:3.12
call :trybase pymanager exec -V:3.11
call :trybase python
exit /b 0

:trybase
if defined BASE_CMD exit /b 0
%* -c "import sys,struct,platform; sys.exit(not (sys.version_info[:2] in [(3,10),(3,11),(3,12)] and struct.calcsize('P')==8 and platform.machine().lower() in ('amd64','x86_64')))" >nul 2>&1
if not errorlevel 1 set "BASE_CMD=%*"
exit /b 0

:check_deps
"%PYEXE%" -c "import ultralytics,torch,torchvision,cv2,PIL,numpy,fastapi,uvicorn,python_multipart; from pydantic import ConfigDict; import scipy, yaml, requests; assert ultralytics.__version__ == '8.4.41'"
exit /b %ERRORLEVEL%

:missing_project
echo [ERROR] Project files are missing. Extract the entire ZIP first.
echo Put this BAT next to index.html, requirements.txt and backend.
goto fail
:missing_models
echo [ERROR] Download all authorized model weight files before starting.
goto fail
:broken_venv
echo [ERROR] The existing .venv is not usable on this computer.
echo Rename .venv to .venv-old manually, then run this BAT again.
goto fail
:no_python
echo [ERROR] Python x64 3.10, 3.11 or 3.12 is required.
echo Install a supported Python version from https://www.python.org/downloads/windows/
echo After installation, close this window and double-click the BAT again.
goto fail
:port_busy
echo [ERROR] Port 8000 is already in use. Stop the previous LYCAD server if running.
echo No existing process has been stopped.
goto fail
:fail
echo.
echo Startup failed. Read the error above.
popd
pause
exit /b 1
