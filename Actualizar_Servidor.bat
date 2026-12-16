@echo off
color 0B
title Actualizar Portal Unificado (UNIFIED PLATAFORM) desde GitHub - Colegio Cerro Grande
cd /d "%~dp0"

echo ===============================================================
echo     Actualizador Portal Unificado CCG - Colegio Cerro Grande
echo ===============================================================
echo.

echo [1/5] Deteniendo instancias previas en el puerto 9000...
powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 9000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }" >nul 2>&1
del /F /Q "Gestor_Servidores_CCG.exe.old*" >nul 2>&1
del /F /Q "ccg.exe.old*" >nul 2>&1
del /F /Q "Lanzador_Plataforma.exe.old*" >nul 2>&1
if exist "Gestor_Servidores_CCG.exe" (
    move /Y "Gestor_Servidores_CCG.exe" "Gestor_Servidores_CCG.exe.old" >nul 2>&1
    if exist "Gestor_Servidores_CCG.exe" move /Y "Gestor_Servidores_CCG.exe" "Gestor_Servidores_CCG.exe.old.%RANDOM%" >nul 2>&1
)
if exist "ccg.exe" (
    move /Y "ccg.exe" "ccg.exe.old" >nul 2>&1
    if exist "ccg.exe" move /Y "ccg.exe" "ccg.exe.old.%RANDOM%" >nul 2>&1
)
if exist "Lanzador_Plataforma.exe" (
    move /Y "Lanzador_Plataforma.exe" "Lanzador_Plataforma.exe.old" >nul 2>&1
    if exist "Lanzador_Plataforma.exe" move /Y "Lanzador_Plataforma.exe" "Lanzador_Plataforma.exe.old.%RANDOM%" >nul 2>&1
)

echo.
echo [2/5] Respaldando base de datos (colegio.db)...
powershell -NoProfile -Command "$ErrorActionPreference='Stop'; $db='server\db\colegio.db'; if (-not (Test-Path $db)) { Write-Host '  [AVISO] No existe server\db\colegio.db; omitiendo respaldo.'; exit 0 }; $backupRoot='backups_db'; $retention=20; if (Test-Path 'ccg_servers_config.ini') { foreach($line in Get-Content 'ccg_servers_config.ini' -Encoding UTF8){ if($line -match '^\s*BACKUP_DIR\s*=\s*(.+)$'){ $v=$Matches[1].Trim(); if($v){ $backupRoot=$v } } elseif($line -match '^\s*BACKUP_RETENTION\s*=\s*(\d+)\s*$'){ $retention=[int]$Matches[1] } } }; $ts=Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'; $svcDir=Join-Path $backupRoot 'UNIFIED'; $dstDir=Join-Path $svcDir ($ts+'_manual'); New-Item -ItemType Directory -Force -Path $dstDir | Out-Null; $files=@($db); foreach($s in @('-wal','-shm','-journal')){ $c=$db+$s; if(Test-Path $c){ $files+=$c } }; $info=@('Servicio: UNIFIED (Actualizar_Servidor.bat)','Fecha: '+(Get-Date -Format 'yyyy-MM-dd HH:mm:ss'),'Archivos:'); try { foreach($f in $files){ $src=Get-Item $f; $dst=Join-Path $dstDir $src.Name; Copy-Item -LiteralPath $src.FullName -Destination $dst -Force; $di=Get-Item $dst; if($di.Length -ne $src.Length){ throw ('Tamano inconsistente para '+$src.Name) }; $info+=('  - '+$src.Name+' ('+$di.Length+' bytes)') }; Set-Content -Path (Join-Path $dstDir 'backup_info.txt') -Value $info -Encoding UTF8; if($retention -gt 0 -and (Test-Path $svcDir)){ $old=Get-ChildItem -Path $svcDir -Directory | Sort-Object Name -Descending | Select-Object -Skip $retention; foreach($o in $old){ Remove-Item -LiteralPath $o.FullName -Recurse -Force -ErrorAction SilentlyContinue } }; Write-Host ('  [OK] Respaldo creado en '+$dstDir) } catch { Remove-Item -LiteralPath $dstDir -Recurse -Force -ErrorAction SilentlyContinue; Write-Error $_; exit 1 }"
IF ERRORLEVEL 1 (
    color 0C
    echo [ERROR] Fallo el respaldo de la base de datos. Actualizacion cancelada para proteger los datos.
    pause
    exit /b 1
)

echo.
echo [3/5] Descargando ultimos cambios desde GitHub (origin/main)...
git config --global http.sslVerify false >nul 2>&1
git remote set-url origin https://github.com/pabascal-afk/local_CCG_Portal_Unificado_Plataformas.git >nul 2>&1
git config remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*" >nul 2>&1
git fetch origin +refs/heads/main:refs/remotes/origin/main
git checkout -B main origin/main
git reset --hard origin/main
IF ERRORLEVEL 1 (
    git stash
    git pull origin main
)

echo.
echo [4/5] Verificando dependencias npm...
call npm install --no-audit

echo.
echo [5/5] Sincronizando base de datos y catalogo...
if exist "server\db\init_db.js" (
    node server/db/init_db.js
)
if exist "scripts\generate_curriculo_rich.js" (
    node scripts/generate_curriculo_rich.js
)

IF EXIST "ServerManager.cs" (
    IF EXIST "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe" (
        echo.
        echo [EXTRA] Actualizando ejecutables Gestor_Servidores_CCG.exe y ccg.exe...
        "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /out:"Gestor_Servidores_CCG.exe" /win32icon:"app.ico" /r:System.dll /r:System.Drawing.dll /r:System.Windows.Forms.dll /r:System.Net.Http.dll /r:System.Core.dll ServerManager.cs >nul 2>&1
        copy /y "Gestor_Servidores_CCG.exe" "ccg.exe" >nul 2>&1
    )
)

IF EXIST "Launcher.cs" (
    IF EXIST "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe" (
        echo.
        echo [EXTRA] Actualizando ejecutable Lanzador_Plataforma.exe...
        "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /out:"Lanzador_Plataforma.exe" /win32icon:"app.ico" /r:System.dll /r:System.Drawing.dll /r:System.Windows.Forms.dll /r:System.Net.Http.dll /r:System.Core.dll Launcher.cs >nul 2>&1
    )
)

IF EXIST "%~dp0Gestor_Servidores_CCG.exe" (
    powershell -NoProfile -Command "$ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut([Environment]::GetFolderPath('Desktop') + '\Gestor de Servidores CCG.lnk'); $s.TargetPath = '%~dp0Gestor_Servidores_CCG.exe'; $s.WorkingDirectory = '%~dp0'; $s.IconLocation = '%~dp0app.ico'; $s.Description = 'Centro de Control de Servidores - Colegio Cerro Grande'; $s.Save()" >nul 2>&1
)

echo.
color 0A
echo ===============================================================
echo   [EXITO] Portal Unificado actualizado correctamente!
echo   [NUEVO] Acceso 'Gestor de Servidores CCG' actualizado en Escritorio.
echo ===============================================================
echo.
if exist "Iniciar_Plataforma.vbs" (
    start "" "Iniciar_Plataforma.vbs"
)
timeout /t 4 >nul
exit /b
