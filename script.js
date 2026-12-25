
/* =========================================
   MADAM JII - CHRISTMAS SURPRISE WEBSITE
   UPDATED COMPLETE JAVASCRIPT
========================================= */

const PHOTO_COUNT = 60;
const VIDEO_COUNT = 10;

const MADAM_PHOTO = "./images/madam.jpg";

const selectedGiftLimit = 2;

let selectedGifts = [];
let currentMediaIndex = 0;
let mediaItems = [];

let crystalAnimationStarted = false;
let crystalAnimationFrame = null;

let canvas = null;
let ctx = null;

let canvasWidth = 0;
let canvasHeight = 0;

let crystalParticles = [];
let backgroundParticles = [];

let madamImage = new Image();
let photoLoaded = false;
let photoLoading = false;

let crystalStartTime = 0;
let loveMessageShown = false;

let snowCreated = false;
let galleryBuilt = false;

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =========================================
   PAGE NAVIGATION
========================================= */

function goTo(pageNumber) {

    const currentPage = document.querySelector(".page.active");

    if (currentPage) {
        currentPage.classList.remove("active");
    }

    const nextPage = document.getElementById(`page${pageNumber}`);

    if (!nextPage) {
        console.error(`Page ${pageNumber} not found.`);
        return;
    }

    nextPage.classList.add("active");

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


/* =========================================
   RESTART WEBSITE
========================================= */

function restart() {

    closeViewer();

    selectedGifts = [];

    document.querySelectorAll(".choice-card").forEach(card => {
        card.classList.remove("selected");
    });

    const selectionCount = document.getElementById("selectionCount");
    const confirmButton = document.getElementById("confirmGifts");
    const giftResult = document.getElementById("giftResult");
    const giftContinue = document.getElementById("giftContinue");
    const giftMessage = document.getElementById("giftMessage");
    const giftNext = document.getElementById("giftNext");
    const giftBox = document.getElementById("giftBox");
    const loveReveal = document.getElementById("loveReveal");

    if (selectionCount) {
        selectionCount.textContent = "0 / 2 gifts selected";
    }

    if (confirmButton) {
        confirmButton.disabled = true;
    }

    if (giftResult) giftResult.classList.add("hidden");
    if (giftContinue) giftContinue.classList.add("hidden");
    if (giftMessage) giftMessage.classList.add("hidden");
    if (giftNext) giftNext.classList.add("hidden");

    if (giftBox) {
        giftBox.style.display = "block";
        giftBox.style.transform = "";
    }

    if (loveReveal) {
        loveReveal.classList.remove("show");
    }

    const loveHeading = document.querySelector(".love-reveal h2");

    if (loveHeading) {
        loveHeading.style.animation = "none";
        void loveHeading.offsetWidth;
        loveHeading.style.animation = "";
    }

    loveMessageShown = false;
    crystalAnimationStarted = false;
    photoLoaded = false;
    photoLoading = false;

    if (crystalAnimationFrame) {
        cancelAnimationFrame(crystalAnimationFrame);
        crystalAnimationFrame = null;
    }

    crystalParticles = [];
    backgroundParticles = [];

    if (ctx && canvas) {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    }

    goTo(1);
}


/* =========================================
   PAGE 3 - GIFT REVEAL
========================================= */

function openGift() {

    const giftBox = document.getElementById("giftBox");
    const message = document.getElementById("giftMessage");
    const nextButton = document.getElementById("giftNext");

    if (!giftBox || !message || !nextButton) return;

    giftBox.style.transform = "scale(1.35) rotate(15deg)";

    setTimeout(() => {

        giftBox.style.display = "none";

        message.classList.remove("hidden");
        nextButton.classList.remove("hidden");

        createSmallHearts(12);

    }, 500);
}


/* =========================================
   PAGE 6 - CHOOSE TWO GIFTS
========================================= */

function selectGift(card) {

    if (!card) return;

    const giftName = card.dataset.gift;

    if (!giftName) return;

    if (selectedGifts.includes(giftName)) {

        selectedGifts = selectedGifts.filter(
            gift => gift !== giftName
        );

        card.classList.remove("selected");

    } else {

        if (selectedGifts.length >= selectedGiftLimit) {

            alert("You can choose only two gifts, my love! ❤️");

            return;
        }

        selectedGifts.push(giftName);
        card.classList.add("selected");
    }

    const selectionCount = document.getElementById("selectionCount");
    const confirmButton = document.getElementById("confirmGifts");

    if (selectionCount) {
        selectionCount.textContent =
            `${selectedGifts.length} / 2 gifts selected`;
    }

    if (confirmButton) {
        confirmButton.disabled = selectedGifts.length !== 2;
    }
}


function confirmGifts() {

    if (selectedGifts.length !== 2) return;

    const result = document.getElementById("giftResult");

    if (!result) return;

    result.innerHTML = `
        Your two gifts are:<br><br>
        ❤️ ${selectedGifts[0]}<br>
        ❤️ ${selectedGifts[1]}<br><br>
        Every gift is special, but having you is my favourite gift. 🥰
    `;

    result.classList.remove("hidden");

    const continueButton = document.getElementById("giftContinue");

    if (continueButton) {
        continueButton.classList.remove("hidden");
    }

    createSmallHearts(15);
}


/* =========================================
   PAGE 8 AND 9 - MEMORIES GALLERY
========================================= */

function openMemories() {

    buildMemories();
    goTo(9);
}


function buildMemories() {

    const gallery = document.getElementById("galleryGrid");

    if (!gallery) {
        console.error("galleryGrid element not found in HTML.");
        return;
    }

    if (galleryBuilt) return;

    gallery.innerHTML = "";
    mediaItems = [];

    /* -------------------------------------
       ADD 60 PHOTOS
       images/photo1.jpg to photo60.jpg
    ------------------------------------- */

    for (let i = 1; i <= PHOTO_COUNT; i++) {

        const path = `./images/photo${i}.jpg`;

        const mediaIndex = mediaItems.length;

        mediaItems.push({
            type: "photo",
            src: path,
            label: `Photo ${i}`
        });

        const item = document.createElement("button");

        item.className = "gallery-item";
        item.type = "button";
        item.setAttribute("aria-label", `Open photo ${i}`);

        const img = document.createElement("img");

        img.src = path;
        img.alt = `Our memory ${i}`;
        img.loading = "lazy";

        img.onerror = function () {

            this.style.display = "none";

            item.classList.add("missing-photo");

            if (!item.querySelector(".missing-placeholder")) {

                const placeholder = document.createElement("span");

                placeholder.textContent = "❤️";
                placeholder.className = "missing-placeholder";

                placeholder.style.cssText = `
                    font-size:35px;
                    position:absolute;
                    inset:0;
                    display:grid;
                    place-items:center;
                `;

                item.appendChild(placeholder);
            }
        };

        const number = document.createElement("span");

        number.className = "media-number";
        number.textContent = `Photo ${i}`;

        item.appendChild(img);
        item.appendChild(number);

        item.addEventListener("click", () => {
            openMedia(mediaIndex);
        });

        gallery.appendChild(item);
    }


    /* -------------------------------------
       ADD 10 VIDEOS
       videos/video1.mp4 to video10.mp4
    ------------------------------------- */

    for (let i = 1; i <= VIDEO_COUNT; i++) {

        const path = `./videos/video${i}.mp4`;

        const mediaIndex = mediaItems.length;

        mediaItems.push({
            type: "video",
            src: path,
            label: `Video ${i}`
        });

        const item = document.createElement("button");

        item.className = "gallery-item video-item";
        item.type = "button";
        item.setAttribute("aria-label", `Play video ${i}`);

        const video = document.createElement("video");

        video.src = path;
        video.preload = "metadata";
        video.muted = true;
        video.playsInline = true;

        const number = document.createElement("span");

        number.className = "media-number";
        number.textContent = `Video ${i} ▶`;

        item.appendChild(video);
        item.appendChild(number);

        item.addEventListener("click", () => {
            openMedia(mediaIndex);
        });

        gallery.appendChild(item);
    }

    galleryBuilt = true;

    console.log("Memories gallery created.");
    console.log("Total photos:", PHOTO_COUNT);
    console.log("Total videos:", VIDEO_COUNT);
}


/* =========================================
   PHOTO AND VIDEO VIEWER
========================================= */

function openMedia(index) {

    if (!mediaItems.length) return;

    if (index < 0 || index >= mediaItems.length) return;

    currentMediaIndex = index;

    showCurrentMedia();

    const viewer = document.getElementById("viewer");

    if (viewer) {
        viewer.classList.add("open");
    }

    document.body.style.overflow = "hidden";
}


function showCurrentMedia() {

    const media = mediaItems[currentMediaIndex];

    if (!media) return;

    const container = document.getElementById("viewerContent");

    if (!container) return;

    container.innerHTML = "";

    if (media.type === "photo") {

        const img = document.createElement("img");

        img.src = media.src;
        img.alt = media.label;

        img.onerror = function () {
            this.alt = `${media.label} could not be loaded. Check its file path.`;
            console.error("Photo not found:", media.src);
        };

        container.appendChild(img);

    } else {

        const video = document.createElement("video");

        video.src = media.src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;

        container.appendChild(video);

        video.play().catch(() => {
            // User can press play manually if autoplay is blocked.
        });
    }

    const counter = document.getElementById("viewerCounter");

    if (counter) {
        counter.textContent =
            `${currentMediaIndex + 1} / ${mediaItems.length} — ${media.label}`;
    }
}


function changeMedia(direction) {

    if (!mediaItems.length) return;

    currentMediaIndex += direction;

    if (currentMediaIndex < 0) {
        currentMediaIndex = mediaItems.length - 1;
    }

    if (currentMediaIndex >= mediaItems.length) {
        currentMediaIndex = 0;
    }

    showCurrentMedia();
}


function closeViewer() {

    const viewer = document.getElementById("viewer");
    const container = document.getElementById("viewerContent");

    if (!viewer || !container) return;

    const video = container.querySelector("video");

    if (video) {

        video.pause();

        video.removeAttribute("src");

        video.load();
    }

    viewer.classList.remove("open");

    container.innerHTML = "";

    document.body.style.overflow = "";
}


/* =========================================
   PAGE 10 - OPEN FINAL SURPRISE
========================================= */

function openCrystalPage() {

    goTo(11);
}


/* =========================================
   PAGE 11 - LOVE REVEAL
========================================= */

function revealCrystalLove() {

    const reveal = document.getElementById("loveReveal");

    if (reveal) {
        reveal.classList.add("show");
    }

    loveMessageShown = true;

    createFloatingLove(35);
}


/* =========================================
   START CRYSTAL ANIMATION
========================================= */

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

    resizeCrystalCanvas();

    if (!photoLoaded && !photoLoading) {

        photoLoading = true;

        madamImage.onload = function () {

            photoLoaded = true;
            photoLoading = false;

            createCrystalParticles();

            crystalStartTime = performance.now();

            console.log("Madam Jii photo loaded successfully.");
        };

        madamImage.onerror = function () {

            photoLoading = false;

            console.error(
                "Photo not found! Please check ./images/madam.jpg"
            );

            ctx.save();

            ctx.fillStyle = "#ffd8f0";
            ctx.font = "16px Arial";
            ctx.textAlign = "center";

            ctx.fillText(
                "Please check images/madam.jpg",
                canvasWidth / 2,
                canvasHeight / 2
            );

            ctx.restore();
        };

        madamImage.src = MADAM_PHOTO;

    } else if (photoLoaded) {

        createCrystalParticles();

        crystalStartTime = performance.now();
    }

    createBackgroundParticles();

    animateCrystal();
}


