@echo off
chcp 65001 >nul
set "source=C:\Users\mohammed\OneDrive\Desktop\alalam\image\تصنيع خزنات السوائل"
set "destImages=C:\Users\mohammed\OneDrive\Desktop\alalam\public\images\tanks"
set "destVideos=C:\Users\mohammed\OneDrive\Desktop\alalam\public\videos\tanks"

if not exist "%destImages%" mkdir "%destImages%"
if not exist "%destVideos%" mkdir "%destVideos%"

REM نسخ الصور
copy "%source%\5d79da85-0105-4280-b90a-225599961be4.jfif" "%destImages%\image1.jfif" /Y
copy "%source%\43b138e1-e7ce-4bbc-bf67-17036aca9990.jfif" "%destImages%\image2.jfif" /Y
copy "%source%\117ff401-dcb1-41ab-98df-3f882ad206e7.jfif" "%destImages%\image3.jfif" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.13 PM (1).jpeg" "%destImages%\image4.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.13 PM.jpeg" "%destImages%\image5.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.14 PM (1).jpeg" "%destImages%\image6.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.14 PM.jpeg" "%destImages%\image7.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.19 PM.jpeg" "%destImages%\image8.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.20 PM (1).jpeg" "%destImages%\image9.jpeg" /Y
copy "%source%\WhatsApp Image 2025-12-21 at 2.27.20 PM.jpeg" "%destImages%\image10.jpeg" /Y

REM نسخ الفيديوهات
copy "%source%\WhatsApp Video 2025-12-27 at 9.33.30 AM (1).mp4" "%destVideos%\video1.mp4" /Y
copy "%source%\WhatsApp Video 2025-12-27 at 9.33.30 AM.mp4" "%destVideos%\video2.mp4" /Y

echo تم نسخ الملفات بنجاح
pause

