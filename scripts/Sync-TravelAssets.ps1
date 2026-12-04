[CmdletBinding()]
param(
    [Parameter(Mandatory = $false)]
    [string]$SourceRepoPath = (Join-Path $PSScriptRoot "..\..\..\official"),

    [Parameter(Mandatory = $false)]
    [string]$DestinationRepoPath = (Join-Path $PSScriptRoot "..")
)

$ErrorActionPreference = "Stop"

$sourceRoot = (Resolve-Path -LiteralPath $SourceRepoPath).Path
$destinationRoot = (Resolve-Path -LiteralPath $DestinationRepoPath).Path
$sourceAssets = Join-Path $sourceRoot "assets\travel"
$destinationImages = Join-Path $destinationRoot "public\images\travel"
$destinationData = Join-Path $destinationRoot "src\data\travel"
$destinationDocs = Join-Path $destinationRoot "docs\travel-assets"

if (-not (Test-Path -LiteralPath $sourceAssets -PathType Container)) {
    throw "Source travel assets were not found: $sourceAssets"
}

$imageDirectories = @(
    "destinations",
    "activities",
    "transportation",
    "editorial",
    "equipment",
    "thumbnails"
)

foreach ($directory in $imageDirectories) {
    $sourceDirectory = Join-Path $sourceAssets $directory
    if (Test-Path -LiteralPath $sourceDirectory -PathType Container) {
        $destinationDirectory = Join-Path $destinationImages $directory
        New-Item -ItemType Directory -Path $destinationDirectory -Force | Out-Null
        Get-ChildItem -LiteralPath $sourceDirectory -File -Recurse |
            Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|webp|avif)$' } |
            ForEach-Object {
                $relativePath = $_.FullName.Substring($sourceDirectory.Length).TrimStart('\','/')
                $targetPath = Join-Path $destinationDirectory $relativePath
                $targetParent = Split-Path -Parent $targetPath
                New-Item -ItemType Directory -Path $targetParent -Force | Out-Null
                Copy-Item -LiteralPath $_.FullName -Destination $targetPath -Force
            }
    }
}

$mountainSource = Join-Path $sourceAssets "metadata\mountains"
if (-not (Test-Path -LiteralPath $mountainSource -PathType Container)) {
    throw "Mountain metadata was not found: $mountainSource"
}

New-Item -ItemType Directory -Path $destinationData -Force | Out-Null
Copy-Item -LiteralPath $mountainSource -Destination (Join-Path $destinationData "mountains") -Recurse -Force

New-Item -ItemType Directory -Path $destinationDocs -Force | Out-Null
foreach ($file in @("asset-manifest.csv", "SOURCES.md")) {
    $sourceFile = Join-Path $sourceAssets "metadata\$file"
    if (Test-Path -LiteralPath $sourceFile -PathType Leaf) {
        Copy-Item -LiteralPath $sourceFile -Destination (Join-Path $destinationDocs $file) -Force
    }
}

$imageCount = (Get-ChildItem -LiteralPath $destinationImages -File -Recurse -ErrorAction SilentlyContinue |
    Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|webp|avif)$' }).Count
$profileCount = (Get-ChildItem -LiteralPath (Join-Path $destinationData "mountains") -Filter "*.json" -File -ErrorAction SilentlyContinue).Count

Write-Host ""
Write-Host "Travel asset sync completed." -ForegroundColor Green
Write-Host "Images copied: $imageCount"
Write-Host "Mountain JSON files copied: $profileCount"
Write-Host "Images: $destinationImages"
Write-Host "Data:   $destinationData"
Write-Host "Docs:   $destinationDocs"
Write-Host ""
Write-Host "Review the copied files and commit them from the frontend repository."
