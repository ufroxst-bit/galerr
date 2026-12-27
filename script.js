const welcomeTexts = [
  { main: "Kenangan di 2026", sub: "Tempat menyimpan semua cerita kita sepanjang tahun ini." },
  { main: "Cerita Kita", sub: "Selalu nyaman apa adanya di setiap momen." },
  { main: "Untuk Aku dan Kamu", sub: "Terima kasih sudah jadi rumah ternyaman di 2026." }
];

let textIndex = 0;
const mainTextElement = document.getElementById("typingText");
const subTextElement = document.getElementById("subText");
const audio = document.getElementById("myAudio");
const playIcon = document.getElementById("mainPlayIcon");
const songTitle = document.getElementById("currentSongTitle");
const playerContainer = document.querySelector(".music-floater");
const petalsLayer = document.getElementById("petalsLayer");

// Audio tracks from myAudio/
const songs = {
  kota: {
    url: "myAudio/lagu-kotainitaksamatanpamu.mp3",
    title: "Kota Ini Tak Sama Tanpamu"
  },
  perfect: {
    url: "myAudio/lagu-perfect.mp3",
    title: "Perfect - Ed Sheeran"
  },
  thousand: {
    url: "myAudio/lagu-thousand.mp3",
    title: "A Thousand Years"
  },
  allofme: {
    url: "myAudio/lagu-allofme.mp3",
    title: "All of Me - John Legend"
  }
};
const songKeys = Object.keys(songs);
let currentPlayingKey = "kota";

// Verified browser-compatible media scanned from WWWW/
// (IMG_1088.HEIC and .MOV files are intentionally excluded for cross-browser compatibility)
const mediaFiles = [
  { src: "WWWW/stitched-final.jpg", type: "image", caption: "Potongan Cerita", tag: "Favorit" },
  { src: "WWWW/01a1dac3-747c-7183-9f6c-3380938ff486.jpg", type: "image", caption: "Momen Manis", tag: "Foto" },
  { src: "WWWW/01a1dac4-f875-7101-ae9a-0483015273f1-pose1.jpg", type: "image", caption: "Pose Terbaik", tag: "Foto" },
  { src: "WWWW/01a1dac4-f875-7101-ae9a-0483015273f1-pose2.jpg", type: "image", caption: "Tawa Kecil", tag: "Foto" },
  { src: "WWWW/20260925_220435987.jpg", type: "image", caption: "Malam Hangat", tag: "Sep 2026" },
  { src: "WWWW/20260925_220457966.jpg", type: "image", caption: "Di Bawah Lampu", tag: "Sep 2026" },
  { src: "WWWW/20260925_220608212.jpg", type: "image", caption: "Senyum Favorit", tag: "Sep 2026" },
  { src: "WWWW/20260925_220614003.jpg", type: "image", caption: "Satu Frame", tag: "Sep 2026" },
  { src: "WWWW/20260925_220614003.mp4", type: "video", caption: "Klip Malam Itu", tag: "Video" },
  { src: "WWWW/IMG-20261115-WA0002.jpg", type: "image", caption: "Waktu yang Singkat", tag: "Nov 2026" },
  { src: "WWWW/IMG_1095.JPG", type: "image", caption: "Kenangan #1", tag: "Galeri" },
  { src: "WWWW/IMG_1096.JPG", type: "image", caption: "Kenangan #2", tag: "Galeri" },
  { src: "WWWW/IMG_1098.JPG", type: "image", caption: "Kenangan #3", tag: "Galeri" },
  { src: "WWWW/IMG_1101.JPG", type: "image", caption: "Kenangan #4", tag: "Galeri" },
  { src: "WWWW/IMG_1112.JPG", type: "image", caption: "Kenangan #5", tag: "Galeri" },
  { src: "WWWW/IMG_1134.JPG", type: "image", caption: "Kenangan #6", tag: "Galeri" },
  { src: "WWWW/IMG_1139.JPG", type: "image", caption: "Kenangan #7", tag: "Galeri" },
  { src: "WWWW/IMG_1140.JPG", type: "image", caption: "Kenangan #8", tag: "Galeri" },
  { src: "WWWW/IMG_1170.JPG", type: "image", caption: "Kenangan #9", tag: "Galeri" },
  { src: "WWWW/IMG_1171.JPG", type: "image", caption: "Kenangan #10", tag: "Galeri" },
  { src: "WWWW/IMG_1172.JPG", type: "image", caption: "Kenangan #11", tag: "Galeri" },
  { src: "WWWW/IMG_1173.JPG", type: "image", caption: "Kenangan #12", tag: "Galeri" },
  { src: "WWWW/IMG_1194.JPG", type: "image", caption: "Kenangan #13", tag: "Galeri" },
  { src: "WWWW/IMG_1197.JPG", type: "image", caption: "Kenangan #14", tag: "Galeri" },
  { src: "WWWW/IMG_1198.JPG", type: "image", caption: "Kenangan #15", tag: "Galeri" },
  { src: "WWWW/IMG_1199.JPG", type: "image", caption: "Kenangan #16", tag: "Galeri" },
  { src: "WWWW/IMG_1201.JPG", type: "image", caption: "Kenangan #17", tag: "Galeri" },
  { src: "WWWW/IMG_1210.JPG", type: "image", caption: "Kenangan #18", tag: "Galeri" },
  { src: "WWWW/IMG_1214.MP4", type: "video", caption: "Momen Bergerak #1", tag: "Video" },
  { src: "WWWW/IMG_1224.MP4", type: "video", caption: "Momen Bergerak #2", tag: "Video" },
  { src: "WWWW/raw-capture-01.jpg", type: "image", caption: "Capture Spontan #1", tag: "Photobox" },
  { src: "WWWW/raw-capture-02.jpg", type: "image", caption: "Capture Spontan #2", tag: "Photobox" },
  { src: "WWWW/raw-capture-gif-1796471842178-03678377.gif", type: "image", caption: "GIF Lucu Kita", tag: "GIF" },
  { src: "WWWW/stitched-video.mp4", type: "video", caption: "Video Photobox", tag: "Video" },
  { src: "WWWW/VID-20261220-WA0000.mp4", type: "video", caption: "Cerita 20 Des #1", tag: "Video" },
  { src: "WWWW/VID-20261220-WA0001.mp4", type: "video", caption: "Cerita 20 Des #2", tag: "Video" },
  { src: "WWWW/VID-20261220-WA0003_exported_16266.jpg", type: "image", caption: "Cuplikan Favorit", tag: "Des 2026" }
];

