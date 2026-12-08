/* =====================================================================
   ===== YAHAN EDIT KAREIN (EASY CONFIG) =====
   1. friendName mein apne best friend ka naam likhein.
   2. photos mein `src` ki jagah apni image file (e.g. "photo1.jpg") daalein.
   3. reasons mein apni funny, sweet aur personal baatein edit karein.
   4. Agar custom MP3 song lagana ho toh customMusicUrl mein file path/URL dein.
   ===================================================================== */
const BIRTHDAY_CONFIG = {
  friendName: "[Friend ka naam]",

  birthdayMessage:
    "“Happy Birthday, {name}! 🥳 Tu meri life ka bahut special dost hai. Tere saath ki hasi, masti aur memories mere liye priceless hain. Hamesha aise hi khush reh, apne sapne poore kar, aur yaad rakh—main hamesha tere saath hoon. Aaj ka din full enjoy kar! 💖”",

  customMusicUrl: "", // Optional: e.g. "birthday-song.mp3" (khali chhodein toh cute music-box tune chalegi)

  photos: [
    {
      src: "", // Example: "memories/selfie1.jpg"
      caption: "Pagalpanti mode ON! 😜",
      placeholderTitle: "Photo Placeholder 1",
      placeholderHint: "Yahan apni favorite selfie add karein"
    },
    {
      src: "", // Example: "memories/chai-tapri.jpg"
      caption: "Chai, baatein aur endless hasi ☕",
      placeholderTitle: "Photo Placeholder 2",
      placeholderHint: "Yahan koi masti wali photo lagayein"
    },
    {
      src: "", // Example: "memories/trip.jpg"
      caption: "Best trip aur best company ✨",
      placeholderTitle: "Photo Placeholder 3",
      placeholderHint: "Yahan hangout ya trip ki photo daalein"
    },
    {
      src: "", // Example: "memories/cake.jpg"
      caption: "Celebrating YOU today! 🎂",
      placeholderTitle: "Photo Placeholder 4",
      placeholderHint: "Yahan ek cute memory add karein"
    }
  ],

  reasons: [
    {
      emoji: "😂",
      title: "Bina filter wali hasi",
      text: "Tere saath kisi bhi boring din mein bhi pet dard hone tak hasi aati hai."
    },
    {
      emoji: "📱",
      title: "2 AM therapy sessions",
      text: "Chahe raat ke 2 baje hon ya subah ke 6, tu hamesha sunne ke liye ready rehta/rehti hai."
    },
    {
      emoji: "🍕",
      title: "Permanent food partner",
      text: "Diet todne ka sabse best excuse aur last slice share karne wala/wali asli dost."
    },
    {
      emoji: "🤫",
      title: "Mere saare secrets ka vault",
      text: "Mere weirdest moments dekhne ke baad bhi aaj tak dosti nahi todi—respect!"
    },
    {
      emoji: "🌟",
      title: "Mera sabse bada cheerleader",
      text: "Jab mujhe khud par bharosa kam hota hai, tab tu sabse zyada himmat deta/deti hai."
    },
    {
      emoji: "💫",
      title: "Bas tu, tu hai!",
      text: "Koi show-off nahi, koi drama nahi—sirf pure vibes aur genuine dosti."
    }
  ]
};

/* =====================================================================
   SELF-CONTAINED BIRTHDAY APP RUNTIME
   (Used both on the main page and embedded cleanly inside downloaded HTML)
   ===================================================================== */
