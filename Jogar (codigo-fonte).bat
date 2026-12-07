@echo off
rem Abre o Rune Survivors a partir do codigo-fonte em http://localhost:8130
cd /d "%~dp0"
where node >/dev/null 2>/dev/null || (echo Precisa do Node.js: baixe a versao LTS em https://nodejs.org e abra este arquivo de novo. & pause & exit /b 1)
if not exist "assets\manifest.json" (echo Falta a pasta assets: arraste a pasta do jogo em cima do copiar-assets.bat primeiro. & pause & exit /b 1)
start "" http://localhost:8130/
node ferramentas\servir.mjs . 8130
pause