const tiltPattern = [-2.4, 1.8, -1.2, 2.2, -1.8, 1.4, -0.8, 2.5];
const ratioPattern = ["4 / 5", "1 / 1", "3 / 4", "4 / 3", "5 / 6", "1 / 1"];

let activeFilter = "all";
let filteredMedia = [...mediaFiles];
let currentLightboxIndex = 0;

// ==================== FALLING PETALS ====================
function initPetals() {
  if (!petalsLayer) return;
  const petalColors = [
    "linear-gradient(135deg, #ffe4ef, #f7a8c4)",
    "linear-gradient(135deg, #fbd5e5, #e88fb4)",
    "linear-gradient(135deg, #f3e8ff, #c4b5fd)",
    "linear-gradient(135deg, #fff1f5, #f472b6)"
  ];

  const count = window.innerWidth < 600 ? 24 : 36;
  for (let i = 0; i < count; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";

    const size = Math.random() * 11 + 9;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 0.72}px`;
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.background =
      petalColors[Math.floor(Math.random() * petalColors.length)];
    petal.style.animationDuration = `${Math.random() * 8 + 9}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;
    petal.style.setProperty("--petal-sway", `${(Math.random() - 0.5) * 160}px`);
    petal.style.setProperty("--petal-opacity", (Math.random() * 0.35 + 0.45).toFixed(2));

    petalsLayer.appendChild(petal);
  }
}

// ==================== SCATTERED OPENING FLOWERS ====================
function createFlowerSVG(petalColor, innerColor) {
  return `
    <svg viewBox="0 0 60 60" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(30,30)">
        <ellipse cx="0" cy="-14" rx="7.5" ry="13" fill="${petalColor}" transform="rotate(0)" />
        <ellipse cx="0" cy="-14" rx="7.5" ry="13" fill="${petalColor}" transform="rotate(72)" />
        <ellipse cx="0" cy="-14" rx="7.5" ry="13" fill="${petalColor}" transform="rotate(144)" />
        <ellipse cx="0" cy="-14" rx="7.5" ry="13" fill="${petalColor}" transform="rotate(216)" />
        <ellipse cx="0" cy="-14" rx="7.5" ry="13" fill="${petalColor}" transform="rotate(288)" />
        <circle cx="0" cy="0" r="6" fill="${innerColor}" />
      </g>
    </svg>`;
}

