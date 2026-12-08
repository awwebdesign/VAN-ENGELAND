# Bouwt de site en controleert ze. Gebruik vanuit de projectmap:
#   powershell -ExecutionPolicy Bypass -File .claude\bouw.ps1
# Node hoeft niet geïnstalleerd te zijn: het script gebruikt de Node die in VS Code zit.
$env:ELECTRON_RUN_AS_NODE = '1'
$code = Join-Path $env:LOCALAPPDATA 'Programs\Microsoft VS Code\Code.exe'
if (-not (Test-Path $code)) { Write-Host "VS Code niet gevonden op $code"; exit 1 }
Set-Location (Split-Path -Parent $PSScriptRoot)
# Code.exe is een vensterprogramma: expliciet wachten tot het klaar is en de afsluitcode lezen.
foreach ($script in '.claude\build.js', '.claude\check.js') {
  $p = Start-Process -FilePath $code -ArgumentList $script -NoNewWindow -Wait -PassThru
  if ($p.ExitCode -ne 0) { exit 1 }
}
exit 0