/* =========================================
   RESPONSIVE CANVAS
========================================= */

function resizeCrystalCanvas() {

    if (!canvas || !ctx) return;

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;

    canvas.width = Math.floor(canvasWidth * dpr);
    canvas.height = Math.floor(canvasHeight * dpr);

    canvas.style.width = canvasWidth + "px";
    canvas.style.height = canvasHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createBackgroundParticles();

    if (photoLoaded) {

        createCrystalParticles();

        crystalStartTime = performance.now();
    }
}


/* =========================================
   CREATE PORTRAIT PARTICLES
========================================= */

function createCrystalParticles() {

    crystalParticles = [];

    if (!photoLoaded || !canvasWidth || !canvasHeight) return;

    const sampleCanvas = document.createElement("canvas");

    const sampleCtx = sampleCanvas.getContext("2d");

    const sampleWidth = 180;
    const sampleHeight = 260;

    sampleCanvas.width = sampleWidth;
    sampleCanvas.height = sampleHeight;

    const imageRatio = madamImage.width / madamImage.height;

    const targetRatio = sampleWidth / sampleHeight;

    let sx = 0;
    let sy = 0;

    let sw = madamImage.width;
    let sh = madamImage.height;

    if (imageRatio > targetRatio) {

        sw = madamImage.height * targetRatio;

        sx = (madamImage.width - sw) / 2;

    } else {

        sh = madamImage.width / targetRatio;

        sy = (madamImage.height - sh) / 2;
    }

    sampleCtx.drawImage(
        madamImage,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        sampleWidth,
        sampleHeight
    );

    const imageData = sampleCtx.getImageData(
        0,
        0,
        sampleWidth,
        sampleHeight
    );

    const pixels = imageData.data;

    const portraitWidth = Math.min(
        canvasWidth * 0.72,
        330
    );

    const portraitHeight = Math.min(
        canvasHeight * 0.49,
        430
    );

    const centerX = canvasWidth / 2;
    const centerY = canvasHeight * 0.49;

    const step = 2;

    for (let y = 0; y < sampleHeight; y += step) {

        for (let x = 0; x < sampleWidth; x += step) {

            const index = (y * sampleWidth + x) * 4;

            const red = pixels[index];
            const green = pixels[index + 1];
            const blue = pixels[index + 2];
            const alpha = pixels[index + 3];

            if (alpha < 100) continue;

            const nx = (x - sampleWidth / 2) / sampleWidth;
            const ny = (y - sampleHeight / 2) / sampleHeight;

            const targetX = centerX + nx * portraitWidth;
            const targetY = centerY + ny * portraitHeight;

            const angle = Math.random() * Math.PI * 2;
            const radius = 130 + Math.random() * 360;

            crystalParticles.push({

                x: centerX + Math.cos(angle) * radius,
                y: centerY + Math.sin(angle) * radius,

                tx: targetX,
                ty: targetY,

                color: `rgb(${red},${green},${blue})`,

                size: 0.7 + Math.random() * 1.1,

                delay: Math.random() * 0.8,

                phase: Math.random() * Math.PI * 2
            });
        }
    }

    console.log(
        "Portrait particles created:",
        crystalParticles.length
    );
}


