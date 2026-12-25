
/* =====================================================
   MADAM JII ❤️ - CHRISTMAS SURPRISE WEBSITE
   COMPLETE SCRIPT.JS
===================================================== */

"use strict";

/* =====================================================
   CONFIGURATION
===================================================== */

const PHOTO_COUNT = 60;
const VIDEO_COUNT = 10;

const MADAM_PHOTO = "./images/madam.jpg";

// Add your actual photo paths here.
// You currently have 5 examples. Add the remaining 55.
const photoPaths = [
    "./images/1.JPG",
    "./images/2.JPG",
    "./images/3.JPG",
    "./images/4.JPG",
    "./images/6.JPG",
   "./images/7.JPG",
   "./images/8.JPG",
   "./images/9.JPG",
   "./images/10.JPG",
   "./images/11.JPG",
   "./images/12.JPG",
   "./images/13.heic",
   "./images/14.JPG",
   "./images/15.JPG",
   "./images/16.JPG",
   "./images/17.JPG",
   "./images/18.JPG",
   "./images/19.JPG",
   "./images/20.JPG",
   "./images/21.JPG"
];

const videoPaths = [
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

/* =====================================================
   GLOBAL VARIABLES
===================================================== */

let selectedGifts = [];
let currentMediaIndex = 0;
let mediaItems = [];

const selectedGiftLimit = 2;

let crystalAnimationStarted = false;
let crystalAnimationFrame = null;

let canvas = null;
let ctx = null;

let canvasWidth = 0;
let canvasHeight = 0;

let crystalParticles = [];
let backgroundParticles = [];

let madamImage = null;
let photoLoaded = false;

let crystalStartTime = 0;
let loveMessageShown = false;

let resizeHandler = null;
let giftOpening = false;
let typingSequence = 0;

/* =====================================================
   COMMON HELPERS
===================================================== */

function getElement(id) {
    return document.getElementById(id);
}

function showElement(element) {
    if (element) {
        element.classList.remove("hidden");
        element.style.display = "block";
    }
}

function hideElement(element) {
    if (element) {
        element.classList.add("hidden");
        element.style.display = "none";
    }
}

/* =====================================================
   PAGE NAVIGATION
===================================================== */

function goTo(pageNumber) {

    typingSequence++;

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const targetPage = getElement(`page${pageNumber}`);

    if (!targetPage) {
        console.error(`Page ${pageNumber} not found.`);
        return;
    }

    targetPage.classList.add("active");

    if (pageNumber === 4 || pageNumber === 7) {
        typePageCopy(targetPage);
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (pageNumber === 11) {
        requestAnimationFrame(() => {
            startCrystal();
        });
    }
}

function typePageCopy(page) {

    const elements = [...page.querySelectorAll(".typing-copy")];

    if (!elements.length) return;

    const sequence = ++typingSequence;
    const copy = elements.map(element => {
        const text = element.dataset.fullText
            || element.textContent.replace(/\s+/g, " ").trim();

        element.dataset.fullText = text;
        element.setAttribute("aria-label", text);
        element.textContent = "";

        return { element, text };
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        copy.forEach(({ element, text }) => {
            element.textContent = text;
        });
        return;
    }

    let elementIndex = 0;
    let characterIndex = 0;

    function typeNext() {

        if (sequence !== typingSequence || elementIndex >= copy.length) return;

        const current = copy[elementIndex];
        characterIndex = Math.min(characterIndex + 2, current.text.length);
        current.element.textContent = current.text.slice(0, characterIndex);

        if (characterIndex === current.text.length) {
            elementIndex++;
            characterIndex = 0;
        }

        if (elementIndex < copy.length) {
            window.setTimeout(typeNext, 18);
        }
    }

    typeNext();
}

/* =====================================================
   RESTART WEBSITE
===================================================== */

function restart() {

    stopCrystalAnimation();

    selectedGifts = [];
    currentMediaIndex = 0;
    mediaItems = [];

    crystalAnimationStarted = false;
    photoLoaded = false;
    loveMessageShown = false;
    giftOpening = false;

    crystalParticles = [];
    backgroundParticles = [];

    const gallery = getElement("galleryGrid");

    if (gallery) {
        gallery.innerHTML = "";
        gallery.dataset.loaded = "false";
    }

    const selectionCount = getElement("selectionCount");
    const confirmButton = getElement("confirmGifts");
    const giftResult = getElement("giftResult");
    const giftContinue = getElement("giftContinue");
    const giftFeedback = getElement("giftFeedback");

    if (selectionCount) {
        selectionCount.textContent = "0 / 2 gifts selected";
    }

    if (confirmButton) {
        confirmButton.disabled = true;
    }

    hideElement(giftResult);
    hideElement(giftContinue);
    hideElement(giftFeedback);

    // Reset gift choices
    document.querySelectorAll(".choice-card").forEach(card => {
        card.classList.remove("selected");
    });

    // Reset gift box
    const giftBox = getElement("giftBox");

    if (giftBox) {
        giftBox.classList.remove("opened");
        giftBox.setAttribute("aria-label", "Open gift");
        const giftEmoji = giftBox.querySelector(".gift-emoji");
        if (giftEmoji) {
            giftEmoji.textContent = "🎁";
        }
    }

    const giftMessage = getElement("giftMessage");

    if (giftMessage) {
        giftMessage.classList.remove("show");
        hideElement(giftMessage);
    }

    const giftNext = getElement("giftNext");

    if (giftNext) {
        giftNext.classList.remove("show");
        hideElement(giftNext);
    }

    // Reset final love message
    const loveReveal = getElement("loveReveal");

    if (loveReveal) {
        loveReveal.classList.remove("show");
    }

    closeViewer();

    document.querySelectorAll(
        ".floating-love, .small-heart"
    ).forEach(el => el.remove());

    document.body.style.overflow = "";

    goTo(1);
}

/* =====================================================
   GIFT REVEAL - FIXED
===================================================== */

function openGift() {

    const giftBox = getElement("giftBox");
    const giftMessage = getElement("giftMessage");
    const giftNext = getElement("giftNext");

    if (!giftBox || !giftMessage || !giftNext) {
        console.error(
            "Gift elements missing. Check giftBox, giftMessage and giftNext IDs."
        );
        return;
    }

    // Prevent multiple clicks
    if (giftOpening || giftBox.classList.contains("opened")) {
        return;
    }

    giftOpening = true;

    // Start gift animation
    giftBox.classList.add("opened");
    giftBox.setAttribute("aria-label", "Gift opened");
    const giftEmoji = giftBox.querySelector(".gift-emoji");
    if (giftEmoji) {
        giftEmoji.textContent = "🎉";
    }

    // Reveal message and Continue button
    setTimeout(() => {

        giftMessage.classList.remove("hidden");
        giftMessage.style.display = "block";
        giftMessage.classList.add("show");

        // Keep the main action independent of decorative effects.
        giftNext.classList.remove("hidden");
        giftNext.style.display = "inline-block";

        giftOpening = false;

        createSmallHearts(12);

    }, 700);
}

/* =====================================================
   GIFT SELECTION
===================================================== */

function selectGift(card) {

    if (!card) return;

    const giftName = card.dataset.gift;

    if (!giftName) {
        console.error("Gift card needs a data-gift attribute.");
        return;
    }

    const isSelected = card.classList.contains("selected");

    if (isSelected) {

        card.classList.remove("selected");

        selectedGifts = selectedGifts.filter(
            gift => gift !== giftName
        );

    } else {

        if (selectedGifts.length >= selectedGiftLimit) {
            showGiftFeedback("You can choose only two gifts ❤️");
            return;
        }

        card.classList.add("selected");
        selectedGifts.push(giftName);
    }

    updateGiftSelection();
}

/* =====================================================
   UPDATE GIFT SELECTION
===================================================== */

function updateGiftSelection() {

    const selectionCount = getElement("selectionCount");
    const confirmButton = getElement("confirmGifts");

    hideElement(getElement("giftFeedback"));

    if (selectionCount) {
        selectionCount.textContent =
            `${selectedGifts.length} / 2 gifts selected`;
    }

    if (confirmButton) {
        confirmButton.disabled =
            selectedGifts.length !== selectedGiftLimit;
    }
}

/* =====================================================
   CONFIRM TWO GIFTS
===================================================== */

function confirmGifts() {

    if (selectedGifts.length !== selectedGiftLimit) {
        showGiftFeedback("Please select exactly two gifts ❤️");
        return;
    }

    const giftResult = getElement("giftResult");
    const giftContinue = getElement("giftContinue");

    if (giftResult) {

        giftResult.innerHTML = `
            <h2>Your Two Special Gifts ❤️</h2>
            <p>${selectedGifts.map(escapeHTML).join(" ❤️ ")}</p>
            <p>You deserve all the happiness in this world!</p>
        `;

        showElement(giftResult);
    }

    showElement(giftContinue);

    createSmallHearts(20);
}

function showGiftFeedback(message) {

    const feedback = getElement("giftFeedback");

    if (!feedback) return;

    feedback.textContent = message;
    showElement(feedback);
}

/* =====================================================
   HTML ESCAPE
===================================================== */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

/* =====================================================
   MEMORIES INTRODUCTION
===================================================== */

function openMemories() {

    buildMemories();

    goTo(9);
}

/* =====================================================
   BUILD MEMORIES GALLERY
===================================================== */

function buildMemories() {

    const gallery = getElement("galleryGrid");

    if (!gallery) {
        console.error("galleryGrid element not found.");
        return;
    }

    if (gallery.dataset.loaded === "true") {
        return;
    }

    gallery.innerHTML = "";
    mediaItems = [];

    /* ---------------- PHOTOS ---------------- */

    photoPaths.forEach((src, index) => {

        const mediaIndex = mediaItems.length;

        mediaItems.push({
            type: "photo",
            src,
            number: index + 1
        });

        const item = document.createElement("div");
        item.className = "gallery-item";
        item.dataset.index = mediaIndex;

        const image = document.createElement("img");

        image.src = src;
        image.alt = `Our Memory ${index + 1}`;
        image.loading = "lazy";

        image.onerror = function () {

            item.classList.add("missing-photo");

            item.innerHTML = `
                <div class="missing-placeholder">
                    <span>❤️</span>
                    <p>Memory ${index + 1}</p>
                    <small>Image not found</small>
                </div>
            `;
        };

        item.appendChild(image);

        const number = document.createElement("span");
        number.className = "media-number";
        number.textContent = `Memory ${index + 1}`;

        item.appendChild(number);

        item.addEventListener("click", () => {
            openMedia(mediaIndex);
        });

        gallery.appendChild(item);
    });

    /* ---------------- VIDEOS ---------------- */

    videoPaths.forEach((src, index) => {

        const mediaIndex = mediaItems.length;

        mediaItems.push({
            type: "video",
            src,
            number: index + 1
        });

        const item = document.createElement("div");

        item.className = "gallery-item video-item";
        item.dataset.index = mediaIndex;

        item.innerHTML = `
            <div class="video-thumbnail">
                <span class="play-icon">▶</span>
                <span class="media-number">
                    Video ${index + 1}
                </span>
            </div>
        `;

        item.addEventListener("click", () => {
            openMedia(mediaIndex);
        });

        gallery.appendChild(item);
    });

    gallery.dataset.loaded = "true";
}

/* =====================================================
   PHOTO AND VIDEO VIEWER
===================================================== */

function openMedia(index) {

    if (!mediaItems.length) return;

    if (index < 0 || index >= mediaItems.length) return;

    currentMediaIndex = index;

    const viewer = getElement("viewer");

    if (!viewer) return;

    viewer.classList.add("open");

    document.body.style.overflow = "hidden";

    showCurrentMedia();
}

/* =====================================================
   SHOW CURRENT MEDIA
===================================================== */

function showCurrentMedia() {

    const viewerContent = getElement("viewerContent");
    const viewerCounter = getElement("viewerCounter");

    if (!viewerContent || !mediaItems.length) return;

    const media = mediaItems[currentMediaIndex];

    viewerContent.innerHTML = "";

    if (media.type === "photo") {

        const image = document.createElement("img");

        image.src = media.src;
        image.alt = `Memory ${media.number}`;

        viewerContent.appendChild(image);

    } else {

        const video = document.createElement("video");

        video.src = media.src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;

        viewerContent.appendChild(video);

        video.play().catch(() => {
            // Browser may require the user to press Play.
        });
    }

    if (viewerCounter) {
        viewerCounter.textContent =
            `${currentMediaIndex + 1} / ${mediaItems.length}`;
    }
}

/* =====================================================
   CHANGE MEDIA
===================================================== */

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

/* =====================================================
   CLOSE VIEWER
===================================================== */

function closeViewer() {

    const viewer = getElement("viewer");
    const viewerContent = getElement("viewerContent");

    if (viewer) {
        viewer.classList.remove("open");
    }

    if (viewerContent) {

        const video = viewerContent.querySelector("video");

        if (video) {
            video.pause();
            video.removeAttribute("src");
            video.load();
        }

        viewerContent.innerHTML = "";
    }

    document.body.style.overflow = "";
}

/* =====================================================
   FINAL SURPRISE - CRYSTAL PAGE
===================================================== */

function openCrystalPage() {
    goTo(11);
}

/* =====================================================
   START CRYSTAL ANIMATION
===================================================== */

function startCrystal() {

    if (crystalAnimationStarted) return;

    canvas = getElement("crystalCanvas");

    if (!canvas) {
        console.error("crystalCanvas element not found.");
        return;
    }

    ctx = canvas.getContext("2d");

    if (!ctx) return;

    crystalAnimationStarted = true;

    photoLoaded = false;
    loveMessageShown = false;

    crystalParticles = [];

    crystalStartTime = performance.now();

    resizeCrystalCanvas();

    madamImage = new Image();

    madamImage.onload = function () {

        if (!crystalAnimationStarted) return;

        photoLoaded = true;

        createCrystalParticles();
    };

    madamImage.onerror = function () {

        console.error(
            "Madam's photo could not be loaded:",
            MADAM_PHOTO
        );
    };

    madamImage.src = MADAM_PHOTO;

    resizeHandler = resizeCrystalCanvas;

    window.addEventListener("resize", resizeHandler);

    crystalAnimationFrame =
        requestAnimationFrame(animateCrystal);
}

/* =====================================================
   STOP CRYSTAL ANIMATION
===================================================== */

function stopCrystalAnimation() {

    if (crystalAnimationFrame !== null) {

        cancelAnimationFrame(crystalAnimationFrame);

        crystalAnimationFrame = null;
    }

    if (resizeHandler) {

        window.removeEventListener(
            "resize",
            resizeHandler
        );

        resizeHandler = null;
    }

    crystalAnimationStarted = false;
}

/* =====================================================
   RESIZE CRYSTAL CANVAS
===================================================== */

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

    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createBackgroundParticles();

    if (photoLoaded) {
        createCrystalParticles();
    }
}

/* =====================================================
   CREATE CRYSTAL PHOTO PARTICLES
===================================================== */

function createCrystalParticles() {

    if (!photoLoaded || !madamImage || !canvas) return;

    crystalParticles = [];

    const sampleCanvas = document.createElement("canvas");

    const sampleCtx = sampleCanvas.getContext("2d");

    if (!sampleCtx) return;

    const aspectRatio = canvasWidth / canvasHeight;
    const longestSide = 480;
    const imageWidth = Math.round(
        aspectRatio >= 1 ? longestSide : longestSide * aspectRatio
    );
    const imageHeight = Math.round(
        aspectRatio >= 1 ? longestSide / aspectRatio : longestSide
    );

    sampleCanvas.width = imageWidth;
    sampleCanvas.height = imageHeight;

    const sourceAspectRatio =
        madamImage.naturalWidth / madamImage.naturalHeight;
    let sourceX = 0;
    let sourceY = 0;
    let sourceWidth = madamImage.naturalWidth;
    let sourceHeight = madamImage.naturalHeight;

    if (sourceAspectRatio > aspectRatio) {
        sourceWidth = sourceHeight * aspectRatio;
        sourceX = (madamImage.naturalWidth - sourceWidth) / 2;
    } else {
        sourceHeight = sourceWidth / aspectRatio;
        sourceY = (madamImage.naturalHeight - sourceHeight) / 2;
    }

    sampleCtx.drawImage(
        madamImage,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        imageWidth,
        imageHeight
    );

    const imageData = sampleCtx.getImageData(
        0,
        0,
        imageWidth,
        imageHeight
    );

    const pixels = imageData.data;

    const scaleX = canvasWidth / imageWidth;
    const scaleY = canvasHeight / imageHeight;
    const particleScale = Math.min(scaleX, scaleY);

    for (let y = 0; y < imageHeight; y += 2) {

        for (let x = 0; x < imageWidth; x += 2) {

            const pixelIndex =
                (y * imageWidth + x) * 4;

            const red = pixels[pixelIndex];
            const green = pixels[pixelIndex + 1];
            const blue = pixels[pixelIndex + 2];
            const alpha = pixels[pixelIndex + 3];

            if (alpha < 100) continue;

            const targetX = x * scaleX;
            const targetY = y * scaleY;

            crystalParticles.push({

                x: canvasWidth / 2 +
                    (Math.random() - 0.5) * canvasWidth,

                y: canvasHeight / 2 +
                    (Math.random() - 0.5) * canvasHeight,

                targetX,
                targetY,

                red,
                green,
                blue,
                alpha,

                size: (Math.random() * 0.7 + 0.55) * particleScale,

                speed: Math.random() * 0.035 + 0.015
            });
        }
    }
}

/* =====================================================
   CREATE BACKGROUND PARTICLES
===================================================== */

function createBackgroundParticles() {

    backgroundParticles = [];

    const amount = Math.min(
        Math.floor(
            (canvasWidth * canvasHeight) / 8000
        ),
        180
    );

    for (let i = 0; i < amount; i++) {

        backgroundParticles.push({

            x: Math.random() * canvasWidth,

            y: Math.random() * canvasHeight,

            size: Math.random() * 2 + 0.5,

            speed: Math.random() * 0.5 + 0.15,

            opacity: Math.random() * 0.7 + 0.2,

            phase: Math.random() * Math.PI * 2
        });
    }
}

/* =====================================================
   DRAW BACKGROUND PARTICLES
===================================================== */

function drawBackgroundParticles(time) {

    backgroundParticles.forEach(particle => {

        particle.y -= particle.speed;

        if (particle.y < 0) {

            particle.y = canvasHeight;

            particle.x = Math.random() * canvasWidth;
        }

        const opacity =
            particle.opacity *
            (
                0.5 +
                Math.sin(
                    time * 0.002 + particle.phase
                ) * 0.5
            );

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255, 220, 240, ${opacity})`;

        ctx.fill();
    });
}

/* =====================================================
   DRAW CRYSTAL PHOTO
===================================================== */

function drawCrystalParticles(time) {

    const elapsed = time - crystalStartTime;

    const progress = Math.min(
        elapsed / 4500,
        1
    );

    const ease = 1 - Math.pow(1 - progress, 3);

    crystalParticles.forEach(particle => {

        particle.x +=
            (particle.targetX - particle.x) *
            particle.speed * ease;

        particle.y +=
            (particle.targetY - particle.y) *
            particle.speed * ease;

        const sparkle =
            0.65 +
            Math.sin(
                time * 0.004 + particle.x
            ) * 0.35;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(
                ${particle.red},
                ${particle.green},
                ${particle.blue},
                ${(particle.alpha / 255) * sparkle}
            )`;

        ctx.fill();
    });

    if (elapsed > 5800 && !loveMessageShown) {
        revealCrystalLove();
    }
}

/* =====================================================
   CRYSTAL OUTLINE AND FACETS
===================================================== */

function drawCrystalOutline(time) {

    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2;

    const width = Math.min(
        canvasWidth * 0.52,
        260
    );

    const height = Math.min(
        canvasHeight * 0.75,
        370
    );

    const pulse =
        1 + Math.sin(time * 0.002) * 0.025;

    const halfWidth = width * pulse / 2;
    const halfHeight = height * pulse / 2;

    ctx.save();

    ctx.translate(centerX, centerY);

    ctx.beginPath();

    ctx.moveTo(0, -halfHeight);
    ctx.lineTo(halfWidth, -halfHeight * 0.55);
    ctx.lineTo(halfWidth * 0.75, halfHeight * 0.75);
    ctx.lineTo(0, halfHeight);
    ctx.lineTo(-halfWidth * 0.75, halfHeight * 0.75);
    ctx.lineTo(-halfWidth, -halfHeight * 0.55);

    ctx.closePath();

    ctx.strokeStyle = "rgba(255, 215, 245, 0.65)";
    ctx.lineWidth = 2;

    ctx.shadowBlur = 20;
    ctx.shadowColor = "#ffb4dc";

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(0, -halfHeight);
    ctx.lineTo(0, halfHeight);

    ctx.moveTo(-halfWidth, -halfHeight * 0.55);
    ctx.lineTo(halfWidth, -halfHeight * 0.55);

    ctx.moveTo(-halfWidth * 0.75, halfHeight * 0.75);
    ctx.lineTo(halfWidth * 0.75, halfHeight * 0.75);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 1;

    ctx.stroke();

    ctx.restore();
}

/* =====================================================
   PHOTO SPARKLES
===================================================== */

function drawPhotoSparkles(time) {

    const count = 25;

    for (let i = 0; i < count; i++) {

        const angle =
            (i / count) * Math.PI * 2 +
            time * 0.0003;

        const radius =
            150 +
            Math.sin(time * 0.002 + i) * 25;

        const x =
            canvasWidth / 2 +
            Math.cos(angle) * radius;

        const y =
            canvasHeight / 2 +
            Math.sin(angle) * radius;

        const opacity =
            0.4 +
            Math.sin(time * 0.004 + i) * 0.4;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            1.5,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255, 225, 250, ${opacity})`;

        ctx.fill();
    }
}

/* =====================================================
   CRYSTAL ANIMATION LOOP
===================================================== */

function animateCrystal(time) {

    if (!crystalAnimationStarted || !ctx) return;

    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    drawBackgroundParticles(time);

    drawCrystalOutline(time);

    if (photoLoaded) {

        drawCrystalParticles(time);

        drawPhotoSparkles(time);
    }

    crystalAnimationFrame =
        requestAnimationFrame(animateCrystal);
}

/* =====================================================
   FINAL LOVE MESSAGE
===================================================== */

function revealCrystalLove() {

    if (loveMessageShown) return;

    loveMessageShown = true;

    const loveReveal = getElement("loveReveal");

    if (loveReveal) {
        loveReveal.classList.add("show");
    }

    createFloatingLove(35);
}

/* =====================================================
   FLOATING LOVE HEARTS
===================================================== */

function createFloatingLove(amount) {

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        heart.className = "floating-love";

        heart.textContent = [
            "❤️",
            "💕",
            "💗",
            "💖",
            "✨"
        ][Math.floor(Math.random() * 5)];

        heart.style.left =
            `${Math.random() * 100}%`;

        heart.style.animationDuration =
            `${4 + Math.random() * 5}s`;

        heart.style.animationDelay =
            `${Math.random() * 3}s`;

        heart.style.fontSize =
            `${14 + Math.random() * 22}px`;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);
    }
}

/* =====================================================
   SMALL HEARTS
===================================================== */

function createSmallHearts(amount) {

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        heart.className = "small-heart";

        heart.textContent = "❤️";

        heart.style.left =
            `${Math.random() * 100}%`;

        heart.style.animationDelay =
            `${Math.random() * 2}s`;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}

/* =====================================================
   CHRISTMAS SNOW
===================================================== */

function createSnow() {

    const snowLayer = getElement("snowLayer");

    if (!snowLayer) return;

    if (snowLayer.dataset.created === "true") return;

    snowLayer.dataset.created = "true";

    for (let i = 0; i < 45; i++) {

        const snowflake = document.createElement("div");

        snowflake.className = "snowflake";

        snowflake.textContent = "❄";

        snowflake.style.left =
            `${Math.random() * 100}%`;

        snowflake.style.animationDuration =
            `${5 + Math.random() * 10}s`;

        snowflake.style.animationDelay =
            `${Math.random() * 10}s`;

        snowflake.style.opacity =
            Math.random() * 0.7 + 0.2;

        snowflake.style.fontSize =
            `${8 + Math.random() * 14}px`;

        snowLayer.appendChild(snowflake);
    }
}

/* =====================================================
   KEYBOARD CONTROLS
===================================================== */

document.addEventListener("keydown", event => {

    const viewer = getElement("viewer");

    if (!viewer || !viewer.classList.contains("open")) {
        return;
    }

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

/* =====================================================
   INITIALIZE WEBSITE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    createSnow();

    console.log(
        "❤️ Madam Jii Christmas Surprise Website Loaded!"
    );
});
