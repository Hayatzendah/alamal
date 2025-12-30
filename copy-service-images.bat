@echo off
chcp 65001 >nul
set "source=C:\Users\mohammed\OneDrive\Desktop\alalam\image\our des"
set "dest=C:\Users\mohammed\OneDrive\Desktop\alalam\public\images\services"

if not exist "%dest%" mkdir "%dest%"

copy "%source%\1.jpeg" "%dest%\service1.jpeg" /Y
copy "%source%\2.jpeg" "%dest%\service2.jpeg" /Y
copy "%source%\3.jpeg" "%dest%\service3.jpeg" /Y

echo تم نسخ الصور بنجاح
pause