/* =========================================
   BACKGROUND PARTICLES
========================================= */

function createBackgroundParticles() {

    backgroundParticles = [];

    const count = Math.max(
        60,
        Math.min(160, Math.floor(canvasWidth / 5))
    );

    for (let i = 0; i < count; i++) {

        backgroundParticles.push({

            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,

            size: Math.random() * 2 + 0.4,

            speed: Math.random() * 0.5 + 0.1,

            alpha: Math.random() * 0.7 + 0.2,

            phase: Math.random() * Math.PI * 2
        });
    }
}


/* =========================================
   DRAW PORTRAIT
========================================= */

function drawCrystalParticles(time) {

    if (!photoLoaded || !crystalParticles.length) return;

    const elapsed = (time - crystalStartTime) / 1000;

    crystalParticles.forEach(particle => {

        const progress = Math.max(
            0,
            Math.min(
                1,
                (elapsed - particle.delay) / 4.5
            )
        );

        const ease = 1 - Math.pow(1 - progress, 4);

        const x = particle.x +
            (particle.tx - particle.x) * ease;

        const y = particle.y +
            (particle.ty - particle.y) * ease;

        const shimmer =
            0.72 +
            Math.sin(time * 0.004 + particle.phase) * 0.28;

        ctx.save();

        ctx.globalAlpha =
            Math.min(1, progress * 1.7) * shimmer;

        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 7;
        ctx.shadowColor = "#ffb5f3";

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    });

    // Automatically reveal the love message.

    if (elapsed > 5.8 && !loveMessageShown) {

        loveMessageShown = true;

        revealCrystalLove();
    }
}


