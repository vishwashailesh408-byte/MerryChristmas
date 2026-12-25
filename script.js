
/* =========================================
   MADAM JII - CHRISTMAS SURPRISE WEBSITE
   Complete JavaScript
========================================= */

const PHOTO_COUNT = 60;
const VIDEO_COUNT = 10;

// =========================================
// IMAGE AND VIDEO PATHS
// =========================================

const MADAM_PHOTO = "./images/madam.jpg";

const photos = [
    "./images/photo1.jpg",
    "./images/photo2.jpg",
    "./images/photo3.jpg",
    "./images/photo4.jpg",
    "./images/photo5.jpg",
    "./images/photo6.jpg",
    "./images/photo7.jpg",
    "./images/photo8.jpg",
    "./images/photo9.jpg",
    "./images/photo10.jpg",
    "./images/photo11.jpg",
    "./images/photo12.jpg",
    "./images/photo13.jpg",
    "./images/photo14.jpg",
    "./images/photo15.jpg",
    "./images/photo16.jpg",
    "./images/photo17.jpg",
    "./images/photo18.jpg",
    "./images/photo19.jpg",
    "./images/photo20.jpg",
    "./images/photo21.jpg",
    "./images/photo22.jpg",
    "./images/photo23.jpg",
    "./images/photo24.jpg",
    "./images/photo25.jpg",
    "./images/photo26.jpg",
    "./images/photo27.jpg",
    "./images/photo28.jpg",
    "./images/photo29.jpg",
    "./images/photo30.jpg",
    "./images/photo31.jpg",
    "./images/photo32.jpg",
    "./images/photo33.jpg",
    "./images/photo34.jpg",
    "./images/photo35.jpg",
    "./images/photo36.jpg",
    "./images/photo37.jpg",
    "./images/photo38.jpg",
    "./images/photo39.jpg",
    "./images/photo40.jpg",
    "./images/photo41.jpg",
    "./images/photo42.jpg",
    "./images/photo43.jpg",
    "./images/photo44.jpg",
    "./images/photo45.jpg",
    "./images/photo46.jpg",
    "./images/photo47.jpg",
    "./images/photo48.jpg",
    "./images/photo49.jpg",
    "./images/photo50.jpg",
    "./images/photo51.jpg",
    "./images/photo52.jpg",
    "./images/photo53.jpg",
    "./images/photo54.jpg",
    "./images/photo55.jpg",
    "./images/photo56.jpg",
    "./images/photo57.jpg",
    "./images/photo58.jpg",
    "./images/photo59.jpg",
    "./images/photo60.jpg"
];

const videos = [
    "./videos/video1.mp4",
    "./videos/video2.mp4",
    "./videos/video3.mp4",
    "./videos/video4.mp4",
    "./videos/video5.mp4",
    "./videos/video6.mp4",
    "./videos/video7.mp4",
    "./videos/video8.mp4",
    "./videos/video9.mp4",
    "./videos/video10.mp4"
];

// =========================================
// GLOBAL VARIABLES
// =========================================

let selectedGifts = [];
let currentMediaIndex = 0;
let mediaItems = [];

let crystalAnimationStarted = false;
let crystalAnimationFrame = null;

let canvas;
let ctx;
let crystalParticles = [];
let backgroundSparkles = [];

let crystalImage = new Image();
let crystalImageLoaded = false;

let canvasWidth = 0;
let canvasHeight = 0;

// =========================================
// PAGE NAVIGATION
// =========================================

function goTo(pageNumber) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const targetPage = document.getElementById(`page${pageNumber}`);

    if (!targetPage) {
        console.error(`Page ${pageNumber} not found.`);
        return;
    }

    targetPage.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (pageNumber === 9) {
        buildMemories();
    }

    if (pageNumber === 11) {
        startCrystal();
    }
}

// =========================================
// RESTART WEBSITE
// =========================================

function restart() {

    selectedGifts = [];
    currentMediaIndex = 0;
    mediaItems = [];

    stopCrystalAnimation();

    goTo(1);
}

