# Empaqueta el contenido de out/ (incluido .htaccess) para subirlo a Hostinger.
# Uso: npm run package
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$source = Join-Path $root "out"
$zip = Join-Path $root "anroservicios-deploy.zip"

if (-not (Test-Path $source)) {
  throw "No existe out/. Ejecuta primero: npm run build"
}

if (Test-Path $zip) {
  Remove-Item $zip -Force
}

Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory(
  $source,
  $zip,
  [System.IO.Compression.CompressionLevel]::Optimal,
  $false
)

Write-Host "ZIP listo: $zip"
Write-Host "Sube y extrae su contenido directamente en public_html."
