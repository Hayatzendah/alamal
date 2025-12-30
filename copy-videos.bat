@echo off
chcp 65001 >nul
set "source=C:\Users\mohammed\OneDrive\Desktop\alalam\image\تقطيع الواح بلفايبر ليزر"
set "dest=C:\Users\mohammed\OneDrive\Desktop\alalam\public\videos\fiber-laser-sheet"

if not exist "%dest%" mkdir "%dest%"

copy "%source%\WhatsApp Video 2025-12-26 at 4.51.31 PM.mp4" "%dest%\video1.mp4" /Y
copy "%source%\WhatsApp Video 2025-12-26 at 4.52.48 PM.mp4" "%dest%\video2.mp4" /Y
copy "%source%\WhatsApp Video 2025-12-26 at 4.53.18 PM.mp4" "%dest%\video3.mp4" /Y
copy "%source%\WhatsApp Video 2025-12-27 at 9.30.03 AM.mp4" "%dest%\video4.mp4" /Y

echo تم نسخ الفيديوهات بنجاح
pause