// =========================================
// GIFT REVEAL
// =========================================

function openGift() {

    const giftBox = document.getElementById("giftBox");

    if (giftBox) {
        giftBox.classList.add("opened");
    }

    const giftMessage = document.getElementById("giftMessage");

    if (giftMessage) {
        giftMessage.classList.add("show");
    }
}

// =========================================
// GIFT SELECTION
// =========================================

function selectGift(card) {

    if (card.classList.contains("selected")) {

        card.classList.remove("selected");

        selectedGifts = selectedGifts.filter(
            gift => gift !== card.dataset.gift
        );

        return;
    }

    if (selectedGifts.length >= 2) {
        alert("You can choose only two gifts, Madam Jii ❤️");
        return;
    }

    card.classList.add("selected");

    selectedGifts.push(card.dataset.gift);
}

// =========================================
// CONFIRM TWO GIFTS
// =========================================

function confirmGifts() {

    if (selectedGifts.length !== 2) {
        alert("Please select your two favourite gifts ❤️");
        return;
    }

    const message = document.getElementById("giftSelectionMessage");

    if (message) {
        message.innerHTML =
            `Your two gifts are ${selectedGifts.join(" and ")} ❤️`;
    }

    goTo(7);
}

// =========================================
// MEMORIES INTRODUCTION
// =========================================

function openMemories() {
    goTo(9);
}

// =========================================
// BUILD PHOTO AND VIDEO GALLERY
// =========================================

function buildMemories() {

    const gallery = document.getElementById("galleryGrid");

    if (!gallery) {
        console.error("galleryGrid not found in HTML.");
        return;
    }

    gallery.innerHTML = "";
    mediaItems = [];

    // -----------------------------
    // ADD ALL 60 PHOTOS
    // -----------------------------

    photos.forEach((path, index) => {

        const item = {
            type: "image",
            src: path,
            title: `Memory ${index + 1}`
        };

        mediaItems.push(item);

        const card = document.createElement("div");

        card.className = "memory-card";

        const image = document.createElement("img");

        image.src = path;
        image.alt = `Memory ${index + 1}`;
        image.loading = "lazy";

        image.onerror = function () {
            card.classList.add("media-error");
            card.innerHTML = `
                <div class="media-placeholder">
                    <span>❤️</span>
                    <p>Photo ${index + 1} not found</p>
                </div>
            `;
        };

        card.appendChild(image);

        card.addEventListener("click", () => {
            openMedia(index);
        });

        gallery.appendChild(card);
    });

    // -----------------------------
    // ADD ALL 10 VIDEOS
    // -----------------------------

    videos.forEach((path, index) => {

        const mediaIndex = mediaItems.length;

        const item = {
            type: "video",
            src: path,
            title: `Video Memory ${index + 1}`
        };

        mediaItems.push(item);

        const card = document.createElement("div");

        card.className = "memory-card video-card";

        const video = document.createElement("video");

        video.src = path;
        video.preload = "metadata";
        video.muted = true;
        video.playsInline = true;

        const playIcon = document.createElement("div");

        playIcon.className = "video-play-icon";
        playIcon.textContent = "▶";

        video.onerror = function () {
            card.classList.add("media-error");
            card.innerHTML = `
                <div class="media-placeholder">
                    <span>🎬</span>
                    <p>Video ${index + 1} not found</p>
                </div>
            `;
        };

        card.appendChild(video);
        card.appendChild(playIcon);

        card.addEventListener("click", () => {
            openMedia(mediaIndex);
        });

        gallery.appendChild(card);
    });

    console.log(
        `Gallery created: ${photos.length} photos and ${videos.length} videos.`
    );
}

// =========================================
// OPEN PHOTO OR VIDEO VIEWER
// =========================================

function openMedia(index) {

    currentMediaIndex = index;

    const viewer = document.getElementById("viewer");

    if (!viewer) {
        console.error("viewer element not found.");
        return;
    }

    viewer.classList.add("active");

    showCurrentMedia();
}