function runBirthdayApp(config) {
  const { birthdayMessage, photos, reasons, customMusicUrl, isExported } = config;
  const announcer = document.getElementById("status-announcer");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isPreviewMode = Boolean(isExported);
  let onPhotoUpload = null;

  function getActiveName() {
    const cleaned = (config.friendName || "").trim();
    return cleaned || "[Friend ka naam]";
  }

  function applyFriendName(rawName) {
    config.friendName = rawName;
    const displayName = getActiveName();
    document.title = `Surprise, ${displayName}! 🎂 Happy Birthday`;
    document.querySelectorAll("[data-friend-name]").forEach((el) => {
      el.textContent = displayName;
    });
    const messageEl = document.getElementById("birthday-message");
    if (messageEl) {
      messageEl.textContent = birthdayMessage.replaceAll("{name}", displayName);
    }
  }

  // 1. Render "Hamari yaadein" Photo Gallery
  const galleryGrid = document.getElementById("gallery-grid");
  const photoDialog = document.getElementById("photo-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogImg = document.getElementById("dialog-img");
  const dialogClose = document.getElementById("dialog-close");

  function createGalleryUploadControl(index, labelText) {
    const inputId = `gallery-photo-input-${index}`;
    const label = document.createElement("label");
    label.htmlFor = inputId;
    label.className = "card-mini-btn file-upload-btn";
    label.textContent = labelText;

    const input = document.createElement("input");
    input.type = "file";
    input.id = inputId;
    input.accept = "image/*";
    input.className = "file-input-overlay";
    input.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      try {
        if (file && onPhotoUpload) onPhotoUpload(index, file);
      } finally {
        input.value = "";
      }
    });

    label.appendChild(input);
    return label;
  }

  function renderGallery() {
    if (!galleryGrid) return;
    galleryGrid.replaceChildren();

    photos.forEach((item, index) => {
      const figure = document.createElement("figure");
      figure.className = "polaroid";

      const frame = document.createElement("div");
      frame.className = "polaroid-frame";

      if (item.src) {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.caption || `Yaad ${index + 1}`;
        img.loading = "lazy";
        frame.appendChild(img);
      } else {
        const canUpload = !isExported && !isPreviewMode && Boolean(onPhotoUpload);
        const placeholder = document.createElement(canUpload ? "label" : "div");
        placeholder.className = canUpload
          ? "photo-placeholder photo-placeholder--interactive"
          : "photo-placeholder";
        if (canUpload) {
          placeholder.htmlFor = `gallery-photo-input-${index}`;
        }
        placeholder.innerHTML = `
          <span class="photo-placeholder__icon" aria-hidden="true">📷</span>
          <span class="photo-placeholder__label"></span>
          <span class="photo-placeholder__hint"></span>
        `;
        placeholder.querySelector(".photo-placeholder__label").textContent = item.placeholderTitle;
        placeholder.querySelector(".photo-placeholder__hint").textContent = item.placeholderHint;
        frame.appendChild(placeholder);
      }

      const figcaption = document.createElement("figcaption");
      figcaption.className = "polaroid-caption";
      figcaption.textContent = item.caption || `Yaad ${index + 1}`;

      const actions = document.createElement("div");
      actions.className = "polaroid-actions";

      if (item.src) {
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "card-mini-btn";
        viewBtn.textContent = "🔍 Badi photo dekhein";
        viewBtn.addEventListener("click", () => {
          dialogTitle.textContent = item.caption || `Yaad ${index + 1}`;
          dialogImg.src = item.src;
          dialogImg.alt = item.caption || `Yaad ${index + 1}`;
          photoDialog.showModal();
        });
        actions.appendChild(viewBtn);

        if (!isExported && !isPreviewMode && onPhotoUpload) {
          actions.appendChild(createGalleryUploadControl(index, "🔄 Badlein"));
        }
      } else if (!isExported && !isPreviewMode && onPhotoUpload) {
        actions.appendChild(createGalleryUploadControl(index, `➕ Photo ${index + 1} add karein`));
      }

      figure.append(frame, figcaption);
      if (actions.childElementCount > 0) {
        figure.appendChild(actions);
      }
      galleryGrid.appendChild(figure);
    });
  }

  if (dialogClose && photoDialog) {
    dialogClose.addEventListener("click", () => photoDialog.close());
  }

  // 2. Render "Dosti ke reasons"
  const reasonsList = document.getElementById("reasons-list");
  if (reasonsList) {
    reasonsList.replaceChildren();
    reasons.forEach((reason) => {
      const li = document.createElement("li");
      li.className = "reason-card";

      const emojiBox = document.createElement("span");
      emojiBox.className = "reason-emoji";
      emojiBox.setAttribute("aria-hidden", "true");
      emojiBox.textContent = reason.emoji;

      const textWrap = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = reason.title;
      const body = document.createElement("p");
      body.textContent = reason.text;

      textWrap.append(title, body);
      li.append(emojiBox, textWrap);
      reasonsList.appendChild(li);
    });
  }

  // 3. Lightweight Confetti System (respects reduced motion & pause toggle)
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let rafId = null;
  let animationsPaused = false;
  const CONFETTI_COLORS = ["#ff8fc0", "#c7a4ff", "#ffd17a", "#ffa6c9", "#b7e4c7", "#ffffff"];

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  if (canvas && ctx) {
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
  }

  function animateConfetti() {
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (animationsPaused || reducedMotionQuery.matches) {
      particles = [];
      rafId = null;
      return;
    }

    particles = particles.filter((p) => p.alpha > 0.04 && p.y < window.innerHeight + 30);
    for (const p of particles) {
      p.vy += 0.14;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vr;
      if (p.y > window.innerHeight * 0.72) p.alpha -= 0.025;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(animateConfetti);
    } else {
      rafId = null;
    }
  }

  function launchConfetti(count = 75) {
    if (!ctx || reducedMotionQuery.matches || animationsPaused) return;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.28 + (Math.random() * 40 - 20),
        vx: (Math.random() - 0.5) * 7.5,
        vy: -Math.random() * 7 - 2.5,
        size: Math.random() * 6 + 4,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.16,
        alpha: 1
      });
    }
    if (!rafId) animateConfetti();
  }

  // 4. Reveal Surprise Button
  const revealBtn = document.getElementById("reveal-btn");
  const surpriseContent = document.getElementById("surprise-content");
  const messageSection = document.getElementById("message-section");
  let isRevealed = false;

  if (revealBtn && surpriseContent && messageSection) {
    revealBtn.addEventListener("click", () => {
      if (!isRevealed) {
        isRevealed = true;
        surpriseContent.hidden = false;
        revealBtn.setAttribute("aria-expanded", "true");
        revealBtn.textContent = "🎉 Surprise Khul Gaya! Aur Confetti!";
        if (announcer) {
          announcer.textContent = `Happy Birthday ${getActiveName()}! Surprise message aur memories ab neeche open ho gayi hain.`;
        }

        requestAnimationFrame(() => {
          surpriseContent.classList.add("is-revealed");
          messageSection.scrollIntoView({
            behavior: reducedMotionQuery.matches ? "auto" : "smooth",
            block: "start"
          });
          messageSection.focus({ preventScroll: true });
        });
      }
      launchConfetti(85);
    });
  }

  // 5. Pause / Resume Decorative Animations
  const motionToggle = document.getElementById("motion-toggle");
  if (motionToggle) {
    motionToggle.addEventListener("click", () => {
      animationsPaused = !animationsPaused;
      document.body.classList.toggle("animations-paused", animationsPaused);
      motionToggle.textContent = animationsPaused ? "✨ Animations Chalao" : "⏸️ Animations Roko";
      if (animationsPaused && ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        particles = [];
      }
    });
  }

  // 6. Optional Music Player (NO Autoplay — strictly user-initiated)
  const musicToggle = document.getElementById("music-toggle");
  let isMusicPlaying = false;
  let customAudio = null;
  let audioCtx = null;
  let melodyTimer = null;

  const BIRTHDAY_MELODY = [
    [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
    [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [392.00, 1], [349.23, 2],
    [261.63, 0.75], [261.63, 0.25], [523.25, 1], [440.00, 1], [349.23, 1], [329.63, 1], [293.66, 1.5],
    [466.16, 0.75], [466.16, 0.25], [440.00, 1], [349.23, 1], [392.00, 1], [349.23, 2.2]
  ];

  function playSynthStep(stepIndex = 0) {
    if (!isMusicPlaying || !audioCtx) return;
    const [freq, beats] = BIRTHDAY_MELODY[stepIndex % BIRTHDAY_MELODY.length];
    const beatMs = 420;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (beats * beatMs) / 1000);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + (beats * beatMs) / 1000 + 0.05);

    melodyTimer = window.setTimeout(() => {
      playSynthStep(stepIndex + 1);
    }, beats * beatMs);
  }

  async function toggleMusic() {
    if (customMusicUrl) {
      if (!customAudio) {
        customAudio = new Audio(customMusicUrl);
        customAudio.loop = true;
      }
      if (isMusicPlaying) {
        customAudio.pause();
        isMusicPlaying = false;
      } else {
        await customAudio.play();
        isMusicPlaying = true;
      }
    } else {
      if (isMusicPlaying) {
        isMusicPlaying = false;
        window.clearTimeout(melodyTimer);
        if (audioCtx && audioCtx.state === "running") {
          await audioCtx.suspend();
        }
      } else {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!audioCtx) audioCtx = new AudioCtx();
        if (audioCtx.state === "suspended") await audioCtx.resume();
        isMusicPlaying = true;
        playSynthStep(0);
      }
    }

    musicToggle.classList.toggle("is-playing", isMusicPlaying);
    musicToggle.textContent = isMusicPlaying ? "⏸️ Music Roko" : "🎵 Music Chalao";
    if (announcer) {
      announcer.textContent = isMusicPlaying ? "Birthday music chal raha hai." : "Birthday music ruk gaya hai.";
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", () => {
      toggleMusic().catch(() => {
        if (announcer) announcer.textContent = "Audio play karne mein samasya aayi.";
      });
    });
  }

  applyFriendName(config.friendName);
  renderGallery();

  return {
    applyFriendName,
    renderGallery,
    setPhotoUploadHandler(fn) {
      onPhotoUpload = fn;
      renderGallery();
    },
    setPreviewMode(enabled) {
      isPreviewMode = Boolean(enabled);
      renderGallery();
    },
    resetRevealForPreview() {
      if (!surpriseContent || !revealBtn) return;
      isRevealed = false;
      surpriseContent.hidden = true;
      surpriseContent.classList.remove("is-revealed");
      revealBtn.setAttribute("aria-expanded", "false");
      revealBtn.textContent = "🎁 Surprise kholo";
    }
  };
}

