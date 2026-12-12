document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. MENU HAMBURGER MOBILE
     ========================================================= */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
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
    const tabs = document.querySelectorAll("#categoryTabs a");

    if (titleEl) titleEl.textContent = data.judul;
    if (subtitleEl) subtitleEl.textContent = data.deskripsi;
    document.title = `${data.judul} — Kamrillah. S`;

    tabs.forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("data-cat") === kategoriKey);
    });

    galeriGrid.innerHTML = "";
    data.fotos.forEach((foto) => {
      const card = document.createElement("article");
      card.className = "photo-item";
      card.innerHTML = `
        <img src="${foto.src}" alt="${foto.judul}" loading="lazy" />
        <div class="photo-item-caption">
          <h3>${foto.judul}</h3>
          <p>${foto.keterangan || ""}</p>
        </div>
      `;
      card.addEventListener("click", () => openLightbox(foto));
      galeriGrid.appendChild(card);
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
