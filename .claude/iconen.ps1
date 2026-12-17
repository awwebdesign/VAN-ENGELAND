# Maakt de favicons en de deelafbeelding (Open Graph) uit het logo en de familiefoto.
# Gebruik: powershell -File .claude/iconen.ps1   (vanuit de projectmap)
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$vast = Join-Path $root 'src\vast'
$img  = Join-Path $root 'src\img'
New-Item -ItemType Directory -Force $vast | Out-Null

# --- het beeldmerk uit het logo knippen: de eerste aaneengesloten groep kolommen met inkt ---
$logo = [System.Drawing.Bitmap]::FromFile((Join-Path $img 'logo.png'))
$start = -1; $eind = -1; $leeg = 0
for ($x = 0; $x -lt $logo.Width; $x++) {
  $inkt = $false
  for ($y = 0; $y -lt $logo.Height; $y += 2) { if ($logo.GetPixel($x, $y).A -gt 40) { $inkt = $true; break } }
  if ($inkt) { if ($start -lt 0) { $start = $x }; $eind = $x; $leeg = 0 }
  elseif ($start -ge 0) { $leeg++; if ($leeg -gt 14) { break } }
}
$boven = $logo.Height; $onder = 0
for ($y = 0; $y -lt $logo.Height; $y++) { for ($x = $start; $x -le $eind; $x += 2) { if ($logo.GetPixel($x, $y).A -gt 40) { if ($y -lt $boven) { $boven = $y }; if ($y -gt $onder) { $onder = $y }; break } } }
$mb = $eind - $start + 1; $mh = $onder - $boven + 1
"beeldmerk: x $start..$eind, y $boven..$onder ($mb x $mh)"

function Maak-Icoon([int]$maat, [string]$naar, [bool]$achtergrond) {
  $bmp = New-Object System.Drawing.Bitmap $maat, $maat, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.SmoothingMode = 'HighQuality'; $g.PixelOffsetMode = 'HighQuality'
  if ($achtergrond) { $g.Clear([System.Drawing.Color]::FromArgb(255, 243, 243, 241)) } else { $g.Clear([System.Drawing.Color]::Transparent) }
  $marge = if ($achtergrond) { 0.14 } else { 0.04 }
  $ruimte = $maat * (1 - 2 * $marge)
  $s = [Math]::Min($ruimte / $mb, $ruimte / $mh)
  $w = $mb * $s; $h = $mh * $s
  $doel = New-Object System.Drawing.RectangleF (($maat - $w) / 2), (($maat - $h) / 2), $w, $h
  $bron = New-Object System.Drawing.RectangleF $start, $boven, $mb, $mh
  $g.DrawImage($logo, $doel, $bron, [System.Drawing.GraphicsUnit]::Pixel)
  $bmp.Save($naar, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}
Maak-Icoon 32  (Join-Path $vast 'favicon-32.png') $false
Maak-Icoon 48  (Join-Path $vast 'favicon-48.png') $false
Maak-Icoon 96  (Join-Path $vast 'favicon-96.png') $false
Maak-Icoon 180 (Join-Path $vast 'apple-touch-icon.png') $true
Maak-Icoon 192 (Join-Path $vast 'icon-192.png') $true
Maak-Icoon 512 (Join-Path $vast 'icon-512.png') $true
$logo.Dispose()

# --- favicon.ico: een ICO-bestand dat de PNG's van 32 en 48 px bevat ---
$p32 = [IO.File]::ReadAllBytes((Join-Path $vast 'favicon-32.png'))
$p48 = [IO.File]::ReadAllBytes((Join-Path $vast 'favicon-48.png'))
$ms = New-Object IO.MemoryStream; $bw = New-Object IO.BinaryWriter $ms
$bw.Write([uint16]0); $bw.Write([uint16]1); $bw.Write([uint16]2)
$offset = 6 + 16 * 2
foreach ($e in @(@(32, $p32), @(48, $p48))) {
  $bw.Write([byte]$e[0]); $bw.Write([byte]$e[0]); $bw.Write([byte]0); $bw.Write([byte]0)
  $bw.Write([uint16]1); $bw.Write([uint16]32); $bw.Write([uint32]$e[1].Length); $bw.Write([uint32]$offset)
  $offset += $e[1].Length
}
$bw.Write($p32); $bw.Write($p48); $bw.Flush()
[IO.File]::WriteAllBytes((Join-Path $vast 'favicon.ico'), $ms.ToArray())

# --- favicon.svg: tot er een vectorlogo is, een SVG met de PNG van 96 px erin ---
$b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $vast 'favicon-96.png')))
$svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><image width="96" height="96" href="data:image/png;base64,' + $b64 + '"/></svg>'
[IO.File]::WriteAllText((Join-Path $vast 'favicon.svg'), $svg, (New-Object System.Text.UTF8Encoding $false))
Remove-Item (Join-Path $vast 'favicon-96.png'), (Join-Path $vast 'favicon-48.png')

# --- deelafbeelding 1200 x 630 uit de foto van de plantbak met het logo (onderkant van de foto, waar het logo staat) ---
$foto = [System.Drawing.Image]::FromFile((Join-Path $img 'plantbak-logo-2000.jpg'))
$og = New-Object System.Drawing.Bitmap 1200, 630
$g = [System.Drawing.Graphics]::FromImage($og); $g.InterpolationMode = 'HighQualityBicubic'
$bh = $foto.Width * 630 / 1200
$bron = New-Object System.Drawing.RectangleF 0, ([Math]::Max(0, ($foto.Height - $bh) * 1.0)), $foto.Width, $bh
$g.DrawImage($foto, (New-Object System.Drawing.RectangleF 0, 0, 1200, 630), $bron, [System.Drawing.GraphicsUnit]::Pixel)
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, [long]84)
$og.Save((Join-Path $img 'og.jpg'), $codec, $ep)
$g.Dispose(); $og.Dispose(); $foto.Dispose()
Get-ChildItem $vast | ForEach-Object { "{0,8} {1}" -f $_.Length, $_.Name }
"{0,8} og.jpg" -f (Get-Item (Join-Path $img 'og.jpg')).Length
