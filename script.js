/* =====================================================
   MADAM JII ❤️ - CHRISTMAS SURPRISE WEBSITE
   COMPLETE SCRIPT.JS
===================================================== */

"use strict";

/* =====================================================
   CONFIGURATION
===================================================== */

const PHOTO_COUNT = 61;
const VIDEO_COUNT = 11;

const MADAM_PHOTO = "./images/madam.jpg";

const photoPaths = [
"./images/memories/memory-01.jpg",
"./images/memories/memory-02.jpg",
"./images/memories/memory-03.jpg",
"./images/memories/memory-04.jpg",
"./images/memories/memory-05.jpg",
"./images/memories/memory-06.jpg",
"./images/memories/memory-07.jpg",
"./images/memories/memory-08.jpg",
"./images/memories/memory-09.jpg",
"./images/memories/memory-10.jpg",
"./images/memories/memory-11.jpg",
"./images/memories/memory-12.jpg",
"./images/memories/memory-13.jpg",
"./images/memories/memory-14.jpg",
"./images/memories/memory-15.jpg",
"./images/memories/memory-16.jpg",
"./images/memories/memory-17.jpg",
"./images/memories/memory-18.jpg",
"./images/memories/memory-19.jpg",
"./images/memories/memory-20.jpg",
"./images/memories/memory-21.jpg",
"./images/memories/memory-22.jpg",
"./images/memories/memory-23.jpg",
"./images/memories/memory-24.jpg",
"./images/memories/memory-25.jpg",
"./images/memories/memory-26.jpg",
"./images/memories/memory-27.jpg",
"./images/memories/memory-28.jpg",
"./images/memories/memory-29.jpg",
"./images/memories/memory-30.jpg",
"./images/memories/memory-31.jpg",
"./images/memories/memory-32.jpg",
"./images/memories/memory-33.jpg",
"./images/memories/memory-34.jpg",
"./images/memories/memory-35.jpg",
"./images/memories/memory-36.jpg",
"./images/memories/memory-37.jpg",
"./images/memories/memory-38.jpg",
"./images/memories/memory-39.jpg",
"./images/memories/memory-40.jpg",
"./images/memories/memory-41.jpg",
"./images/memories/memory-42.jpg",
"./images/memories/memory-43.jpg",
"./images/memories/memory-44.jpg",
"./images/memories/memory-45.jpg",
"./images/memories/memory-46.jpg",
"./images/memories/memory-47.jpg",
"./images/memories/memory-48.jpg",
"./images/memories/memory-49.jpg",
"./images/memories/memory-50.jpg",
"./images/memories/memory-51.jpg",
"./images/memories/memory-52.jpg",
"./images/memories/memory-53.jpg",
"./images/memories/memory-54.jpg",
"./images/memories/memory-55.jpg",
"./images/memories/memory-56.jpg",
"./images/memories/memory-57.jpg",
"./images/memories/memory-58.jpg",
"./images/memories/memory-59.jpg",
"./images/memories/memory-60.jpg",
"./images/memories/memory-61.jpg"
];

const videoPaths = [
"./videos/video-01.mp4",
"./videos/video-02.mp4",
"./videos/video-03.mp4",
"./videos/video-04.mp4",
"./videos/video-05.mp4",
"./videos/video-06.mp4",
"./videos/video-07.mp4",
"./videos/video-08.mp4",
"./videos/video-09.mp4",
"./videos/video-10.mp4",
"./videos/video-11.mp4"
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

    if (giftOpening) return;

    giftOpening = true;

    const giftBox = getElement("giftBox");

    if (!giftBox) {
        console.error("Gift box element not found.");
        giftOpening = false;
        return;
    }

    giftBox.classList.add("opened");

    const giftEmoji = giftBox.querySelector(".gift-emoji");

    if (giftEmoji) {
        giftEmoji.textContent = "🎉";
    }

    createSmallHearts(16);

    window.setTimeout(() => {
        showElement(getElement("giftMessage"));
        showElement(getElement("giftNext"));
        giftOpening = false;
    }, 650);
}

/* =====================================================
   CHOOSE GIFTS
===================================================== */

const GIFT_MESSAGE = "Please make sure to select exactly two gifts first.";

function selectGift(button) {

    if (!button) return;

    const gift = button.dataset.gift;

    if (!gift) {
        console.error("Gift button is missing its data-gift value.");
        return;
    }

    const existingIndex = selectedGifts.indexOf(gift);

    if (existingIndex >= 0) {
        selectedGifts.splice(existingIndex, 1);
        button.classList.remove("selected");
    } else if (selectedGifts.length < selectedGiftLimit) {
        selectedGifts.push(gift);
        button.classList.add("selected");
    }

    updateGiftSelection();
}

