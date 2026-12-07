@echo off
rem Copia a pasta assets (imagens e sons) de um jogo que voce ja tem para este projeto.
rem Uso: arraste a pasta do jogo (Rune Survivors (Admin) ou a pasta jogo dentro dela) em cima deste arquivo.
setlocal
set "ORIGEM=%~1"
if "%ORIGEM%"=="" set /p "ORIGEM=Arraste aqui a pasta do jogo e aperte Enter: "
set "ORIGEM=%ORIGEM:"=%"
if exist "%ORIGEM%\jogo\assets\manifest.json" set "ORIGEM=%ORIGEM%\jogo"
if not exist "%ORIGEM%\assets\manifest.json" (echo Nao achei a pasta assets em "%ORIGEM%". & pause & exit /b 1)
echo Copiando, pode levar alguns minutos...
robocopy "%ORIGEM%\assets" "%~dp0assets" /E /NFL /NDL /NJH /NP
if errorlevel 8 (echo Deu erro ao copiar. & pause & exit /b 1)
echo Pronto! Agora abra o "Jogar (codigo-fonte).bat".
pause
