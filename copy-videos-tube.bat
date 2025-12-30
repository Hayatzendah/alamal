@echo off
chcp 65001 >nul
set "source=C:\Users\mohammed\OneDrive\Desktop\alalam\image\تقطيع مواسير وعلب بلفايبر      ليزر"
set "dest=C:\Users\mohammed\OneDrive\Desktop\alalam\public\videos\fiber-laser-tube"

if not exist "%dest%" mkdir "%dest%"

copy "%source%\WhatsApp Video 2025-12-22 at 4.24.04 PM.mp4" "%dest%\video1.mp4" /Y
copy "%source%\WhatsApp Video 2025-12-25 at 11.26.32 AM.mp4" "%dest%\video2.mp4" /Y
copy "%source%\WhatsApp Video 2025-12-26 at 4.53.18 PM.mp4" "%dest%\video3.mp4" /Y

echo تم نسخ الفيديوهات بنجاح
pause

