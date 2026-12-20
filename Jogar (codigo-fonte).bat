@echo off
rem 從原始碼於 http://localhost:8130 開啟 Rune Survivors
cd /d "%~dp0"
where node >/dev/null 2>/dev/null || (echo 需要 Node.js：請從 https://nodejs.org 下載 LTS 版本，然後重新開啟此檔案。 & pause & exit /b 1)
if not exist "assets\manifest.json" (echo 缺少 assets 資料夾：請先將遊戲資料夾拖到 copiar-assets.bat 上。 & pause & exit /b 1)
start "" http://localhost:8130/
node ferramentas\servir.mjs . 8130
pause
