$file = 'd:\Coding\Portofolio\index.html'
$content = Get-Content $file -Raw -Encoding UTF8

# Ganti semua path: assets/images/NAMA.ext -> assets/images/webp/NAMA.webp
$content = $content -replace 'assets/images/([\w\s\-\.]+?)\.(jpg|jpeg|JPG|JPEG|png|PNG)', 'assets/images/webp/$1.webp'

Set-Content $file $content -Encoding UTF8
Write-Host "Selesai! Semua path gambar sudah diupdate ke WebP." -ForegroundColor Green
