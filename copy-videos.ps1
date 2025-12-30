$sourceDir = "C:\Users\mohammed\OneDrive\Desktop\alalam\image\تقطيع الواح بلفايبر ليزر"
$destDir = "C:\Users\mohammed\OneDrive\Desktop\alalam\public\videos\fiber-laser-sheet"

# إنشاء المجلد إذا لم يكن موجوداً
if (-not (Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
}

# نسخ الملفات
$files = Get-ChildItem -Path $sourceDir -Filter "*.mp4"
$counter = 1

foreach ($file in $files) {
    $destFile = Join-Path $destDir "video$counter.mp4"
    Copy-Item $file.FullName -Destination $destFile -Force
    Write-Host "تم نسخ: $($file.Name) -> video$counter.mp4"
    $counter++
}

Write-Host "تم نسخ $($files.Count) ملف بنجاح"

