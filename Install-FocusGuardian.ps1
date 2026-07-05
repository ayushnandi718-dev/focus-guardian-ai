# Focus Guardian AI Installer Script
# Run this PowerShell script as Administrator to install

Write-Host "=======================================" -ForegroundColor Cyan
Write-Host "  Focus Guardian AI - Windows Install" -ForegroundColor Cyan
Write-Host "=======================================" -ForegroundColor Cyan
Write-Host ""

$appDir = "$env:LOCALAPPDATA\FocusGuardianAI"
$exeName = "Focus Guardian AI.exe"
$shortcutName = "Focus Guardian AI.lnk"

# Step 1: Copy app files
Write-Host "[1/4] Copying application files..." -ForegroundColor Yellow
if (Test-Path "$PSScriptRoot\release\win-unpacked") {
    $source = "$PSScriptRoot\release\win-unpacked"
} else {
    $source = "$PSScriptRoot\release\win-unpacked"
}

if (-not (Test-Path $source)) {
    Write-Host "Error: Build output not found. Run 'npm run build:renderer' first." -ForegroundColor Red
    exit 1
}

# Remove old installation
if (Test-Path $appDir) {
    Remove-Item -Recurse -Force $appDir
}
New-Item -ItemType Directory -Force -Path $appDir | Out-Null

# Copy all files
Copy-Item "$source\*" $appDir -Recurse -Force
Write-Host "  -> Installed to: $appDir" -ForegroundColor Green

# Step 2: Create Start Menu shortcut
Write-Host "[2/4] Creating Start Menu shortcut..." -ForegroundColor Yellow
$startMenu = [Environment]::GetFolderPath("Programs")
$shortcutPath = Join-Path $startMenu $shortcutName

$wshShell = New-Object -ComObject WScript.Shell
$shortcut = $wshShell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = Join-Path $appDir $exeName
$shortcut.WorkingDirectory = $appDir
$shortcut.Description = "Focus Guardian AI - Your JEE Focus Assistant"
$shortcut.Save()
Write-Host "  -> Created: $shortcutPath" -ForegroundColor Green

# Step 3: Add to startup
Write-Host "[3/4] Adding to Windows startup..." -ForegroundColor Yellow
$regPath = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run"
$regName = "FocusGuardianAI"
Set-ItemProperty -Path $regPath -Name $regName -Value (Join-Path $appDir $exeName)
Write-Host "  -> Added to startup registry" -ForegroundColor Green

# Step 4: Create desktop shortcut
Write-Host "[4/4] Creating Desktop shortcut..." -ForegroundColor Yellow
$desktop = [Environment]::GetFolderPath("Desktop")
$desktopShortcut = Join-Path $desktop $shortcutName
$shortcut2 = $wshShell.CreateShortcut($desktopShortcut)
$shortcut2.TargetPath = Join-Path $appDir $exeName
$shortcut2.WorkingDirectory = $appDir
$shortcut2.Description = "Focus Guardian AI"
$shortcut2.Save()
Write-Host "  -> Created: $desktopShortcut" -ForegroundColor Green

Write-Host ""
Write-Host "=======================================" -ForegroundColor Cyan
Write-Host "  Installation Complete!" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Focus Guardian AI will now start automatically with Windows."
Write-Host "You can also launch it from the Start Menu or Desktop."
Write-Host ""
Write-Host "Press any key to launch the app now..." -ForegroundColor White
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Start-Process (Join-Path $appDir $exeName)