function updateGiftSelection() {

    const selectionCount = getElement("selectionCount");
    const confirmButton = getElement("confirmGifts");
    const giftFeedback = getElement("giftFeedback");

    if (selectionCount) {
        selectionCount.textContent = `${selectedGifts.length} / ${selectedGiftLimit} gifts selected`;
    }

    if (confirmButton) {
        confirmButton.disabled = selectedGifts.length !== selectedGiftLimit;
    }

    if (giftFeedback) {
        if (selectedGifts.length === selectedGiftLimit) {
            hideElement(giftFeedback);
        } else {
            giftFeedback.textContent = GIFT_MESSAGE;
        }
    }
}

function confirmGifts() {

    if (selectedGifts.length !== selectedGiftLimit) {
        const giftFeedback = getElement("giftFeedback");

        if (giftFeedback) {
            giftFeedback.textContent = GIFT_MESSAGE;
            showElement(giftFeedback);
        }

        return;
    }

    const giftResult = getElement("giftResult");

    if (!giftResult) {
        console.error("Gift result element not found.");
        return;
    }

    const selections = selectedGifts.join(" and ");
    giftResult.textContent = `Your gifts are ${selections}. I can't wait to make these memories with you! ❤️`;
    showElement(giftResult);
    showElement(getElement("giftContinue"));
}

/* =====================================================
   OPEN MEMORIES
===================================================== */

function openMemories() {

    const gallery = getElement("galleryGrid");

    if (!gallery) {
        console.error("Gallery grid not found.");
        return;
    }

    if (gallery.dataset.loaded === "true") {
        goTo(9);
        return;
    }

    mediaItems = [];

    photoPaths.forEach((path, index) => {
        mediaItems.push({
            type: "photo",
            path,
            index: index + 1
        });
    });

    videoPaths.forEach((path, index) => {
        mediaItems.push({
            type: "video",
            path,
            index: index + 1
        });
    });

    mediaItems.sort((a, b) => {
        if (a.index !== b.index) return a.index - b.index;
        return a.type === "photo" ? -1 : 1;
    });

    mediaItems.forEach((item, index) => {
        const element = document.createElement("div");
        element.className = `gallery-item ${item.type}-item`;

        const media = item.type === "photo"
            ? document.createElement("img")
            : document.createElement("video");

        if (item.type === "photo") {
            media.alt = `Memory photo ${item.index}`;
            media.loading = "lazy";
        } else {
            media.muted = true;
            media.preload = "metadata";
        }

        media.src = item.path;

        const number = document.createElement("span");
        number.className = "media-number";
        number.textContent = `${item.type === "photo" ? "Photo" : "Video"} ${String(item.index).padStart(2, "0")}`;

        element.append(media, number);
        element.addEventListener("click", () => openViewer(index));
        gallery.appendChild(element);
    });

    gallery.dataset.loaded = "true";
    goTo(9);
}

/* =====================================================
   IMAGE / VIDEO VIEWER
===================================================== */

function openViewer(index) {

    if (!Number.isInteger(index) || index < 0 || index >= mediaItems.length) {
        console.error("Invalid media index:", index);
        return;
    }

    currentMediaIndex = index;
    const viewer = getElement("viewer");

    if (!viewer) {
        console.error("Media viewer not found.");
        return;
    }

    viewer.classList.add("open");
    document.body.style.overflow = "hidden";
    showCurrentMedia();
}

function showCurrentMedia() {

    const viewerContent = getElement("viewerContent");
    const viewerCounter = getElement("viewerCounter");

    if (!viewerContent) {
        console.error("Viewer content not found.");
        return;
    }

    const item = mediaItems[currentMediaIndex];

    if (!item) {
        console.error("Current media item not found.");
        return;
    }

    viewerContent.innerHTML = "";

    if (item.type === "photo") {
        const image = document.createElement("img");
        image.src = item.path;
        image.alt = `Memory photo ${item.index}`;
        viewerContent.appendChild(image);
    } else {
        const video = document.createElement("video");
        video.src = item.path;
        video.controls = true;
        video.autoplay = true;
        viewerContent.appendChild(video);
    }

    if (viewerCounter) {
        viewerCounter.textContent = `${currentMediaIndex + 1} / ${mediaItems.length}`;
    }
}

