document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. MENU HAMBURGER MOBILE
     ========================================================= */

/* === A. INTRO: LOADING -> WELCOME -> HERO === */
  const loadingScreen = document.getElementById("loadingScreen");
  const welcomeScreen = document.getElementById("welcomeScreen");

  if (document.body.classList.contains("page-galeri")) {
    document.querySelectorAll('a[href^="index.html"]').forEach((link) => {
      link.addEventListener("click", () => {
        sessionStorage.setItem("skipIntroOnce", "true");
      });
    });
  }

  const shouldSkipIntro = sessionStorage.getItem("skipIntroOnce") === "true";
  sessionStorage.removeItem("skipIntroOnce");

  if (loadingScreen && welcomeScreen && !shouldSkipIntro) {
    window.scrollTo(0, 0);
    setTimeout(() => {
      loadingScreen.classList.add("is-hidden");
      welcomeScreen.classList.add("is-active");
      setTimeout(() => {
        welcomeScreen.classList.add("is-hidden");
        document.body.classList.remove("intro-locked");
        document.body.classList.add("hero-ready");
      }, 2400);
    }, 2500);
  } const savedScrollY = sessionStorage.getItem("lastScrollY");
  sessionStorage.removeItem("lastScrollY");

  // Simpan posisi scroll terakhir saat klik pintasan gembok ke inbox.html
  document.querySelectorAll('a[href="inbox.html"]').forEach((link) => {
    link.addEventListener("click", () => {
      sessionStorage.setItem("lastScrollY", String(window.scrollY));
    });
  });

  if (loadingScreen && welcomeScreen && !shouldSkipIntro) {
    window.scrollTo(0, 0);
    setTimeout(() => {
      loadingScreen.classList.add("is-hidden");
      welcomeScreen.classList.add("is-active");
      setTimeout(() => {
        welcomeScreen.classList.add("is-hidden");
        document.body.classList.remove("intro-locked");
        document.body.classList.add("hero-ready");
      }, 2400);
    }, 2500);
  } else {
    document.documentElement.style.scrollBehavior = "auto";
    if (loadingScreen) loadingScreen.style.display = "none";
    if (welcomeScreen) welcomeScreen.style.display = "none";
    document.body.classList.remove("intro-locked");
    document.body.classList.add("hero-ready");

    if (savedScrollY !== null) {
      window.scrollTo(0, Number(savedScrollY));
    } else if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) target.scrollIntoView({ behavior: "auto" });
    }

    setTimeout(() => {
      document.documentElement.style.scrollBehavior = "";
    }, 100);
  }

 /* === B. KURSOR CAHAYA GRADIEN MENYALA (TANPA DELAY) === */
  const cursorEl = document.getElementById("cursorFollower");
  if (cursorEl && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    });

    document.querySelectorAll("a, button, .edu-card-v2, .karya-card, .idcard-draggable").forEach((el) => {
      el.addEventListener("mouseenter", () => cursorEl.classList.add("is-hovering"));
      el.addEventListener("mouseleave", () => cursorEl.classList.remove("is-hovering"));
    });
  }