function initOpeningFlowers() {
  const layer = document.getElementById("openingFlowers");
  if (!layer) return;

  const palettes = [
    ["#f7a8c4", "#fef3c7"],
    ["#f472b6", "#fde68a"],
    ["#c4b5fd", "#fef3c7"],
    ["#fbcfe8", "#fcd34d"],
    ["#e9d5ff", "#fde68a"]
  ];

  // Scattered positions around edges and space (leaving center readable)
  const spots = [
    [6, 10], [16, 22], [8, 42], [14, 66], [7, 84],
    [24, 8], [26, 78], [34, 90], [74, 10], [84, 24],
    [92, 12], [90, 44], [85, 68], [93, 86], [76, 82],
    [66, 92], [48, 6], [62, 14], [36, 16], [20, 52],
    [80, 50], [42, 88], [56, 86], [12, 30]
  ];

  const isMobile = window.innerWidth < 600;
  const activeSpots = isMobile ? spots.filter((_, i) => i % 3 !== 2) : spots;

  activeSpots.forEach(([x, y], idx) => {
    const flower = document.createElement("div");
    flower.className = "scattered-flower";
    const [petalColor, innerColor] = palettes[idx % palettes.length];
    flower.innerHTML = createFlowerSVG(petalColor, innerColor);

    const size = (isMobile ? 22 : 28) + (idx % 5) * (isMobile ? 5 : 8);
    flower.style.width = `${size}px`;
    flower.style.height = `${size}px`;
    flower.style.left = `${x}%`;
    flower.style.top = `${y}%`;
    flower.style.setProperty("--f-rot", `${(idx * 37) % 360}deg`);
    flower.style.setProperty("--f-delay", `${(idx * 0.14).toFixed(2)}s`);
    flower.style.setProperty("--f-bloom-dur", `${(1 + (idx % 3) * 0.25).toFixed(2)}s`);
    flower.style.setProperty("--f-float-dur", `${(4.5 + (idx % 4) * 1.1).toFixed(2)}s`);
    flower.style.setProperty("--f-drift-x", `${(idx % 2 === 0 ? 1 : -1) * (10 + (idx % 3) * 8)}px`);
    flower.style.setProperty("--f-drift-y", `${-12 - (idx % 4) * 6}px`);
    flower.style.setProperty("--f-opacity", (0.55 + (idx % 4) * 0.1).toFixed(2));

    layer.appendChild(flower);
  });
}

function triggerFlowerBurst() {
  const colors = ["#f7a8c4", "#f472b6", "#c4b5fd", "#fbcfe8", "#e9d5ff"];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.56;
  const count = window.innerWidth < 600 ? 18 : 28;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "burst-petal";
    const size = Math.random() * 16 + 16;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.left = `${cx - size / 2}px`;
    el.style.top = `${cy - size / 2}px`;
    el.innerHTML = createFlowerSVG(colors[i % colors.length], "#fef3c7");

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
    const dist = 120 + Math.random() * (Math.min(window.innerWidth, 700) * 0.55);
    el.style.setProperty("--b-x", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--b-y", `${Math.sin(angle) * dist}px`);
    el.style.setProperty("--b-rot", `${(Math.random() - 0.5) * 420}deg`);
    el.style.setProperty("--b-dur", `${(0.9 + Math.random() * 0.6).toFixed(2)}s`);

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1700);
  }
}

// ==================== WELCOME SCREEN ====================
function changeText() {
  if (!mainTextElement || !subTextElement) return;
  mainTextElement.style.opacity = 0;
  subTextElement.style.opacity = 0;

  setTimeout(() => {
    textIndex = (textIndex + 1) % welcomeTexts.length;
    mainTextElement.innerText = welcomeTexts[textIndex].main;
    subTextElement.innerText = welcomeTexts[textIndex].sub;
    mainTextElement.style.opacity = 1;
    subTextElement.style.opacity = 1;
  }, 500);
}