/* =========================================
   DRAW BACKGROUND STARS
========================================= */

function drawBackgroundParticles(time) {

    backgroundParticles.forEach(particle => {

        particle.y -= particle.speed;

        if (particle.y < -5) {

            particle.y = canvasHeight + 5;

            particle.x = Math.random() * canvasWidth;
        }

        const alpha = particle.alpha *
            (
                0.6 +
                Math.sin(time * 0.002 + particle.phase) * 0.4
            );

        ctx.save();

        ctx.globalAlpha = Math.max(0, alpha);

        ctx.fillStyle = "#ffe5ff";

        ctx.shadowBlur = 10;
        ctx.shadowColor = "#f7c4ff";

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    });
}


/* =========================================
   FLOATING PHOTO SPARKLES
========================================= */

function drawPhotoSparkles(time) {

    const cx = canvasWidth / 2;
    const cy = canvasHeight * 0.49;

    for (let i = 0; i < 24; i++) {

        const angle =
            time * 0.0003 + i * Math.PI * 2 / 24;

        const radius =
            175 + Math.sin(time * 0.0015 + i) * 25;

        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;

        const size =
            1.5 + Math.sin(time * 0.003 + i) * 1.5;

        ctx.save();

        ctx.globalAlpha =
            0.5 + Math.sin(time * 0.004 + i) * 0.4;

        ctx.fillStyle = "#ffffff";

        ctx.shadowBlur = 16;
        ctx.shadowColor = "#ffb5f3";

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            Math.max(0.5, size),
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }
}


