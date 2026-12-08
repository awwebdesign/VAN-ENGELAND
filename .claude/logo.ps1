# Maakt van het logo (JPG op wit) een PNG met doorzichtige achtergrond, zonder de kleuren te verschuiven,
# en meldt het meest voorkomende rood. Gebruik: powershell -File .claude/logo.ps1 <in.jpg> <uit.png>
param([string]$In, [string]$Out)
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Bitmap]::FromFile((Resolve-Path $In))
$dst = New-Object System.Drawing.Bitmap $src.Width, $src.Height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$telling = @{}
for ($y = 0; $y -lt $src.Height; $y++) {
  for ($x = 0; $x -lt $src.Width; $x++) {
    $p = $src.GetPixel($x, $y)
    $d = 255 - [Math]::Min($p.R, [Math]::Min($p.G, $p.B))   # afstand tot wit
    if ($d -le 14) { $dst.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 255, 255, 255)); continue }
    if ($d -ge 110) {
      $dst.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $p.R, $p.G, $p.B))
      if ($p.R -gt 140 -and $p.G -lt 90 -and $p.B -lt 90) {
        $k = '{0:x2}{1:x2}{2:x2}' -f ([int]($p.R / 4) * 4), ([int]($p.G / 4) * 4), ([int]($p.B / 4) * 4)
        $telling[$k] = 1 + [int]$telling[$k]
      }
      continue
    }
    # randpixel: gedeeltelijk doorzichtig, kleur teruggerekend naar de volle kleur
    $a = ($d - 14) / 96.0
    $r = [Math]::Max(0, [Math]::Min(255, [int](($p.R - (1 - $a) * 255) / $a)))
    $g = [Math]::Max(0, [Math]::Min(255, [int](($p.G - (1 - $a) * 255) / $a)))
    $b = [Math]::Max(0, [Math]::Min(255, [int](($p.B - (1 - $a) * 255) / $a)))
    $dst.SetPixel($x, $y, [System.Drawing.Color]::FromArgb([int]($a * 255), $r, $g, $b))
  }
}
$dst.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
"logo: $($src.Width)x$($src.Height)"
$telling.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 5 | ForEach-Object { "rood #$($_.Key): $($_.Value) pixels" }
$src.Dispose(); $dst.Dispose()