const textInterval = setInterval(changeText, 3400);

function enterWebsite() {
  clearInterval(textInterval);
  triggerFlowerBurst();

  const welcome = document.getElementById("welcomeScreen");
  const main = document.getElementById("mainContent");

  welcome.classList.add("leaving");
  petalsLayer.classList.add("subtle");

  setTimeout(() => {
    welcome.style.display = "none";
    main.classList.add("show-content");
    playerContainer.classList.add("show-player");
    updatePlayerUI(false, songs[currentPlayingKey].title);

    // Start background music (may require user gesture on some browsers)
    audio.src = songs[currentPlayingKey].url;
    audio.volume = 0.6;
    audio
      .play()
      .then(() => {
        updatePlayerUI(true, songs[currentPlayingKey].title);
        resetAllListIcons();
        updateListIcon(currentPlayingKey, true);
        const activeTrack = document.getElementById(`track-${currentPlayingKey}`);
        if (activeTrack) activeTrack.classList.add("playing");
      })
      .catch(() => {
        updatePlayerUI(false, songs[currentPlayingKey].title);
      });

    observeReveals();
    updateTimer();
  }, 850);
}

// ==================== LOVE TIMER ====================
// Menghitung perjalanan kenangan sejak awal 2026 (bisa diubah ke tanggal spesial kalian)
const startDate = new Date("2026-01-01T00:00:00").getTime();

function updateTimer() {
  const now = new Date().getTime();
  const distance = Math.max(0, now - startDate);

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  const pad = n => (n < 10 ? "0" + n : String(n));
  const secEl = document.getElementById("seconds");
  const newSec = pad(seconds);
  document.getElementById("days").innerText = pad(days);
  document.getElementById("hours").innerText = pad(hours);
  document.getElementById("minutes").innerText = pad(minutes);
  if (secEl && secEl.innerText !== newSec) {
    secEl.innerText = newSec;
    secEl.classList.remove("digit-tick");
    void secEl.offsetWidth;
    secEl.classList.add("digit-tick");
  }
}
updateTimer();
setInterval(updateTimer, 1000);

// ==================== SCROLL REVEAL ====================
let revealObserver = null;

function observeReveals() {
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }
    reveals.forEach(el => {
      if (!el.classList.contains("active")) {
        revealObserver.observe(el);
      }
    });
  } else {
    reveals.forEach(el => el.classList.add("active"));
  }
}

// ==================== COLLAGE GALLERY ====================
function updateFilterCounts() {
  const imageCount = mediaFiles.filter(m => m.type === "image").length;
  const videoCount = mediaFiles.filter(m => m.type === "video").length;
  document.getElementById("countAll").innerText = mediaFiles.length;
  document.getElementById("countImage").innerText = imageCount;
  document.getElementById("countVideo").innerText = videoCount;
}

function renderCollage(filter = "all") {
  activeFilter = filter;
  filteredMedia =
    filter === "all"
      ? [...mediaFiles]
      : mediaFiles.filter(item => item.type === filter);

  const grid = document.getElementById("collageGrid");
  grid.innerHTML = "";

  filteredMedia.forEach((item, idx) => {
    const card = document.createElement("figure");
    card.className = "collage-card";
    if (idx % 3 === 0) card.classList.add("has-tape");

    const tilt = tiltPattern[idx % tiltPattern.length];
    const ratio = ratioPattern[idx % ratioPattern.length];
    const tapeRot = (idx % 2 === 0 ? -1 : 1) * ((idx % 4) + 2);

    card.style.setProperty("--tilt", `${tilt}deg`);
    card.style.setProperty("--ratio", ratio);
    card.style.setProperty("--tape-rot", `${tapeRot}deg`);
    card.style.setProperty("--card-delay", `${Math.min(idx * 0.04, 0.72).toFixed(2)}s`);

    const mediaWrap = document.createElement("div");
    mediaWrap.className = "collage-media-wrap";

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      mediaWrap.appendChild(video);

      const badge = document.createElement("span");
      badge.className = "video-badge";
      badge.innerHTML = '<i class="fas fa-play"></i>';
      mediaWrap.appendChild(badge);

      // Gentle hover preview for desktop
      card.addEventListener("mouseenter", () => {
        video.play().catch(() => {});
      });
      card.addEventListener("mouseleave", () => {
        video.pause();
      });
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption;
      img.loading = "lazy";
      img.decoding = "async";
      mediaWrap.appendChild(img);
    }

    const caption = document.createElement("figcaption");
    caption.className = "collage-caption";
    caption.innerHTML = `<span>${item.caption}</span><span class="caption-tag">${item.tag}</span>`;

    card.appendChild(mediaWrap);
    card.appendChild(caption);
    card.addEventListener("click", () => openLightbox(idx));
    grid.appendChild(card);
  });
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderCollage(btn.dataset.filter);
    });
  });
}

