@echo off
chcp 65001 >nul
set "source=C:\Users\mohammed\OneDrive\Desktop\alalam\image\our des"
set "dest=C:\Users\mohammed\OneDrive\Desktop\alalam\public\images\services"

if not exist "%dest%" mkdir "%dest%"

copy "%source%\1.jpeg" "%dest%\service1.jpeg" /Y
copy "%source%\2.jpeg" "%dest%\service2.jpeg" /Y
copy "%source%\3.jpeg" "%dest%\service3.jpeg" /Y
copy "%source%\4.jpeg" "%dest%\service4.jpeg" /Y
copy "%source%\5.jpeg" "%dest%\service5.jpeg" /Y
copy "%source%\6.jpeg" "%dest%\service6.jpeg" /Y
copy "%source%\7.jpeg" "%dest%\service7.jpeg" /Y
copy "%source%\8.jpeg" "%dest%\service8.jpeg" /Y
copy "%source%\9.jpeg" "%dest%\service9.jpeg" /Y
copy "%source%\10.jpeg" "%dest%\service10.jpeg" /Y

echo تم نسخ جميع الصور بنجاح
pause

