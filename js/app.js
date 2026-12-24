/**
 * =====================================================================
 *  APP.JS — LOGIKA INTERAKTIF UNDANGAN ONLINE
 * =====================================================================
 *  Fitur utama:
 *  1. Render otomatis seluruh konten dari js/config.js
 *  2. Baca parameter URL ?to=Nama+Tamu untuk personalisasi undangan
 *  3. Animasi buka undangan + kelopak bunga kamboja jatuh
 *  4. Hitung mundur (countdown) real-time + link Google Calendar
 *  5. Galeri lightbox modal
 *  6. Salin nomor rekening / alamat kado + toast notifikasi
 *  7. Form RSVP & ucapan tersimpan di localStorage (siap dihubungkan ke API)
 *  8. Kontrol musik latar (file .mp3 atau fallback melodi halus)
 * =====================================================================
 */

(function () {
  "use strict";

  const cfg = window.INVITATION_CONFIG || INVITATION_CONFIG;
  const STORAGE_KEY = "undangan_bali_wishes_v1";

  // Helper DOM
  const $ = (id) => document.getElementById(id);

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-show"), 2600);
  }

  // -------------------------------------------------------------------
  // 1. RENDER KONTEN DARI CONFIG.JS
  // -------------------------------------------------------------------
  function populateContent() {
    document.title = cfg.meta.pageTitle;

    // Cover
    $("coverLabel").textContent = cfg.meta.coverLabel;
    $("coverGuestGreeting").textContent = cfg.meta.guestGreeting;
    $("openBtnLabel").textContent = cfg.meta.buttonLabel;
    $("scrollHintText").textContent = cfg.meta.scrollHint;

    const params = new URLSearchParams(window.location.search);
    const guestParam = params.get("to");
    if (guestParam && guestParam.trim() !== "") {
      const cleanName = guestParam.trim();
      $("coverGuestName").textContent = cleanName;
      $("rsvpName").value = cleanName;
    } else {
      $("coverGuestName").textContent = "";
    }

    $("coverHeroPhoto").src = cfg.couple.heroPhoto;
    $("coverHeroPhoto").alt = `${cfg.couple.groom.nickname} & ${cfg.couple.bride.nickname}`;
    $("coverNickFirst").textContent = cfg.couple.groom.nickname;
    $("coverNickSecond").textContent = cfg.couple.bride.nickname;
    $("coverGroomFull").textContent = cfg.couple.groom.fullName;
    $("coverBrideFull").textContent = cfg.couple.bride.fullName;
    $("coverParents").innerHTML =
      `${escapeHTML(cfg.couple.groom.parentsShort)}<br />${escapeHTML(cfg.couple.bride.parentsShort)}`;

    // Opening
    $("openingGreeting").textContent = cfg.opening.greeting;
    $("openingIntroText").textContent = cfg.opening.introText;
    $("quoteText").textContent = cfg.opening.quoteText;
    $("quoteTranslation").textContent = cfg.opening.quoteTranslation;
    $("quoteSource").textContent = cfg.opening.quoteSource;

    // Mempelai
    const g = cfg.couple.groom;
    $("groomPhoto").src = g.photo;
    $("groomPhoto").alt = g.fullName;
    $("groomNickname").textContent = g.nickname;
    $("groomFullname").textContent = g.fullName;
    $("groomParents").textContent = `${g.childOrder} ${g.father} & ${g.mother}`;
    $("groomAddress").textContent = g.address;
    $("groomInstagram").href = `https://instagram.com/${g.instagram}`;
    $("groomIgHandle").textContent = `@${g.instagram}`;

    const b = cfg.couple.bride;
    $("bridePhoto").src = b.photo;
    $("bridePhoto").alt = b.fullName;
    $("brideNickname").textContent = b.nickname;
    $("brideFullname").textContent = b.fullName;
    $("brideParents").textContent = `${b.childOrder} ${b.father} & ${b.mother}`;
    $("brideAddress").textContent = b.address;
    $("brideInstagram").href = `https://instagram.com/${b.instagram}`;
    $("brideIgHandle").textContent = `@${b.instagram}`;

    // Countdown & Save the Date
    $("countdownDisplayDate").textContent = cfg.countdown.displayDate;
    const calUrl =
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      `&text=${encodeURIComponent(cfg.countdown.calendarTitle)}` +
      `&dates=${encodeURIComponent(cfg.countdown.calendarStartUTC)}/${encodeURIComponent(cfg.countdown.calendarEndUTC)}` +
      `&details=${encodeURIComponent(cfg.countdown.calendarDetails)}` +
      `&location=${encodeURIComponent(cfg.countdown.calendarLocation)}`;
    $("saveCalendarBtn").href = calUrl;

    // Events
    $("eventsContainer").innerHTML = cfg.events
      .map(
        (ev, idx) => `
      <article class="lux-card reveal reveal-delay-${(idx % 3) + 1}">
        <h3 class="event-card__title">${escapeHTML(ev.title)}</h3>
        <div class="event-date-row">
          <span class="event-date-num">${escapeHTML(ev.date)}</span>
          <div class="event-date-meta">
            <div class="event-date-day">${escapeHTML(ev.day)}</div>
            <div class="event-date-month">${escapeHTML(ev.monthYear)}</div>
          </div>
        </div>
        <p class="event-time">${escapeHTML(ev.time)}</p>
        <p class="event-venue">${escapeHTML(ev.venue)}</p>
        <p class="event-address">${escapeHTML(ev.address)}</p>
        <a class="btn-gold" href="${escapeHTML(ev.mapUrl)}" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          Buka Google Maps
        </a>
      </article>`
      )
      .join("");

    // Love Story
    $("storyContainer").innerHTML = cfg.loveStory
      .map(
        (item) => `
      <article class="timeline-item">
        <span class="timeline-year">${escapeHTML(item.year)}</span>
        <h3 class="timeline-title">${escapeHTML(item.title)}</h3>
        <p class="timeline-desc">${escapeHTML(item.description)}</p>
      </article>`
      )
      .join("");

    // Gallery
    $("galleryContainer").innerHTML = cfg.gallery
      .map((photo, idx) => {
        const cls =
          idx < 2 ? "gallery-item gallery-item--featured" : "gallery-item gallery-item--portrait";
        return `
      <div class="${cls}" data-src="${escapeHTML(photo.src)}" data-caption="${escapeHTML(photo.caption)}">
        <img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.caption)}" loading="lazy" />
      </div>`;
      })
      .join("");

    // Gifts
    $("giftSubtitle").textContent = cfg.gifts.subtitle;
    const bankCards = cfg.gifts.accounts
      .map(
        (acc) => `
      <article class="bank-card">
        <p class="bank-name">${escapeHTML(acc.bank)}</p>
        <p class="bank-number">${escapeHTML(acc.accountNumber)}</p>
        <p class="bank-holder">a.n. ${escapeHTML(acc.accountHolder)}</p>
        <button type="button" class="btn-outline-gold" data-copy="${escapeHTML(acc.accountNumber)}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
          Salin Rekening
        </button>
      </article>`
      )
      .join("");

    const ship = cfg.gifts.shipping;
    const shipCard = ship
      ? `
      <article class="bank-card">
        <p class="bank-name">Kirim Kado Fisik</p>
        <div class="shipping-box">
          <strong>${escapeHTML(ship.recipient)}</strong><br />
          ${escapeHTML(ship.phone)}<br />
          ${escapeHTML(ship.address)}
        </div>
        <button type="button" class="btn-outline-gold" style="margin-top: 12px;" data-copy="${escapeHTML(ship.address)}">
          Salin Alamat
        </button>
      </article>`
      : "";

    $("giftsContainer").innerHTML = bankCards + shipCard;

    // Closing
    $("closingPhoto").src = cfg.couple.heroPhoto;
    $("closingThankYou").textContent = cfg.closing.thankYou;
    $("closingGreeting").textContent = cfg.closing.farewellGreeting;
    $("closingNames").textContent = cfg.closing.signatureNames;
    $("closingHashtag").textContent = cfg.meta.hashtag;
    $("footerCredit").textContent = cfg.closing.footerCredit;
  }

  // -------------------------------------------------------------------
  // 2. BUKA UNDANGAN + KELOPAK BUNGA
  // -------------------------------------------------------------------
  function spawnPetals(count = 14) {
    const layer = $("petalsLayer");
    layer.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--petal-size", `${8 + Math.random() * 7}px`);
      petal.style.setProperty("--duration", `${9 + Math.random() * 8}s`);
      petal.style.setProperty("--delay", `${Math.random() * 9}s`);
      petal.style.setProperty("--drift-x", `${-40 + Math.random() * 80}px`);
      layer.appendChild(petal);
    }
  }

  function setupCoverOpen() {
    const cover = $("coverScreen");
    const openBtn = $("openInvitationBtn");
    const nav = $("floatingNav");
    const musicBtn = $("musicBtn");

    function openInvitation() {
      cover.classList.add("is-opening");
      document.body.classList.remove("is-locked");
      window.scrollTo({ top: 0, behavior: "auto" });

      setTimeout(() => {
        cover.style.display = "none";
      }, 900);

      nav.classList.add("is-visible");
      if (cfg.music.enabled) {
        musicBtn.classList.add("is-visible");
        startMusic();
      }
      spawnPetals(12);
      triggerScrollReveal();
    }

    openBtn.addEventListener("click", openInvitation);
  }

  // -------------------------------------------------------------------
  // 3. MUSIK LATAR (.mp3 dari config.js)
  // -------------------------------------------------------------------
  let isPlaying = false;
  function updateMusicUI() {
    const btn = $("musicBtn");
    btn.classList.toggle("is-playing", isPlaying);
    btn.setAttribute("aria-pressed", String(isPlaying));
  }

  function startMusic() {
    if (!cfg.music.enabled) return;
    const audio = $("bgAudio");
    if (cfg.music.audioSrc) {
      if (!audio.src) {
        audio.src = cfg.music.audioSrc;
        audio.volume = cfg.music.volume ?? 0.45;
      }
      audio
        .play()
        .then(() => {
          isPlaying = true;
          updateMusicUI();
        })
        .catch(() => {
          isPlaying = false;
          updateMusicUI();
        });
    } else {
      isPlaying = false;
      updateMusicUI();
    }
  }

  function setupMusicToggle() {
    const btn = $("musicBtn");
    const audio = $("bgAudio");
    btn.addEventListener("click", () => {
      if (!cfg.music.audioSrc) {
        showToast("Tambahkan file .mp3 di js/config.js (music.audioSrc)");
        return;
      }
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
      } else {
        audio.play().catch(() => {});
        isPlaying = true;
      }
      updateMusicUI();
    });
  }

  // -------------------------------------------------------------------
  // 4. COUNTDOWN TIMER REAL-TIME
  // -------------------------------------------------------------------
  function setupCountdown() {
    const targetTime = new Date(cfg.countdown.targetDateISO).getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function tick() {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        $("cdDays").textContent = "00";
        $("cdHours").textContent = "00";
        $("cdMinutes").textContent = "00";
        $("cdSeconds").textContent = "00";
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      $("cdDays").textContent = pad(days);
      $("cdHours").textContent = pad(hours);
      $("cdMinutes").textContent = pad(mins);
      $("cdSeconds").textContent = pad(secs);
    }

    tick();
    setInterval(tick, 1000);
  }

  // -------------------------------------------------------------------
  // 5. COPY TO CLIPBOARD
  // -------------------------------------------------------------------
  function setupCopyButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      const text = btn.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast("Berhasil disalin!"))
          .catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    });
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Berhasil disalin!");
    } catch {
      showToast("Gagal menyalin, salin manual ya.");
    }
    ta.remove();
  }

  // -------------------------------------------------------------------
  // 6. LIGHTBOX GALERI
  // -------------------------------------------------------------------
  function setupLightbox() {
    const lightbox = $("lightbox");
    const img = $("lightboxImg");
    const caption = $("lightboxCaption");
    const closeBtn = $("lightboxClose");

    $("galleryContainer").addEventListener("click", (e) => {
      const item = e.target.closest(".gallery-item");
      if (!item) return;
      img.src = item.dataset.src;
      caption.textContent = item.dataset.caption || "";
      lightbox.classList.add("is-open");
    });

    function close() {
      lightbox.classList.remove("is-open");
    }

    closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  // -------------------------------------------------------------------
  // 7. RSVP & UCAPAN DOA (localStorage — siap disambung ke backend)
  // -------------------------------------------------------------------
  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // Abaikan jika storage tidak tersedia
    }
    return [...cfg.initialWishes];
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Abaikan jika storage penuh / diblokir
    }
  }

  function renderWishes(wishes) {
    $("wishesList").innerHTML = wishes
      .map((w) => {
        const isHadir = w.attendance === "Hadir";
        return `
      <div class="wish-item">
        <div class="wish-header">
          <span class="wish-name">${escapeHTML(w.name)}</span>
          <span class="wish-badge ${isHadir ? "wish-badge--hadir" : "wish-badge--tidak"}">
            ${escapeHTML(w.attendance)}
          </span>
        </div>
        <p class="wish-message">${escapeHTML(w.message)}</p>
        <p class="wish-time">${escapeHTML(w.time || "Baru saja")}</p>
      </div>`;
      })
      .join("");
  }

  function setupRSVP() {
    let wishes = loadWishes();
    renderWishes(wishes);

    $("rsvpForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("rsvpName").value.trim();
      const attendance = $("rsvpAttendance").value;
      const message = $("rsvpMessage").value.trim();
      if (!name || !message) return;

      const newWish = {
        name,
        attendance,
        message,
        time: "Baru saja",
      };

      wishes = [newWish, ...wishes];
      saveWishes(wishes);
      renderWishes(wishes);

      $("rsvpMessage").value = "";
      showToast("Terima kasih atas ucapan & doa restunya!");
    });
  }

  // -------------------------------------------------------------------
  // 8. SCROLL REVEAL & ACTIVE NAV HIGHLIGHT
  // -------------------------------------------------------------------
  let revealObserver = null;
  function triggerScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  function setupActiveNav() {
    const links = Array.from(document.querySelectorAll(".floating-nav a"));
    const sectionIds = links.map((a) => a.dataset.section);

    if (!("IntersectionObserver" in window)) return;
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((a) =>
              a.classList.toggle("is-active", a.dataset.section === entry.target.id)
            );
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = $(id);
      if (el) navObserver.observe(el);
    });
  }

  // -------------------------------------------------------------------
  // INISIALISASI
  // -------------------------------------------------------------------
  populateContent();
  setupCoverOpen();
  setupMusicToggle();
  setupCountdown();
  setupCopyButtons();
  setupLightbox();
  setupRSVP();
  setupActiveNav();
})();
