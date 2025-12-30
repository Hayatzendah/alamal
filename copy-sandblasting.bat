@echo off
chcp 65001 >nul
set "source=C:\Users\mohammed\OneDrive\Desktop\alalam\image\سندره صناغيه"
set "dest=C:\Users\mohammed\OneDrive\Desktop\alalam\public\images\sandblasting"

if not exist "%dest%" mkdir "%dest%"

copy "%source%\WhatsApp Image 2025-12-21 at 2.27.11 PM (1).jpeg" "%dest%\image1.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.11 PM.jpeg" "%dest%\image2.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.12 PM (1).jpeg" "%dest%\image3.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.12 PM (2).jpeg" "%dest%\image4.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.12 PM (3).jpeg" "%dest%\image5.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.12 PM.jpeg" "%dest%\image6.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.13 PM.jpeg" "%dest%\image7.jpeg" /Y

echo تم نسخ الصور بنجاح
pause

