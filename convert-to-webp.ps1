# =====================================================
# Script Konversi Foto ke WebP - naku.photography
# =====================================================
# SYARAT: ImageMagick harus sudah terinstall
# Download: https://imagemagick.org/script/download.php#windows
# Centang "Add to PATH" saat install!
#
# Cara pakai:
#   powershell -ExecutionPolicy Bypass -File ".\convert-to-webp.ps1"
# =====================================================

$inputFolder  = ".\assets\images"
$outputFolder = ".\assets\images\webp"
$quality      = 80

# Cek apakah ImageMagick terinstall
if (-not (Get-Command magick -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: ImageMagick tidak ditemukan!" -ForegroundColor Red
    Write-Host "Download dari: https://imagemagick.org/script/download.php#windows" -ForegroundColor Yellow
    Write-Host "Pastikan centang 'Add to PATH' saat install, lalu restart PowerShell." -ForegroundColor Yellow
    exit 1
}

# Buat folder output jika belum ada
if (-not (Test-Path $outputFolder)) {
    New-Item -ItemType Directory -Path $outputFolder | Out-Null
    Write-Host "Folder output dibuat: $outputFolder" -ForegroundColor Green
}

# Ambil semua file gambar (bukan dari subfolder webp)
$images = Get-ChildItem -Path $inputFolder -File | Where-Object {
    $_.Extension -match '\.(jpg|jpeg|png)$' -and $_.Directory.Name -ne 'webp'
}

if ($images.Count -eq 0) {
    Write-Host "Tidak ada gambar ditemukan di $inputFolder" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Mulai konversi $($images.Count) foto ke WebP (Quality: $quality)..." -ForegroundColor Cyan
Write-Host "------------------------------------------------------------" -ForegroundColor DarkGray

$totalOriginal  = 0
$totalConverted = 0

foreach ($img in $images) {
    $outputFile = Join-Path $outputFolder ($img.BaseName + ".webp")

    # Konversi: hapus EXIF, resize max 2000px, quality 80
    & magick $img.FullName -auto-orient -strip -quality $quality -resize "2000x2000>" $outputFile

    if (Test-Path $outputFile) {
        $origKB   = [math]::Round($img.Length / 1KB, 0)
        $newKB    = [math]::Round((Get-Item $outputFile).Length / 1KB, 0)
        $pct      = [math]::Round((1 - $newKB / $origKB) * 100, 0)

        $totalOriginal  += $img.Length
        $totalConverted += (Get-Item $outputFile).Length

        Write-Host "OK  $($img.Name)" -ForegroundColor Green -NoNewline
        Write-Host " -> $($img.BaseName).webp" -ForegroundColor Yellow -NoNewline
        Write-Host "  ${origKB}KB -> ${newKB}KB  (hemat ${pct}%)" -ForegroundColor Gray
    }
    else {
        Write-Host "GAGAL: $($img.Name)" -ForegroundColor Red
    }
}

$origMB  = [math]::Round($totalOriginal  / 1MB, 1)
$newMB   = [math]::Round($totalConverted / 1MB, 1)
$savings = [math]::Round((1 - $totalConverted / $totalOriginal) * 100, 0)

Write-Host ""
Write-Host "------------------------------------------------------------" -ForegroundColor DarkGray
Write-Host "HASIL KONVERSI:" -ForegroundColor White
Write-Host "  Ukuran asal   : ${origMB} MB" -ForegroundColor Gray
Write-Host "  Ukuran WebP   : ${newMB} MB" -ForegroundColor Green
Write-Host "  Total hemat   : ${savings}%" -ForegroundColor Cyan
Write-Host ""
Write-Host "Foto WebP tersimpan di: $outputFolder" -ForegroundColor Green
Write-Host "Selanjutnya: ganti path foto di index.html ke folder webp/" -ForegroundColor Yellow