// =========================================
// SHOW CURRENT MEDIA
// =========================================

function showCurrentMedia() {

    const viewerContent = document.getElementById("viewerContent");

    if (!viewerContent || mediaItems.length === 0) {
        return;
    }

    viewerContent.innerHTML = "";

    const item = mediaItems[currentMediaIndex];

    if (item.type === "image") {

        const image = document.createElement("img");

        image.src = item.src;
        image.alt = item.title;

        viewerContent.appendChild(image);

    } else {

        const video = document.createElement("video");

        video.src = item.src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;

        viewerContent.appendChild(video);
    }

    const counter = document.getElementById("mediaCounter");

    if (counter) {
        counter.textContent =
            `${currentMediaIndex + 1} / ${mediaItems.length}`;
    }
}

// =========================================
// NEXT / PREVIOUS MEDIA
// =========================================

function changeMedia(direction) {

    if (mediaItems.length === 0) return;

    currentMediaIndex += direction;

    if (currentMediaIndex < 0) {
        currentMediaIndex = mediaItems.length - 1;
    }

    if (currentMediaIndex >= mediaItems.length) {
        currentMediaIndex = 0;
    }

    showCurrentMedia();
}

// =========================================
// CLOSE VIEWER
// =========================================

function closeViewer() {

    const viewer = document.getElementById("viewer");
    const viewerContent = document.getElementById("viewerContent");

    if (viewer) {
        viewer.classList.remove("active");
    }

    if (viewerContent) {
        viewerContent.innerHTML = "";
    }
}

// =========================================
// OPEN FINAL CRYSTAL PAGE
// =========================================

function openCrystalPage() {

    goTo(11);
}

// =========================================
// CRYSTAL LOVE MESSAGE
// =========================================

function revealCrystalLove() {

    const loveMessage = document.getElementById("crystalLoveMessage");

    if (loveMessage) {
        loveMessage.classList.add("show");
    }
}

// =========================================
// START CRYSTAL ANIMATION
// =========================================

function startCrystal() {

    if (crystalAnimationStarted) return;

    canvas = document.getElementById("crystalCanvas");

    if (!canvas) {
        console.error("crystalCanvas not found.");
        return;
    }

    ctx = canvas.getContext("2d");

    if (!ctx) {
        console.error("Canvas context unavailable.");
        return;
    }

    crystalAnimationStarted = true;

    crystalImageLoaded = false;
    crystalParticles = [];
    backgroundSparkles = [];

    crystalImage = new Image();

    crystalImage.onload = function () {

        crystalImageLoaded = true;

        resizeCrystalCanvas();
        createCrystalParticles();

        console.log("Madam Jii portrait loaded successfully ❤️");
    };

    crystalImage.onerror = function () {

        console.error(
            "Portrait not found. Check that ./images/madam.jpg exists."
        );

        const errorMessage = document.getElementById("crystalError");

        if (errorMessage) {
            errorMessage.textContent =
                "Please check your image path: ./images/madam.jpg";
        }
    };

    crystalImage.src = MADAM_PHOTO;

    resizeCrystalCanvas();

    window.addEventListener("resize", resizeCrystalCanvas);

    createBackgroundSparkles();

    animateCrystal();
}

// =========================================
// STOP CRYSTAL ANIMATION
// =========================================

function stopCrystalAnimation() {

    if (crystalAnimationFrame) {
        cancelAnimationFrame(crystalAnimationFrame);
        crystalAnimationFrame = null;
    }

    crystalAnimationStarted = false;

    window.removeEventListener("resize", resizeCrystalCanvas);
}

// =========================================
// RESIZE CRYSTAL CANVAS
// =========================================

function resizeCrystalCanvas() {

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    canvasWidth = rect.width;
    canvasHeight = rect.height;

    canvas.width = Math.max(1, Math.floor(canvasWidth * pixelRatio));
    canvas.height = Math.max(1, Math.floor(canvasHeight * pixelRatio));

    ctx.setTransform(
        pixelRatio, 0,
        0, pixelRatio,
        0, 0
    );

    if (crystalImageLoaded) {
        createCrystalParticles();
    }
}

