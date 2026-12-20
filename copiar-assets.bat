@echo off
rem 將你已有遊戲中的 assets 資料夾（圖片與音效）複製到這個專案。
rem 使用方式：將遊戲資料夾（Rune Survivors (Admin) 或其中的 jogo 資料夾）拖到此檔案上。
setlocal
set "ORIGEM=%~1"
if "%ORIGEM%"=="" set /p "ORIGEM=請將遊戲資料夾拖到這裡，然後按 Enter： "
set "ORIGEM=%ORIGEM:"=%"
if exist "%ORIGEM%\jogo\assets\manifest.json" set "ORIGEM=%ORIGEM%\jogo"
if not exist "%ORIGEM%\assets\manifest.json" (echo 在 "%ORIGEM%" 中找不到 assets 資料夾。 & pause & exit /b 1)
echo 正在複製，可能需要幾分鐘……
robocopy "%ORIGEM%\assets" "%~dp0assets" /E /NFL /NDL /NJH /NP
if errorlevel 8 (echo 複製時發生錯誤。 & pause & exit /b 1)
echo 完成！現在請開啟「Jogar (codigo-fonte).bat」。
pause