/* =========================================
   MAIN ANIMATION LOOP
========================================= */

function animateCrystal(time = 0) {

    if (!ctx || !canvas || !crystalAnimationStarted) return;

    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    drawBackgroundParticles(time);

    if (photoLoaded) {

        drawPhotoSparkles(time);

        drawCrystalParticles(time);
    }

    crystalAnimationFrame =
        requestAnimationFrame(animateCrystal);
}


/* =========================================
   FLOATING HEARTS AND DIAMONDS
========================================= */

function createFloatingLove(amount = 20) {

    const symbols = [
        "❤️",
        "💕",
        "💖",
        "💗",
        "💎",
        "✨"
    ];

    for (let i = 0; i < amount; i++) {

        setTimeout(() => {

            const element = document.createElement("div");

            element.className = "floating-love";

            element.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            element.style.left = `${Math.random() * 95}%`;

            element.style.top = `${55 + Math.random() * 40}%`;

            element.style.fontSize =
                `${16 + Math.random() * 25}px`;

            document.body.appendChild(element);

            setTimeout(() => {
                element.remove();
            }, 3800);

        }, i * 100);
    }
}


function createSmallHearts(amount = 10) {

    createFloatingLove(amount);
}


/* =========================================
   CHRISTMAS SNOW EFFECT
========================================= */

function createSnow() {

    const snowLayer = document.getElementById("snowLayer");

    if (!snowLayer || snowCreated) return;

    snowCreated = true;

    const snowCount = 45;

    for (let i = 0; i < snowCount; i++) {

        const snow = document.createElement("span");

        snow.className = "snowflake";

        snow.textContent = Math.random() > 0.5 ? "❄" : "·";

        snow.style.left = `${Math.random() * 100}%`;

        snow.style.fontSize =
            `${8 + Math.random() * 15}px`;

        snow.style.animationDuration =
            `${7 + Math.random() * 12}s`;

        snow.style.animationDelay =
            `${Math.random() * 10}s`;

        snow.style.opacity =
            `${0.2 + Math.random() * 0.7}`;

        snowLayer.appendChild(snow);
    }
}


/* =========================================
   KEYBOARD SUPPORT
========================================= */

document.addEventListener("keydown", event => {

    const viewer = document.getElementById("viewer");

    if (!viewer || !viewer.classList.contains("open")) return;

    if (event.key === "Escape") {
        closeViewer();
    }

    if (event.key === "ArrowLeft") {
        changeMedia(-1);
    }

    if (event.key === "ArrowRight") {
        changeMedia(1);
    }
});


/* =========================================
   INITIALIZE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    createSnow();

    console.log("Madam Jii Christmas Website Loaded ❤️");

});