/* === C. ID CARD INTERAKTIF (RINGAN: BERHENTI SAAT KARTU DIAM) === */
  const idCard = document.getElementById("idCard");
  const idCardStage = document.getElementById("idCardStage");
  const lanyardStrap = document.getElementById("lanyardStrap");
  const lanyardHighlight = document.getElementById("lanyardHighlight");

  if (idCard && idCardStage && lanyardStrap && lanyardHighlight) {
    let dragging = false;
    let startX = 0, startY = 0;
    let px = 0, py = 0;
    let vx = 0, vy = 0;
    let tilt = 0;
    let rafId = null;
    let cachedAx = idCardStage.clientWidth / 2;

    lanyardStrap.setAttribute("stroke-linecap", "round");
    lanyardHighlight.setAttribute("stroke-linecap", "round");

    window.addEventListener("resize", () => {
      cachedAx = idCardStage.clientWidth / 2;
      updateVisual(px, py, tilt);
    });

    function updateVisual(x, y, angleDeg) {
      const ax = cachedAx;
      const ex = ax + x;
      const ey = 138 + y;
      const ctrlX = ax + x * 0.32;
      const ctrlY = Math.max(20, ey * 0.48);
      const d = `M ${ax} -18 Q ${ctrlX} ${ctrlY} ${ex} ${ey}`;

      lanyardStrap.setAttribute("d", d);
      lanyardHighlight.setAttribute("d", d);
      idCard.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angleDeg}deg)`;
    }

    function loop() {
      if (!dragging) {
        const stiffness = 0.065;
        const damping = 0.86;
        vx = (vx - px * stiffness) * damping;
        vy = (vy - py * stiffness) * damping;
        px += vx;
        py += vy;
      }

      const strapAngle = -Math.atan2(px, Math.max(80, 128 + py)) * (180 / Math.PI) * 0.55;
      tilt += (strapAngle - tilt) * 0.25;

      // Hentikan animasi otomatis saat kartu sudah benar-benar diam
      if (
        !dragging &&
        Math.abs(px) < 0.08 &&
        Math.abs(py) < 0.08 &&
        Math.abs(vx) < 0.08 &&
        Math.abs(vy) < 0.08 &&
        Math.abs(tilt) < 0.08
      ) {
        px = 0; py = 0; vx = 0; vy = 0; tilt = 0;
        updateVisual(0, 0, 0);
        rafId = null;
        return;
      }

      updateVisual(px, py, tilt);
      rafId = requestAnimationFrame(loop);
    }

    function wakeLoop() {
      if (rafId === null) rafId = requestAnimationFrame(loop);
    }

    idCard.addEventListener("pointerdown", (e) => {
      dragging = true;
      vx = 0;
      vy = 0;
      startX = e.clientX - px;
      startY = e.clientY - py;
      idCard.setPointerCapture(e.pointerId);
      wakeLoop();
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const nextX = Math.max(-260, Math.min(260, e.clientX - startX));
      const nextY = Math.max(-70, Math.min(220, e.clientY - startY));
      vx = nextX - px;
      vy = nextY - py;
      px = nextX;
      py = nextY;
      wakeLoop();
    });

    window.addEventListener("pointerup", () => {
      dragging = false;
      wakeLoop();
    });

    window.addEventListener("pointercancel", () => {
      dragging = false;
      wakeLoop();
    });

    // Gambar posisi awal sekali saja saat halaman dibuka
    updateVisual(0, 0, 0);
  }

/* === D. GARIS TIMELINE & BULATAN (DIHALUSKAN DENGAN rAF) === */
  const eduTimeline = document.getElementById("eduTimeline");
  const eduCenterLine = document.getElementById("eduCenterLine");
  const eduNodes = document.querySelectorAll(".edu-node");

  if (eduTimeline && eduCenterLine) {
    let ticking = false;

    const updateLine = () => {
      ticking = false;
      const r = eduTimeline.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.72 - r.top) / r.height));
      eduCenterLine.style.height = `${progress * 100}%`;

      const lineBottom = r.top + r.height * progress;
      eduNodes.forEach((node) => {
        const nodeRect = node.getBoundingClientRect();
        const nodeCenter = nodeRect.top + nodeRect.height / 2;
        node.classList.toggle("is-reached", lineBottom >= nodeCenter);
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateLine);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateLine();
  }

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      // Tutup menu otomatis saat klik di mana saja selain tombol garis tiga & isi menu
     document.addEventListener("click", (e) => {
      if (
        navLinks.classList.contains("open") &&
        !navLinks.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
     });

      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    


  }

  /* =========================================================
     2. ANIMASI MUNCUL SAAT DI-SCROLL (SCROLL REVEAL)
     ========================================================= */
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* =========================================================
     3. PENANDA MENU AKTIF OTOMATIS SAAT SCROLL
     ========================================================= */
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".navbar a[data-section]");

  if (sections.length > 0 && navItems.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute("id");
            navItems.forEach((item) => {
              item.classList.toggle(
                "active",
                item.getAttribute("data-section") === activeId
              );
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* =========================================================
     4. HALAMAN DETAIL GALERI (galeri.html)
     ========================================================= */
  const galeriGrid = document.getElementById("galeriPhotosGrid");
  if (galeriGrid && typeof GALERI_DATA !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const kategoriKey = params.get("kategori") || "astrophotography";
    const data = GALERI_DATA[kategoriKey] || GALERI_DATA.astrophotography;

    const titleEl = document.getElementById("galeriTitle");
    const subtitleEl = document.getElementById("galeriSubtitle");
    const iconEl = document.getElementById("galeriIcon");
    const CATEGORY_ICONS = {
      astrophotography: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.3 3a9 9 0 1 0 8.7 11.2 7 7 0 0 1-8.7-11.2z"/><path d="M18 4l.7 1.8L20.5 6.5l-1.8.7L18 9l-.7-1.8-1.8-.7 1.8-.7z"/></svg>`,
      nature: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z"/></svg>`,
      street: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 20L8.5 4h2.5L9.2 20H4zm10.8 0L13 4h2.5L20 20h-5.2zM11.2 7h1.6v3h-1.6V7zm0 5h1.6v3h-1.6v-3zm0 5h1.6v3h-1.6v-3z"/></svg>`,
      bw: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18V3z" fill="currentColor" stroke="none"/></svg>`,
      random: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/></svg>`,
      typo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="1.5"/></svg>`
    };
    if (iconEl) iconEl.innerHTML = CATEGORY_ICONS[kategoriKey] || CATEGORY_ICONS.astrophotography;
    const tabs = document.querySelectorAll("#categoryTabs a");

    if (titleEl) titleEl.textContent = data.judul;
    if (subtitleEl) subtitleEl.textContent = data.deskripsi;
    document.title = `${data.judul} — Kamrillah. S`;

    tabs.forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("data-cat") === kategoriKey);
    });

    galeriGrid.innerHTML = "";
    const photoRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            photoRevealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    galeriGrid.innerHTML = "";
    data.fotos.forEach((foto, index) => {
      const card = document.createElement("article");
      card.className = "photo-item reveal";
      card.style.transitionDelay = `${(index % 4) * 90}ms`;
      card.innerHTML = `
        <img src="${foto.src}" alt="${foto.judul}" loading="lazy" />
        <div class="photo-item-caption">
          <h3>${foto.judul}</h3>
          <p>${foto.keterangan || ""}</p>
        </div>
      `;
      card.addEventListener("click", () => openLightbox(foto));
      galeriGrid.appendChild(card);
      photoRevealObserver.observe(card);
    });
  }

  /* =========================================================
     5. LIGHTBOX FOTO (UNTUK HALAMAN GALERI)
     ========================================================= */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(foto) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = foto.src;
    lightboxImg.alt = foto.judul;
    lightboxCaption.textContent = `${foto.judul}${foto.keterangan ? " — " + foto.keterangan : ""}`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
});