/* =====================================================================
   CUSTOMIZER, PERSISTENT PHOTO EMBEDDER, PREVIEW & DOWNLOAD EXPORTER
   (Only runs in builder mode, excluded from exported friend HTML)
   ===================================================================== */
function initCustomizerAndExporter(config, appApi) {
  const customizeToggle = document.getElementById("customize-toggle");
  const customizerPanel = document.getElementById("customizer-panel");
  const customizerForm = document.getElementById("customizer-form");
  const closeCustomizerBtn = document.getElementById("close-customizer-btn");
  const nameInput = document.getElementById("custom-name-input");
  const photoSlotsContainer = document.getElementById("customizer-photo-slots");
  const previewBtn = document.getElementById("preview-btn");
  const previewBanner = document.getElementById("preview-banner");
  const exitPreviewBtn = document.getElementById("exit-preview-btn");
  const downloadBtn = document.getElementById("download-btn");
  const previewDownloadBtn = document.getElementById("preview-download-btn");
  const feedbackEl = document.getElementById("customizer-feedback");
  const galleryFeedbackEl = document.getElementById("gallery-feedback");
  const galleryIntro = document.getElementById("gallery-intro");
  const announcer = document.getElementById("status-announcer");

  function setFeedback(text, isError = false) {
    if (feedbackEl) feedbackEl.textContent = text;
    if (galleryFeedbackEl) {
      galleryFeedbackEl.textContent = text;
      galleryFeedbackEl.classList.toggle("is-error", Boolean(isError));
    }
    if (announcer && text) {
      announcer.textContent = text;
    }
  }

  function fileToEmbeddedDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (!file || file.size === 0) {
        reject(new Error("EMPTY_FILE"));
        return;
      }
      if (file.type && !file.type.startsWith("image/")) {
        reject(new Error("INVALID_TYPE"));
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => reject(new Error("FILE_READ_ERROR"));
      reader.onload = () => {
        const rawDataUrl = String(reader.result || "");
        if (!rawDataUrl.startsWith("data:image/")) {
          reject(new Error("INVALID_DATA_URL"));
          return;
        }

        const img = new Image();
        img.onload = () => {
          if (!img.naturalWidth || !img.naturalHeight) {
            reject(new Error("INVALID_DIMENSIONS"));
            return;
          }
          // Keep animated GIFs as-is; optimize large camera images so downloaded HTML stays fast to share
          if (file.type === "image/gif") {
            resolve(rawDataUrl);
            return;
          }
          const maxSide = 1200;
          const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
          const targetW = Math.max(1, Math.round(img.naturalWidth * scale));
          const targetH = Math.max(1, Math.round(img.naturalHeight * scale));
          const canvas = document.createElement("canvas");
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(rawDataUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, targetW, targetH);
          const outputType = file.type === "image/png" ? "image/png" : "image/jpeg";
          const compressed = canvas.toDataURL(outputType, 0.85);
          resolve(compressed.length < rawDataUrl.length ? compressed : rawDataUrl);
        };
        img.onerror = () => reject(new Error("DECODE_FAILED"));
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handlePhotoSelected(index, file) {
    if (!file) return;
    setFeedback(`Photo ${index + 1} gallery mein add ho rahi hai...`);
    try {
      const dataUrl = await fileToEmbeddedDataUrl(file);
      config.photos[index].src = dataUrl;
      appApi.renderGallery();
      renderCustomizerPhotoSlots();
      setFeedback(`Photo ${index + 1} gallery mein add ho gayi! Badi photo dekhne ke liye "🔍 Badi photo dekhein" dabayein. 📸`);
    } catch {
      setFeedback("Galat ya kharab file chuni gayi — kripya sirf valid photo (JPG, PNG, WEBP, GIF) chunein. Purani photos safe hain.", true);
    }
  }

  function renderCustomizerPhotoSlots() {
    if (!photoSlotsContainer) return;
    photoSlotsContainer.replaceChildren();

    config.photos.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "photo-slot-card";

      const thumb = document.createElement("div");
      thumb.className = "photo-slot-thumb";
      if (item.src) {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.caption || `Uploaded photo ${index + 1}`;
        thumb.appendChild(img);
      } else {
        thumb.textContent = `📷 Photo ${index + 1} abhi khali hai`;
      }

      const fileInputId = `custom-photo-file-${index}`;
      const uploadLabelText = item.src ? "🔄 Photo badlein" : `📤 Photo ${index + 1} chunein`;
      const actionsRow = document.createElement("div");
      actionsRow.className = "photo-slot-actions";

      const uploadLabel = document.createElement("label");
      uploadLabel.htmlFor = fileInputId;
      uploadLabel.className = "card-mini-btn file-upload-btn";
      uploadLabel.textContent = uploadLabelText;

      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.id = fileInputId;
      fileInput.name = `photo-${index}`;
      fileInput.accept = "image/*";
      fileInput.className = "file-input-overlay";
      fileInput.addEventListener("change", (event) => {
        const file = event.target.files?.[0];
        try {
          if (file) handlePhotoSelected(index, file);
        } finally {
          fileInput.value = "";
        }
      });

      uploadLabel.appendChild(fileInput);
      actionsRow.appendChild(uploadLabel);

      if (item.src) {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "card-mini-btn card-mini-btn--danger";
        removeBtn.textContent = "🗑️ Hatayein";
        removeBtn.addEventListener("click", () => {
          config.photos[index].src = "";
          appApi.renderGallery();
          renderCustomizerPhotoSlots();
          setFeedback(`Photo ${index + 1} hata di gayi.`);
        });
        actionsRow.appendChild(removeBtn);
      }

      const capGroup = document.createElement("div");
      capGroup.className = "field-group";
      const capId = `custom-photo-caption-${index}`;
      const capLabel = document.createElement("label");
      capLabel.htmlFor = capId;
      capLabel.className = "field-hint";
      capLabel.textContent = `Photo ${index + 1} caption:`;

      const capInput = document.createElement("input");
      capInput.type = "text";
      capInput.id = capId;
      capInput.name = `caption-${index}`;
      capInput.className = "text-input";
      capInput.maxLength = 70;
      capInput.value = item.caption || "";
      capInput.addEventListener("input", () => {
        config.photos[index].caption = capInput.value;
        appApi.renderGallery();
      });

      capGroup.append(capLabel, capInput);
      card.append(thumb, actionsRow, capGroup);
      photoSlotsContainer.appendChild(card);
    });
  }

  function openCustomizer() {
    customizerPanel.hidden = false;
    customizeToggle.setAttribute("aria-expanded", "true");
    customizerPanel.focus({ preventScroll: true });
    customizerPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closeCustomizer() {
    customizerPanel.hidden = true;
    customizeToggle.setAttribute("aria-expanded", "false");
  }

  function enterPreviewMode() {
    closeCustomizer();
    customizeToggle.hidden = true;
    previewBanner.hidden = false;
    if (galleryIntro) galleryIntro.hidden = true;
    if (galleryFeedbackEl) galleryFeedbackEl.hidden = true;
    appApi.setPreviewMode(true);
    appApi.resetRevealForPreview();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function exitPreviewMode() {
    previewBanner.hidden = true;
    customizeToggle.hidden = false;
    if (galleryIntro) galleryIntro.hidden = false;
    if (galleryFeedbackEl) galleryFeedbackEl.hidden = false;
    appApi.setPreviewMode(false);
    openCustomizer();
  }

  // Gallery card direct upload handler
  appApi.setPhotoUploadHandler((index, file) => {
    handlePhotoSelected(index, file);
  });

  if (nameInput) {
    nameInput.value = config.friendName === "[Friend ka naam]" ? "" : config.friendName;
    nameInput.addEventListener("input", () => {
      appApi.applyFriendName(nameInput.value.trim() || "[Friend ka naam]");
    });
    nameInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        nameInput.blur();
      }
    });
  }

  if (customizerForm) {
    customizerForm.addEventListener("submit", (event) => event.preventDefault());
  }

  customizeToggle.addEventListener("click", () => {
    if (customizerPanel.hidden) openCustomizer();
    else closeCustomizer();
  });
  closeCustomizerBtn.addEventListener("click", closeCustomizer);
  previewBtn.addEventListener("click", enterPreviewMode);
  exitPreviewBtn.addEventListener("click", exitPreviewMode);

  async function resolveStylesheetText() {
    // 1. Live stylesheet fetch (works over http:// and https://)
    try {
      const response = await fetch("styles.css");
      if (response.ok) return await response.text();
    } catch {
      // Blocked on file:// in some browsers; fall through
    }

    // 2. Read CSS rules directly if browser allows (Firefox/Safari)
    try {
      for (const sheet of document.styleSheets) {
        if (sheet.href && sheet.href.endsWith("styles.css") && sheet.cssRules) {
          return Array.from(sheet.cssRules, (rule) => rule.cssText).join("\n");
        }
      }
    } catch {
      // SecurityError on Chromium file://; fall through to embedded fallback
    }

    // 3. Offline file:// fallback so double-clicking index.html locally still exports full CSS
    return getEmbeddedStylesFallback();
  }

  async function downloadPersonalizedWebsite() {
    setFeedback("Aapki personalized website file taiyaar ho rahi hai... ✨");
    const cssText = await resolveStylesheetText();

    // Clone the document and strip builder-only UI so the friend gets a clean gift page
    const docClone = document.documentElement.cloneNode(true);
    docClone.querySelector("#customizer-panel")?.remove();
    docClone.querySelector("#customize-toggle")?.remove();
    docClone.querySelector("#preview-banner")?.remove();
    docClone.querySelector("#gallery-intro")?.remove();
    docClone.querySelector("#gallery-feedback")?.remove();
    docClone.querySelectorAll('link[rel="stylesheet"][href="styles.css"]').forEach((el) => el.remove());
    docClone.querySelectorAll('script[src="script.js"]').forEach((el) => el.remove());

    // Reset surprise state so the friend opens on the Surprise screen
    const exportedSurprise = docClone.querySelector("#surprise-content");
    if (exportedSurprise) {
      exportedSurprise.setAttribute("hidden", "");
      exportedSurprise.classList.remove("is-revealed");
    }
    const exportedRevealBtn = docClone.querySelector("#reveal-btn");
    if (exportedRevealBtn) {
      exportedRevealBtn.setAttribute("aria-expanded", "false");
      exportedRevealBtn.textContent = "🎁 Surprise kholo";
    }
    const exportedGallery = docClone.querySelector("#gallery-grid");
    if (exportedGallery) exportedGallery.replaceChildren();
    const exportedReasons = docClone.querySelector("#reasons-list");
    if (exportedReasons) exportedReasons.replaceChildren();
    const exportedMusicBtn = docClone.querySelector("#music-toggle");
    if (exportedMusicBtn) {
      exportedMusicBtn.classList.remove("is-playing");
      exportedMusicBtn.textContent = "🎵 Music Chalao";
    }
    const exportedMotionBtn = docClone.querySelector("#motion-toggle");
    if (exportedMotionBtn) {
      exportedMotionBtn.textContent = "⏸️ Animations Roko";
    }
    const exportedAnnouncer = docClone.querySelector("#status-announcer");
    if (exportedAnnouncer) exportedAnnouncer.textContent = "";
    docClone.querySelector("body")?.classList.remove("animations-paused");

    // Inline CSS into <head>
    const head = docClone.querySelector("head");
    const styleTag = document.createElement("style");
    styleTag.textContent = cssText;
    head.appendChild(styleTag);

    // Inline personalized config + self-contained runtime into <body>
    const exportConfig = {
      ...config,
      friendName: (config.friendName || "").trim() || "[Friend ka naam]",
      isExported: true
    };
    const safeJson = JSON.stringify(exportConfig).replace(/</g, "\\u003c");
    const body = docClone.querySelector("body");
    const scriptTag = document.createElement("script");
    scriptTag.textContent = `const BIRTHDAY_CONFIG = ${safeJson};\n(${runBirthdayApp.toString()})(BIRTHDAY_CONFIG);`;
    body.appendChild(scriptTag);

    const htmlOutput = `<!DOCTYPE html>\n${docClone.outerHTML}`;
    const blob = new Blob([htmlOutput], { type: "text/html;charset=utf-8" });
    const downloadUrl = URL.createObjectURL(blob);

    const safeSlug = exportConfig.friendName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const fileName = safeSlug && safeSlug !== "friend-ka-naam"
      ? `birthday-surprise-${safeSlug}.html`
      : "birthday-surprise.html";

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1500);

    setFeedback(`Done! "${fileName}" download ho gayi hai—ab ise apne dost ko bhej dein! 🎉`);
  }

  downloadBtn.addEventListener("click", downloadPersonalizedWebsite);
  previewDownloadBtn.addEventListener("click", downloadPersonalizedWebsite);
  renderCustomizerPhotoSlots();
}