// =========================================
// CREATE IMAGE PARTICLES
// =========================================

function createCrystalParticles() {

    if (!crystalImageLoaded || !canvasWidth || !canvasHeight) {
        return;
    }

    const sampleCanvas = document.createElement("canvas");

    const sampleCtx = sampleCanvas.getContext("2d");

    const maxWidth = Math.min(canvasWidth * 0.72, 500);
    const maxHeight = Math.min(canvasHeight * 0.65, 500);

    const scale = Math.min(
        maxWidth / crystalImage.width,
        maxHeight / crystalImage.height
    );

    const imageWidth = crystalImage.width * scale;
    const imageHeight = crystalImage.height * scale;

    sampleCanvas.width = Math.max(1, Math.floor(imageWidth));
    sampleCanvas.height = Math.max(1, Math.floor(imageHeight));

    sampleCtx.drawImage(
        crystalImage,
        0,
        0,
        sampleCanvas.width,
        sampleCanvas.height
    );

    const imageData = sampleCtx.getImageData(
        0,
        0,
        sampleCanvas.width,
        sampleCanvas.height
    );

    const data = imageData.data;

    crystalParticles = [];

    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2 - 15;

    const step = Math.max(
        3,
        Math.floor(sampleCanvas.width / 100)
    );

    for (let y = 0; y < sampleCanvas.height; y += step) {

        for (let x = 0; x < sampleCanvas.width; x += step) {

            const pixelIndex =
                (y * sampleCanvas.width + x) * 4;

            const alpha = data[pixelIndex + 3];

            if (alpha < 80) continue;

            const red = data[pixelIndex];
            const green = data[pixelIndex + 1];
            const blue = data[pixelIndex + 2];

            const targetX =
                centerX - imageWidth / 2 + x;

            const targetY =
                centerY - imageHeight / 2 + y;

            const angle = Math.random() * Math.PI * 2;

            const distance = 150 + Math.random() * 250;

            crystalParticles.push({

                x: centerX + Math.cos(angle) * distance,
                y: centerY + Math.sin(angle) * distance,

                targetX,
                targetY,

                vx: 0,
                vy: 0,

                color: `rgba(${red},${green},${blue},${alpha / 255})`,

                size: Math.random() * 2.5 + 1,

                delay: Math.random() * 100

            });
        }
    }
}

// =========================================
// BACKGROUND SPARKLES
// =========================================

function createBackgroundSparkles() {

    backgroundSparkles = [];

    for (let i = 0; i < 100; i++) {

        backgroundSparkles.push({

            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,

            size: Math.random() * 2 + 0.5,

            alpha: Math.random(),

            speed: Math.random() * 0.02 + 0.005

        });
    }
}

// =========================================
// ANIMATE CRYSTAL
// =========================================

function animateCrystal() {

    if (!crystalAnimationStarted || !ctx) return;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    drawCrystalBackground();
    drawBackgroundSparkles();

    if (crystalImageLoaded) {
        drawCrystalParticles();
        drawCrystalOutline();
    }

    crystalAnimationFrame = requestAnimationFrame(animateCrystal);
}

// =========================================
// DRAW BACKGROUND
// =========================================

function drawCrystalBackground() {

    const gradient = ctx.createRadialGradient(
        canvasWidth / 2,
        canvasHeight / 2,
        10,
        canvasWidth / 2,
        canvasHeight / 2,
        Math.max(canvasWidth, canvasHeight) * 0.7
    );

    gradient.addColorStop(0, "rgba(80, 24, 65, 0.25)");
    gradient.addColorStop(1, "rgba(10, 5, 20, 0)");

    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
}

// =========================================
// DRAW BACKGROUND SPARKLES
// =========================================

