# Fallback local preview server for machines without Node (see serve.js for the Node version).
# Usage: powershell -NoProfile -ExecutionPolicy Bypass -File .claude/serve.ps1 . 8349
param([string]$Root = '.', [int]$Port = 8349)
$Root = (Resolve-Path $Root).Path
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css'; '.js'='text/javascript'; '.svg'='image/svg+xml'; '.png'='image/png'; '.jpg'='image/jpeg'; '.webp'='image/webp'; '.ico'='image/x-icon'; '.json'='application/json'; '.webmanifest'='application/manifest+json'; '.txt'='text/plain; charset=utf-8'; '.md'='text/plain; charset=utf-8'; '.xml'='application/xml'; '.woff2'='font/woff2' }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serving $Root on http://localhost:$Port/"
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $p = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    if ($p.EndsWith('/')) { $p += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $Root $p.TrimStart('/')))
    $status = 200
    if (-not $file.StartsWith($Root) -or -not (Test-Path $file -PathType Leaf)) { $status = 404; $file = Join-Path $Root '404.html' }
    $bytes = [IO.File]::ReadAllBytes($file)
    $ext = [IO.Path]::GetExtension($file).ToLower()
    $ctx.Response.StatusCode = $status
    $ctx.Response.ContentType = $(if ($types[$ext]) { $types[$ext] } else { 'application/octet-stream' })
    $ctx.Response.Headers['Cache-Control'] = 'no-cache'
    $ctx.Response.ContentLength64 = $bytes.Length
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    Write-Host "$status $p"
  } catch { Write-Host "ERR $($_.Exception.Message)" }
  finally { $ctx.Response.Close() }
}
