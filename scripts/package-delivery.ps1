$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$deliveryRoot = [IO.Path]::GetFullPath((Join-Path $projectRoot 'entrega'))
if (-not $deliveryRoot.StartsWith($projectRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) {
    throw 'La carpeta de entrega debe estar dentro del proyecto.'
}

# Verificar todos los entregables antes de crear el paquete.
Push-Location -LiteralPath $projectRoot
try {
    & pnpm validate:delivery
    if ($LASTEXITCODE -ne 0) { throw 'La validacion de entrega no fue aprobada.' }
} finally {
    Pop-Location
}

$include = @(
    'src', 'public', 'scripts', 'tests', 'docs', 'coverage', 'dist',
    'cypress/e2e', 'cypress/support', 'cypress/production',
    'package.json', 'pnpm-lock.yaml', 'pnpm-workspace.yaml', 'index.html',
    'vite.config.js', 'jest.config.cjs', 'babel.config.cjs', 'eslint.config.js',
    'cypress.config.js', 'cypress.production.config.js', '.gitignore',
    '.nycrc.json', '.prettierrc.json', 'README.md'
)
$files = foreach ($item in $include) {
    $path = Join-Path $projectRoot $item
    if (-not (Test-Path -LiteralPath $path)) { throw "Falta el entregable: $item" }
    if (Test-Path -LiteralPath $path -PathType Container) {
        Get-ChildItem -LiteralPath $path -Recurse -File -Force
    } else {
        Get-Item -LiteralPath $path -Force
    }
}

New-Item -ItemType Directory -Force -Path $deliveryRoot | Out-Null
$zipPath = Join-Path $deliveryRoot 'Lecturas_para_Todos_EFT.zip'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$stream = [IO.File]::Open($zipPath, [IO.FileMode]::Create, [IO.FileAccess]::ReadWrite)
$archive = [IO.Compression.ZipArchive]::new($stream, [IO.Compression.ZipArchiveMode]::Create, $false)
try {
    foreach ($file in $files) {
        if (-not $file.FullName.StartsWith($projectRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) {
            throw "Archivo fuera de la carpeta de proyecto: $($file.FullName)"
        }
        $local = $file.FullName.Substring($projectRoot.Length + 1).Replace('\', '/')
        [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $file.FullName, "Lecturas_para_Todos_EFT/$local", [IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
} finally {
    $archive.Dispose()
    $stream.Dispose()
}

# Abrir el archivo terminado y verificar su inventario.
$readArchive = [IO.Compression.ZipFile]::OpenRead($zipPath)
try {
    if ($readArchive.Entries.Count -ne @($files).Count) { throw 'El inventario del ZIP no coincide.' }
    foreach ($required in @('package.json', 'pnpm-lock.yaml', 'src/main.jsx', 'dist/index.html', 'docs/VALIDACION-FINAL.md', 'docs/VALIDACION-TECNICA.json', 'coverage/unit/index.html', 'coverage/e2e/index.html')) {
        if ($null -eq $readArchive.GetEntry("Lecturas_para_Todos_EFT/$required")) { throw "Falta en el ZIP: $required" }
    }
    if (@($readArchive.Entries | Where-Object { $_.FullName -match '/(node_modules|\.nyc_output|entrega)/' }).Count -gt 0) {
        throw 'El paquete contiene carpetas que debian quedar fuera.'
    }
    Write-Output "Paquete verificado: $zipPath"
    Write-Output "Archivos incluidos: $($readArchive.Entries.Count)"
    Write-Output "Tamano: $((Get-Item -LiteralPath $zipPath).Length) bytes"
} finally {
    $readArchive.Dispose()
}
