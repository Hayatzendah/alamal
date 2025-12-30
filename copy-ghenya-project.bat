@echo off
chcp 65001 >nul
set "source=C:\Users\mohammed\OneDrive\Desktop\alalam\image\مشروع غنيا الاستوائيه"
set "dest=C:\Users\mohammed\OneDrive\Desktop\alalam\public\images\ghenya-project"

if not exist "%dest%" mkdir "%dest%"

copy "%source%\1a92fb29-76fa-4686-ac20-344c2751eb1f.jfif" "%dest%\image1.jfif" /Y
copy "%source%\2d65ed62-60a7-46e5-8be0-7b837ecbaa16.jfif" "%dest%\image2.jfif" /Y
copy "%source%\cd03110e-8656-4316-bdb8-918bff146fff.jfif" "%dest%\image3.jfif" /Y
copy "%source%\f3c3302b-9324-4bda-9cfd-3610f9c70514.jfif" "%dest%\image4.jfif" /Y

echo تم نسخ الصور بنجاح
pause

