@echo off
chcp 65001 >nul
set "source=C:\Users\mohammed\OneDrive\Desktop\alalam\image\تصنيع هندريلا صناعيه وغير الصناعيه"
set "dest=C:\Users\mohammed\OneDrive\Desktop\alalam\public\images\handrails"

if not exist "%dest%" mkdir "%dest%"

copy "%source%\WhatsApp Image 2025-12-21 at 2.27.15 PM.jpeg" "%dest%\image1.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.16 PM (1).jpeg" "%dest%\image2.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.16 PM (2).jpeg" "%dest%\image3.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.16 PM (3).jpeg" "%dest%\image4.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.16 PM.jpeg" "%dest%\image5.jpeg" /Y

echo تم نسخ الصور بنجاح
pause

