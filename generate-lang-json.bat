@echo off
:: Generuje pliki tlumaczen src\lib-public\i18n\lang\*.json na podstawie zrodel *.ts
:: Uruchamiac po aktualizacji zrodel z upstream (CIRFMF/ksef-pdf-generator)
setlocal
cd /d "%~dp0"

if not exist "node_modules\typescript" (
    echo [INFO] Brak node_modules - wykonywanie npm install...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Nie udalo sie wykonac npm install!
        pause
        exit /b 1
    )
)

echo Generowanie plikow tlumaczen JSON...
node scripts\generate-lang-json.cjs
if errorlevel 1 (
    echo [ERROR] Nie udalo sie wygenerowac plikow tlumaczen!
    pause
    exit /b 1
)

echo [OK] Pliki tlumaczen zostaly zaktualizowane.
endlocal