function changeMedia(direction) {

    if (!mediaItems.length) return;

    currentMediaIndex = (
        currentMediaIndex + direction + mediaItems.length
    ) % mediaItems.length;

    showCurrentMedia();
}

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
    window.visualViewport?.addEventListener("resize", resizeHandler);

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
        window.visualViewport?.removeEventListener(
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

    canvasWidth = canvas.clientWidth;
    canvasHeight = canvas.clientHeight;

    canvas.width = Math.floor(canvasWidth * dpr);
    canvas.height = Math.floor(canvasHeight * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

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

    const imageAspectRatio =
        madamImage.naturalWidth / madamImage.naturalHeight;

    let sourceX = 0;
    let sourceY = 0;
    let sourceWidth = madamImage.naturalWidth;
    let sourceHeight = madamImage.naturalHeight;

    if (imageAspectRatio > aspectRatio) {
        sourceWidth = madamImage.naturalHeight * aspectRatio;
        sourceX = (madamImage.naturalWidth - sourceWidth) / 2;
    } else {
        sourceHeight = madamImage.naturalWidth / aspectRatio;
        sourceY = (madamImage.naturalHeight - sourceHeight) / 2;
    }

    const imageWidth = Math.min(canvasWidth * 0.68, 850);
    const imageHeight = Math.min(canvasHeight * 0.62, imageWidth / aspectRatio);

    sampleCanvas.width = Math.floor(imageWidth);
    sampleCanvas.height = Math.floor(imageHeight);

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
    ).data;

    const step = Math.max(
        2,
        Math.floor(Math.max(imageWidth, imageHeight) / 170)
    );

    const scaleX = canvasWidth / imageWidth;
    const scaleY = canvasHeight / imageHeight;

    for (let y = 0; y < imageHeight; y += step) {
        for (let x = 0; x < imageWidth; x += step) {

            const index =
                (Math.floor(y) * Math.floor(imageWidth) + Math.floor(x)) * 4;

            const red = imageData[index];
            const green = imageData[index + 1];
            const blue = imageData[index + 2];
            const alpha = imageData[index + 3];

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

                size: Math.random() * 2.5 + 1,
                speed: 0.025 + Math.random() * 0.05
            });
        }
    }
}

/* =====================================================
   BACKGROUND PARTICLES
===================================================== */

function createBackgroundParticles() {

    backgroundParticles = [];

    const count = Math.min(
        150,
        Math.floor((canvasWidth * canvasHeight) / 8000)
    );

    for (let i = 0; i < count; i++) {

        backgroundParticles.push({

            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,
            size: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.35 + 0.1,
            alpha: Math.random() * 0.6 + 0.2
        });
    }
}

function drawBackgroundParticles(time) {

    if (!backgroundParticles.length) {
        createBackgroundParticles();
    }

    backgroundParticles.forEach(particle => {

        particle.y += particle.speed;

        if (particle.y > canvasHeight) {
            particle.y = 0;
            particle.x = Math.random() * canvasWidth;
        }

        const twinkle =
            particle.alpha +
            Math.sin(time * 0.003 + particle.x) * 0.2;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255, 255, 255, ${twinkle})`;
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

        heart.style.left = `${Math.random() * 100}%`;

        heart.style.animationDelay = `${Math.random() * 1.5}s`;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5500);
    }
}

/* =====================================================
   KEYBOARD SUPPORT
===================================================== */

function initKeyboardSupport() {

    document.addEventListener("keydown", event => {

        const viewer = getElement("viewer");

        if (!viewer || !viewer.classList.contains("open")) return;

        if (event.key === "Escape") {
            closeViewer();
        } else if (event.key === "ArrowRight") {
            changeMedia(1);
        } else if (event.key === "ArrowLeft") {
            changeMedia(-1);
        }
    });
}

/* =====================================================
   SNOW
===================================================== */

function createSnow() {

    const snowLayer = getElement("snowLayer");

    if (!snowLayer) return;

    const snowflakes = ["❄", "❅", "❆", "✦"];

    for (let i = 0; i < 45; i++) {

        const flake = document.createElement("span");
        flake.className = "snowflake";
        flake.textContent = snowflakes[
            Math.floor(Math.random() * snowflakes.length)
        ];

        flake.style.left = `${Math.random() * 100}%`;
        flake.style.animationDuration = `${6 + Math.random() * 9}s`;
        flake.style.animationDelay = `${Math.random() * 8}s`;
        flake.style.fontSize = `${8 + Math.random() * 14}px`;

        snowLayer.appendChild(flake);
    }
}

initKeyboardSupport();
createSnow();
