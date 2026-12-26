MADAM JII - COMPLETE 10 PAGE ROMANTIC WEBSITE

HOW TO RUN
1. Extract this ZIP.
2. Open the extracted folder in VS Code.
3. Put Madam Jii's portrait at: images/madam.jpg
4. Add your photos in memories/images using these exact names:
   photo-01.jpg, photo-02.jpg, ... photo-61.jpg
5. Add your videos in memories/videos using:
   video-01.mp4, video-02.mp4, ... video-11.mp4
6. Install/use the VS Code Live Server extension.
7. Right-click index.html > Open with Live Server.

PAGE FLOW
1 Welcome
2 Merry Christmas
3 Gift Reveal
4 Romantic Letter
5 Flowers
6 Choose Two Gifts
7 2027 Promise
8 Memories Introduction
9 2026 Memories (61 photos + 11 videos)
10 Final Surprise
11 Final photo (clear portrait with a single message at the bottom)

IMPORTANT IMAGE CHECK
After starting Live Server, open this URL in your browser:
http://127.0.0.1:5500/images/madam.jpg
If the image does not open, check that the file is named exactly madam.jpg and is inside the images folder.
Do not use an absolute Mac path in script.js. The correct relative path is:
const MADAM_PHOTO = "./images/madam.jpg";

The photo gallery shows numbered placeholders until you add the matching photo files.
Use JPG photos and MP4 videos for the simplest compatibility.

FINAL SURPRISE
The final page displays Madam Jii's portrait clearly with one message at the bottom.