/* Fallback stylesheet text used only when browser security blocks reading styles.css on file:// */
function getEmbeddedStylesFallback() {
  return `
:root {
  --bg-cream: #fff9f5; --bg-blush: #ffeaf2; --bg-lavender: #efe7ff;
  --surface-card: rgba(255, 255, 255, 0.88); --surface-solid: #ffffff;
  --border-soft: rgba(214, 64, 124, 0.18); --border-lavender: rgba(123, 82, 199, 0.22);
  --pink-accent: #c8326d; --pink-accent-hover: #ad245b; --pink-soft: #ffd6e8;
  --lavender-accent: #6d42bd; --lavender-soft: #e6d9ff; --butter-star: #f5b73b;
  --text-primary: #351f39; --text-secondary: #5f4364; --text-on-accent: #ffffff;
  --shadow-soft: 0 14px 36px rgba(135, 75, 130, 0.12);
  --shadow-polaroid: 0 12px 26px rgba(90, 48, 86, 0.13);
  --font-display: 'Fredoka', 'Trebuchet MS', 'Segoe UI', system-ui, sans-serif;
  --font-body: 'Nunito', 'Segoe UI', system-ui, -apple-system, sans-serif;
  --spring-easing: cubic-bezier(0.34, 1.56, 0.64, 1);
  --spring-easing: linear(0, 0.016 0.5%, 0.06 1%, 0.226 2%, 1.116 5.4%, 1.375 6.6%, 1.527 7.7%, 1.585 8.8%, 1.559 9.8%, 1.458 10.9%, 0.937 14.3%, 0.784 15.5%, 0.693 16.6%, 0.657 17.7%, 0.729 19.8%, 1.042 23.3%, 1.182 25.6%, 1.201 26.7%, 1.156 28.8%, 0.977 32.2%, 0.894 34.5%, 0.882 35.6%, 0.907 37.7%, 1.045 42.4%, 1.069 44.5%, 1.059 46.3%, 0.979 50.9%, 0.96 53.4%, 1.013 59.9%, 1.024 62.3%, 0.986 71.2%, 1.008 79.9%, 0.995 88.9%, 1);
}
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 5rem; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
body {
  margin: 0; min-block-size: 100dvb; font-family: var(--font-body); color: var(--text-primary);
  background-color: var(--bg-cream);
  background-image: radial-gradient(circle at 12% 14%, var(--bg-blush) 0%, transparent 45%), radial-gradient(circle at 88% 18%, var(--bg-lavender) 0%, transparent 48%), radial-gradient(circle at 50% 82%, #fff0dc 0%, transparent 55%);
  line-height: 1.65; overflow-wrap: break-word;
}
h1, h2, h3 { text-wrap: balance; }
p, li { text-wrap: pretty; }
.skip-link { position: fixed; inset-block-start: -100px; inset-inline-start: 1rem; z-index: 1000; padding: 0.75rem 1.25rem; border-radius: 999px; background: var(--pink-accent); color: var(--text-on-accent); font-weight: 700; text-decoration: none; }
.skip-link:focus-visible { inset-block-start: 1rem; }
:where(a:any-link, button, input, summary, [tabindex]):focus-visible { outline: 3px solid var(--pink-accent); outline-offset: 3px; }
.visually-hidden:where(:not(:focus-within, :active)) { position: absolute !important; clip-path: inset(50%) !important; overflow: hidden !important; width: 1px !important; height: 1px !important; margin: -1px !important; padding: 0 !important; border: 0 !important; white-space: nowrap !important; }
.top-bar { position: sticky; inset-block-start: 0; z-index: 40; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: safe center; gap: 0.75rem; padding: 0.75rem clamp(0.85rem, 4vw, 2rem); background: rgba(255, 249, 245, 0.85); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-block-end: 1px solid var(--border-soft); }
.brand-pill { display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.4rem 0.9rem; border-radius: 999px; background: linear-gradient(135deg, var(--pink-soft), var(--lavender-soft)); font-family: var(--font-display); font-weight: 600; font-size: 0.95rem; color: var(--text-primary); }
.controls-group { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
.pill-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; min-block-size: 44px; min-inline-size: 44px; padding: 0.55rem 1rem; border: 1.5px solid var(--border-lavender); border-radius: 999px; background: var(--surface-solid); color: var(--text-primary); font-family: var(--font-body); font-size: 0.9rem; font-weight: 700; cursor: pointer; box-shadow: 0 4px 12px rgba(109, 66, 189, 0.08); transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.25s ease-out; }
.pill-btn:hover { background: var(--bg-lavender); border-color: var(--lavender-accent); transform: translateY(-1px); }
.pill-btn--music { background: linear-gradient(135deg, #fff0f6, #f3ecff); border-color: var(--border-soft); }
.pill-btn--music.is-playing { background: var(--lavender-accent); border-color: var(--lavender-accent); color: var(--text-on-accent); }
.decor-layer { position: fixed; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
#confetti-canvas { display: block; position: fixed; inset: 0; inline-size: 100%; block-size: 100%; pointer-events: none; z-index: 50; }
.balloon { position: absolute; inline-size: clamp(46px, 8vw, 76px); block-size: auto; opacity: 0.72; will-change: transform; }
.balloon--1 { inset-block-start: 10%; inset-inline-start: 4%; }
.balloon--2 { inset-block-start: 16%; inset-inline-end: 5%; }
.balloon--3 { inset-block-end: 18%; inset-inline-start: 7%; }
.balloon--4 { inset-block-end: 14%; inset-inline-end: 6%; }
.star-decor { position: absolute; inline-size: 24px; block-size: 24px; opacity: 0.78; }
.star-decor--1 { inset-block-start: 22%; inset-inline-start: 18%; }
.star-decor--2 { inset-block-start: 12%; inset-inline-end: 22%; }
.star-decor--3 { inset-block-start: 56%; inset-inline-start: 10%; }
.star-decor--4 { inset-block-start: 62%; inset-inline-end: 12%; }
.star-decor--5 { inset-block-end: 8%; inset-inline-start: 25%; }
@media (prefers-reduced-motion: no-preference) {
  .balloon { animation: float-bob 7s ease-in-out infinite; }
  .balloon--2 { animation-duration: 8.5s; animation-delay: -2s; }
  .balloon--3 { animation-duration: 9s; animation-delay: -4s; }
  .balloon--4 { animation-duration: 7.5s; animation-delay: -1.2s; }
  .star-decor { animation: twinkle 3.6s ease-in-out infinite; }
  .star-decor--2 { animation-delay: -1s; } .star-decor--3 { animation-delay: -2.2s; }
  .star-decor--4 { animation-delay: -0.7s; } .star-decor--5 { animation-delay: -1.8s; }
}
body.animations-paused .balloon, body.animations-paused .star-decor { animation-play-state: paused !important; }
@keyframes float-bob { 0%, 100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-18px) rotate(3deg); } }
@keyframes twinkle { 0%, 100% { opacity: 0.45; transform: scale(0.88) rotate(0deg); } 50% { opacity: 0.95; transform: scale(1.12) rotate(12deg); } }
main { position: relative; z-index: 2; inline-size: min(1040px, 100% - 2rem); margin-inline: auto; padding-block: clamp(1.25rem, 4vw, 2.5rem) 4rem; }
.bunting { display: block; inline-size: min(560px, 100%); block-size: auto; margin-inline: auto; margin-block-end: 1.25rem; }
.hero-card { position: relative; padding: clamp(2rem, 6vw, 3.75rem) clamp(1.25rem, 5vw, 3rem); border-radius: 32px; background: var(--surface-card); border: 2px solid rgba(255, 255, 255, 0.95); box-shadow: var(--shadow-soft); text-align: center; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.hero-badge { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.4rem 1rem; border-radius: 999px; background: var(--lavender-soft); color: var(--lavender-accent); font-weight: 800; font-size: 0.88rem; letter-spacing: 0.03em; margin-block-end: 1rem; }
h1 { margin: 0 0 0.85rem; font-family: var(--font-display); font-size: clamp(2.1rem, 6vw, 3.6rem); line-height: 1.15; color: var(--text-primary); }
.hero-name { color: var(--pink-accent); text-decoration: underline wavy var(--lavender-soft); text-underline-offset: 6px; }
.hero-subtitle { max-inline-size: 48ch; margin-inline: auto; margin-block: 0 1.85rem; font-size: clamp(1rem, 2.6vw, 1.15rem); color: var(--text-secondary); font-weight: 600; }
.open-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.65rem; min-block-size: 56px; padding: 0.95rem 2.1rem; border: 0; border-radius: 999px; background: linear-gradient(135deg, var(--pink-accent), #8e44ad); color: var(--text-on-accent); font-family: var(--font-display); font-size: clamp(1.1rem, 3vw, 1.3rem); font-weight: 600; cursor: pointer; box-shadow: 0 12px 26px rgba(200, 50, 109, 0.32); transition: box-shadow 0.25s ease; }
@media (prefers-reduced-motion: no-preference) {
  .open-btn { transition: transform 0.55s ease-out, box-shadow 0.25s ease; transition-timing-function: var(--spring-easing), ease; }
  .open-btn:hover { transform: translateY(-3px) scale(1.03); }
  .open-btn:active { transform: scale(0.98); }
}
.open-btn:hover { box-shadow: 0 16px 32px rgba(200, 50, 109, 0.38); }
.surprise-content { margin-block-start: 2.25rem; display: grid; gap: clamp(2rem, 5vw, 3.25rem); }
.surprise-content[hidden] { display: none; }
.surprise-content.is-revealed > * { opacity: 1; transform: translateY(0) scale(1); }
@media (prefers-reduced-motion: no-preference) {
  .reveal-block { opacity: 0; transform: translateY(22px) scale(0.98); transition: opacity 0.55s ease-out, transform 0.75s var(--spring-easing); }
  .surprise-content.is-revealed .reveal-block { opacity: 1; transform: translateY(0) scale(1); }
  .surprise-content.is-revealed .reveal-block:nth-child(2) { transition-delay: 0.08s; }
  .surprise-content.is-revealed .reveal-block:nth-child(3) { transition-delay: 0.16s; }
  .surprise-content.is-revealed .reveal-block:nth-child(4) { transition-delay: 0.24s; }
}
.section-card { padding: clamp(1.5rem, 4.5vw, 2.75rem); border-radius: 28px; background: var(--surface-card); border: 2px solid rgba(255, 255, 255, 0.95); box-shadow: var(--shadow-soft); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.section-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-block-end: 1.25rem; }
h2 { margin: 0; font-family: var(--font-display); font-size: clamp(1.45rem, 4vw, 2.1rem); color: var(--text-primary); }
.section-tag { display: inline-block; padding: 0.3rem 0.85rem; border-radius: 999px; background: var(--pink-soft); color: var(--pink-accent); font-size: 0.85rem; font-weight: 800; }
.letter-box { position: relative; padding: clamp(1.35rem, 4vw, 2.25rem); border-radius: 22px; background: linear-gradient(155deg, #fffdfd 0%, #fff2f8 55%, #f5efff 100%); border: 1.5px dashed rgba(200, 50, 109, 0.35); }
.letter-text { margin: 0; font-size: clamp(1.06rem, 2.6vw, 1.24rem); line-height: 1.8; color: var(--text-primary); font-weight: 600; }
.gallery-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.35rem; }
.polaroid { margin: 0; padding: 0.85rem 0.85rem 1.1rem; border-radius: 18px; background: var(--surface-solid); border: 1.5px solid var(--border-soft); box-shadow: var(--shadow-polaroid); display: flex; flex-direction: column; gap: 0.75rem; transition: box-shadow 0.25s ease; }
.polaroid:hover { box-shadow: 0 18px 34px rgba(90, 48, 86, 0.17); }
@media (prefers-reduced-motion: no-preference) {
  .polaroid { transition: transform 0.35s var(--spring-easing), box-shadow 0.25s ease; }
  .polaroid:hover { transform: translateY(-4px) rotate(-1deg); }
  .polaroid:nth-child(even):hover { transform: translateY(-4px) rotate(1deg); }
}
.polaroid-frame { position: relative; inline-size: 100%; aspect-ratio: 4 / 3; border-radius: 12px; overflow: clip; background: linear-gradient(135deg, var(--pink-soft), var(--lavender-soft)); display: grid; place-items: center; }
.polaroid-frame img { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; }
.photo-placeholder { padding: 1rem; text-align: center; display: grid; gap: 0.35rem; place-items: center; color: var(--text-primary); }
.photo-placeholder__icon { font-size: 2.1rem; line-height: 1; }
.photo-placeholder__label { font-family: var(--font-display); font-size: 1rem; font-weight: 600; }
.photo-placeholder__hint { font-size: 0.82rem; color: var(--text-secondary); }
.polaroid-caption { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); }
.polaroid-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-block-start: auto; }
.card-mini-btn { flex: 1 1 auto; min-block-size: 40px; padding: 0.45rem 0.75rem; border-radius: 10px; border: 1.5px solid var(--border-lavender); background: #faf6ff; color: var(--lavender-accent); font-family: var(--font-body); font-size: 0.84rem; font-weight: 800; cursor: pointer; transition: background-color 0.2s ease, transform 0.2s ease; }
.card-mini-btn:hover { background: var(--lavender-soft); transform: translateY(-1px); }
.reasons-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; }
.reason-card { padding: 1.15rem 1.25rem; border-radius: 20px; background: linear-gradient(145deg, #ffffff 0%, #fff4f9 100%); border: 1.5px solid var(--border-soft); display: grid; grid-template-columns: auto 1fr; gap: 0.85rem; align-items: start; }
.reason-card:nth-child(even) { background: linear-gradient(145deg, #ffffff 0%, #f5f0ff 100%); border-color: var(--border-lavender); }
.reason-emoji { display: grid; place-items: center; inline-size: 44px; block-size: 44px; border-radius: 14px; background: var(--pink-soft); font-size: 1.4rem; flex-shrink: 0; }
.reason-card:nth-child(even) .reason-emoji { background: var(--lavender-soft); }
.reason-card h3 { margin: 0 0 0.25rem; font-family: var(--font-display); font-size: 1.08rem; color: var(--text-primary); }
.reason-card p { margin: 0; font-size: 0.95rem; color: var(--text-secondary); }
.finale-card { text-align: center; padding: clamp(2rem, 5vw, 3rem) 1.5rem; border-radius: 28px; background: linear-gradient(135deg, #ffe3f0 0%, #ede3ff 55%, #fff3df 100%); border: 2px solid rgba(255, 255, 255, 0.95); box-shadow: var(--shadow-soft); }
.finale-title { margin: 0 0 0.5rem; font-family: var(--font-display); font-size: clamp(1.8rem, 5vw, 2.75rem); color: var(--pink-accent); }
.finale-sub { margin: 0; color: var(--text-secondary); font-weight: 700; }
.site-footer { position: relative; z-index: 2; text-align: center; padding: 0 1rem 2.5rem; color: var(--text-secondary); font-size: 0.95rem; font-weight: 700; }
dialog.photo-dialog { max-inline-size: min(680px, calc(100dvw - 2rem)); padding: 1.25rem; border: 2px solid #ffffff; border-radius: 24px; background: var(--bg-cream); color: var(--text-primary); box-shadow: 0 24px 60px rgba(45, 20, 50, 0.28); }
dialog.photo-dialog::backdrop { background: rgba(53, 31, 57, 0.55); backdrop-filter: blur(4px); }
.dialog-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-block-end: 0.85rem; }
.dialog-header h2 { font-size: 1.25rem; }
.dialog-img { display: block; inline-size: 100%; max-block-size: 65dvb; object-fit: contain; border-radius: 14px; background: #ffffff; }
@media (max-width: 560px) { .top-bar { justify-content: center; } .controls-group { justify-content: center; } .balloon--3, .balloon--4 { opacity: 0.42; } }
`.trim();
}

(() => {
  const appApi = runBirthdayApp(BIRTHDAY_CONFIG);
  if (!BIRTHDAY_CONFIG.isExported) {
    initCustomizerAndExporter(BIRTHDAY_CONFIG, appApi);
  }
})();