// ==================== LIGHTBOX ====================
const lightbox = document.getElementById("lightbox");
const lightboxMedia = document.getElementById("lightboxMedia");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");

function renderLightboxItem() {
  const item = filteredMedia[currentLightboxIndex];
  if (!item) return;

  lightboxMedia.innerHTML = "";
  if (item.type === "video") {
    const video = document.createElement("video");
    video.src = item.src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    lightboxMedia.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption;
    lightboxMedia.appendChild(img);
  }

  lightboxCaption.textContent = item.caption;
  lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${filteredMedia.length}`;
}

function openLightbox(index) {
  currentLightboxIndex = index;
  renderLightboxItem();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  lightboxMedia.innerHTML = "";
}

function navigateLightbox(step) {
  if (!filteredMedia.length) return;
  currentLightboxIndex =
    (currentLightboxIndex + step + filteredMedia.length) % filteredMedia.length;
  renderLightboxItem();
}

lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") navigateLightbox(-1);
  if (e.key === "ArrowRight") navigateLightbox(1);
});

// ==================== MUSIC PLAYER ====================
function playSong(key) {
  const song = songs[key];
  if (!song) return;

  if (currentPlayingKey === key) {
    if (audio.paused) {
      audio.play().catch(() => {});
      playerContainer.classList.add("show-player");
      updatePlayerUI(true, song.title);
      resetAllListIcons();
      updateListIcon(key, true);
      document.getElementById(`track-${key}`)?.classList.add("playing");
    } else {
      audio.pause();
      updatePlayerUI(false, song.title);
      updateListIcon(key, false);
    }
  } else {
    currentPlayingKey = key;
    audio.src = song.url;
    audio.volume = 0.85;
    audio.play().catch(() => {});

    playerContainer.classList.add("show-player");
    updatePlayerUI(true, song.title);

    resetAllListIcons();
    updateListIcon(key, true);
    document.getElementById(`track-${key}`)?.classList.add("playing");
  }
}

function toggleMusic() {
  if (!currentPlayingKey) {
    playSong(songKeys[0]);
    return;
  }

  if (audio.paused) {
    if (!audio.src || audio.src === window.location.href) {
      audio.src = songs[currentPlayingKey].url;
    }
    audio
      .play()
      .then(() => {
        updatePlayerUI(true, songs[currentPlayingKey].title);
        resetAllListIcons();
        updateListIcon(currentPlayingKey, true);
        document
          .getElementById(`track-${currentPlayingKey}`)
          ?.classList.add("playing");
      })
      .catch(() => {});
  } else {
    audio.pause();
    updatePlayerUI(false);
    updateListIcon(currentPlayingKey, false);
  }
}

function nextSong() {
  const idx = songKeys.indexOf(currentPlayingKey);
  const nextKey = songKeys[(idx + 1) % songKeys.length];
  playSong(nextKey);
}

function prevSong() {
  const idx = songKeys.indexOf(currentPlayingKey);
  const prevKey = songKeys[(idx - 1 + songKeys.length) % songKeys.length];
  playSong(prevKey);
}

function updateListIcon(key, isPlaying) {
  const trackItem = document.getElementById(`track-${key}`);
  if (!trackItem) return;
  const icon = trackItem.querySelector(".track-icon i");
  if (!icon) return;
  icon.classList.toggle("fa-play", !isPlaying);
  icon.classList.toggle("fa-pause", isPlaying);
}

function resetAllListIcons() {
  document.querySelectorAll(".track-item").forEach(item => {
    item.classList.remove("playing");
    const icon = item.querySelector(".track-icon i");
    if (icon) {
      icon.classList.remove("fa-pause");
      icon.classList.add("fa-play");
    }
  });
}

function updatePlayerUI(isPlaying, title = null) {
  if (title) songTitle.innerText = title;
  playIcon.classList.toggle("fa-play", !isPlaying);
  playIcon.classList.toggle("fa-pause", isPlaying);
  playerContainer.classList.toggle("music-playing", isPlaying);
}

// ==================== HEART & FLOWER SHOWER ====================
function createHeartShower() {
  const container = document.body;
  const colors = ["#f7a8c4", "#f472b6", "#c4b5fd", "#a78bfa", "#fbcfe8"];
  const icons = ["fa-heart", "fa-spa", "fa-heart"];

  for (let i = 0; i < 32; i++) {
    const el = document.createElement("div");
    el.classList.add("floating-flower");

    const iconClass = icons[Math.floor(Math.random() * icons.length)];
    el.innerHTML = `<i class="fas ${iconClass}"></i>`;

    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.fontSize = `${Math.random() * 18 + 15}px`;
    el.style.animationDuration = `${Math.random() * 3 + 3.2}s`;
    el.style.animationDelay = `${Math.random() * 0.8}s`;

    container.appendChild(el);
    setTimeout(() => el.remove(), 7000);
  }

  if (navigator.vibrate) {
    navigator.vibrate(80);
  }
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ==================== MOTION GRAPHICS INTERACTIONS ====================
function initMotionGraphics() {
  // 1. Scroll progress bar
  const progressBar = document.getElementById("scrollProgress");
  if (progressBar) {
    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
        progressBar.style.width = `${pct.toFixed(1)}%`;
      },
      { passive: true }
    );
  }

  // 2. Subtle desktop parallax for background aura & cursor sparkle trail
  if (window.matchMedia("(pointer: fine)").matches) {
    const aura1 = document.querySelector(".aura-1");
    const aura2 = document.querySelector(".aura-2");
    let lastSpark = 0;

    document.addEventListener(
      "mousemove",
      e => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        if (aura1) {
          aura1.style.transform = `translate(${nx * -34}px, ${ny * -28}px)`;
        }
        if (aura2) {
          aura2.style.transform = `translate(${nx * 36}px, ${ny * 30}px)`;
        }

        const now = performance.now();
        if (now - lastSpark > 75) {
          lastSpark = now;
          const spark = document.createElement("span");
          spark.className = "mg-spark";
          spark.style.left = `${e.clientX}px`;
          spark.style.top = `${e.clientY}px`;
          document.body.appendChild(spark);
          setTimeout(() => spark.remove(), 700);
        }
      },
      { passive: true }
    );
  }
  // 3. Automatic Zoom-and-Return Spotlight on visible collage photos
  let hoveredCard = false;
  const grid = document.getElementById("collageGrid");
  if (grid) {
    grid.addEventListener("mouseenter", () => { hoveredCard = true; });
    grid.addEventListener("mouseleave", () => { hoveredCard = false; });
  }

  let lastSpotIdx = -1;
  setInterval(() => {
    if (hoveredCard || lightbox.classList.contains("open")) return;
    const cards = Array.from(document.querySelectorAll(".collage-card"));
    if (!cards.length) return;

    // Only pick cards currently visible in viewport
    const visible = cards.filter(c => {
      const r = c.getBoundingClientRect();
      return r.bottom > 80 && r.top < window.innerHeight - 80;
    });
    if (!visible.length) return;

    let pickIdx = Math.floor(Math.random() * visible.length);
    if (visible.length > 1 && pickIdx === lastSpotIdx) {
      pickIdx = (pickIdx + 1) % visible.length;
    }
    lastSpotIdx = pickIdx;

    const target = visible[pickIdx];
    target.classList.remove("mg-zoom-return");
    void target.offsetWidth;
    target.classList.add("mg-zoom-return");
    setTimeout(() => target.classList.remove("mg-zoom-return"), 2500);
  }, 2800);
}

// ==================== INIT ====================
document.addEventListener("DOMContentLoaded", () => {
  initPetals();
  initOpeningFlowers();
  initMotionGraphics();
  updateFilterCounts();
  renderCollage("all");
  setupFilters();
  observeReveals();
});