function drawBackgroundSparkles() {

    backgroundSparkles.forEach(sparkle => {

        sparkle.alpha += sparkle.speed;

        if (sparkle.alpha > 1 || sparkle.alpha < 0) {
            sparkle.speed *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            sparkle.x,
            sparkle.y,
            sparkle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255, 220, 240, ${Math.max(0, sparkle.alpha)})`;

        ctx.fill();
    });
}

// =========================================
// DRAW IMAGE PARTICLES
// =========================================

function drawCrystalParticles() {

    crystalParticles.forEach(particle => {

        if (particle.delay > 0) {
            particle.delay--;
            return;
        }

        particle.x += (particle.targetX - particle.x) * 0.045;
        particle.y += (particle.targetY - particle.y) * 0.045;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 8;
        ctx.shadowColor = "#ffd6f0";

        ctx.fill();

        ctx.shadowBlur = 0;
    });
}

// =========================================
// DRAW CRYSTAL OUTLINE
// =========================================

function drawCrystalOutline() {

    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2 - 15;

    const size = Math.min(
        canvasWidth * 0.35,
        canvasHeight * 0.34,
        240
    );

    const gradient = ctx.createLinearGradient(
        centerX - size,
        centerY - size,
        centerX + size,
        centerY + size
    );

    gradient.addColorStop(0, "#fff4ff");
    gradient.addColorStop(0.5, "#f7b5e0");
    gradient.addColorStop(1, "#d8a5ff");

    ctx.save();

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2;

    ctx.shadowBlur = 18;
    ctx.shadowColor = "#ffb8ed";

    ctx.beginPath();

    ctx.moveTo(centerX, centerY - size);
    ctx.lineTo(centerX + size * 0.85, centerY - size * 0.3);
    ctx.lineTo(centerX + size * 0.7, centerY + size * 0.65);
    ctx.lineTo(centerX, centerY + size);
    ctx.lineTo(centerX - size * 0.7, centerY + size * 0.65);
    ctx.lineTo(centerX - size * 0.85, centerY - size * 0.3);
    ctx.closePath();

    ctx.stroke();

    // Crystal facets

    ctx.beginPath();

    ctx.moveTo(centerX, centerY - size);
    ctx.lineTo(centerX, centerY + size);

    ctx.moveTo(centerX - size * 0.85, centerY - size * 0.3);
    ctx.lineTo(centerX + size * 0.85, centerY - size * 0.3);

    ctx.moveTo(centerX - size * 0.7, centerY + size * 0.65);
    ctx.lineTo(centerX + size * 0.7, centerY + size * 0.65);

    ctx.stroke();

    ctx.restore();
}

// =========================================
// KEYBOARD SUPPORT
// =========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeViewer();
    }

    if (event.key === "ArrowRight") {
        changeMedia(1);
    }

    if (event.key === "ArrowLeft") {
        changeMedia(-1);
    }
});

// =========================================
// SNOW ANIMATION
// =========================================

function createSnow() {

    const snowContainer = document.getElementById("snowContainer");

    if (!snowContainer) return;

    for (let i = 0; i < 35; i++) {

        const snow = document.createElement("span");

        snow.className = "snowflake";
        snow.textContent = "❄";

        snow.style.left = Math.random() * 100 + "%";

        snow.style.animationDuration =
            (Math.random() * 5 + 5) + "s";

        snow.style.animationDelay =
            Math.random() * 5 + "s";

        snow.style.fontSize =
            (Math.random() * 10 + 8) + "px";

        snowContainer.appendChild(snow);
    }
}

// =========================================
// TYPEWRITER LETTER ANIMATION
// =========================================

function typeWriter(element, text, speed = 45) {

    if (!element) return;

    element.textContent = "";

    let index = 0;

    if (element.typeWriterTimer) {
        clearInterval(element.typeWriterTimer);
    }

    element.typeWriterTimer = setInterval(() => {

        element.textContent += text.charAt(index);

        index++;

        if (index >= text.length) {
            clearInterval(element.typeWriterTimer);
            element.typeWriterTimer = null;
        }

    }, speed);
}

// =========================================
// INITIALISE WEBSITE
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    createSnow();

    console.log("Madam Jii Christmas website loaded ❤️");

});
