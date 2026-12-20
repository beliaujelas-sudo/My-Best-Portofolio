(() => {
  const STORAGE_KEY = "siteLang";
  const DEFAULT_LANG = "id";

  // Kamus frasa & kata: "Teks asli Bahasa Indonesia": "Terjemahan Bahasa Inggris"
  // Untuk paragraf panjang (misal Tentang Saya), tinggal tambahkan di bagian paling bawah.
  const PHRASES = {
    // Navbar & Navigasi
    "Beranda": "Home",
    "Profil": "Profile",
    "Tentang": "About",
    "Tentang Saya": "About Me",
    "Pendidikan": "Education",
    "Riwayat Pendidikan": "Education History",
    "Galeri": "Gallery",
    "Galeri Visual": "Visual Gallery",
    "Karya": "Works",
    "Kontak": "Contact",
    "Lihat Karya": "View Works",
    "Lihat Beranda": "Back to Home",
    "Lihat Detail": "View Details",
    "Kembali": "Back",
    "Kembali ke Beranda": "Back to Home",
    "Kembali ke Portofolio": "Back to Portfolio",
    "Semua": "All",

    // Kategori Galeri & Teks Umum
    "Fotografi": "Photography",
    "Videografi": "Videography",
    "Pendidikan Matematika": "Mathematics Education",
    "Mahasiswa": "Student",
    "Mari Berkolaborasi": "Let's Collaborate",
    "Tinggalkan Pesan": "Leave a Message",
    "Leave a Message": "Leave a Message",

    // Modal Kirim Pesan
    "Kirim Pesan": "Send Message",
    "Mengirim...": "Sending...",
    "Nama": "Name",
    "Nama Anda": "Your Name",
    "Nama kamu": "Your name",
    "Kategori": "Category",
    "Pilih Kategori": "Select Category",
    "Pesan": "Message",
    "Tulis pesan Anda...": "Write your message...",
    "Tulis pesan di sini...": "Write your message here...",
    "Saran": "Suggestion",
    "Kritik": "Critique",
    "Kolaborasi": "Collaboration",
    "Sapaan": "Greeting",
    "Lainnya": "Other",
    "Tutup": "Close",
    "Batal": "Cancel",
    "Pesan Terkirim!": "Message Sent!",
    "Pesan terkirim": "Message sent",
    "Terima kasih": "Thank you",

    // Halaman Admin (inbox.html)
    "Masuk ke Dashboard": "Sign In to Dashboard",
    "Email Admin": "Admin Email",
    "Password": "Password",
    "Caps Lock sedang aktif": "Caps Lock is on",
    "Total Pesan": "Total Messages",
    "Belum Dibaca": "Unread",
    "Sudah Dibaca": "Read",
    "Cari pesan...": "Search messages...",
    "Hapus": "Delete",
    "Tandai Dibaca": "Mark as Read",
    "Tandai Belum Dibaca": "Mark as Unread",
    "Keluar": "Sign Out",
    "Detail Pesan": "Message Details",
    "Tanggal": "Date",
    "Status": "Status",
    "Aksi": "Actions",
    "Tidak ada pesan": "No messages found",

    // Contoh paragraf panjang (ganti/tambah sesuai kalimat persis di index.html & galeri-data.js)
    // "Kalimat asli persis dari HTML kamu.": "Natural English translation here."
  };

  // Simpan teks asli agar bisa kembali ke Bahasa Indonesia dengan utuh
  const originalTextMap = new WeakMap();
  const originalAttrMap = new WeakMap();
  let isTranslating = false;

  function getSavedLang() {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  }

  function translateText(raw, lang) {
    const trimmed = raw.trim();
    if (!trimmed) return raw;
    if (lang === "id") return raw;

    const translated = PHRASES[trimmed];
    if (!translated) return raw;

    // Pertahankan spasi awal/akhir bawaan HTML
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    return `${lead}${translated}${trail}`;
  }

  function applyLanguage(lang) {
    if (isTranslating) return;
    isTranslating = true;

    try {
      document.documentElement.lang = lang;

      // 1. Terjemahkan semua text node yang cocok
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode(node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            const tag = parent.tagName;
            if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") {
              return NodeFilter.FILTER_REJECT;
            }
            if (parent.closest("#langToggleFloat")) {
              return NodeFilter.FILTER_REJECT;
            }
            return node.nodeValue.trim()
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_REJECT;
          },
        }
      );

      let node;
      while ((node = walker.nextNode())) {
        if (!originalTextMap.has(node)) {
          originalTextMap.set(node, node.nodeValue);
        }
        const source = originalTextMap.get(node);
        node.nodeValue = lang === "en" ? translateText(source, "en") : source;
      }

      // 2. Terjemahkan placeholder, title, dan aria-label
      const attrNames = ["placeholder", "title", "aria-label"];
      document.querySelectorAll("[placeholder], [title], [aria-label]").forEach((el) => {
        if (el.closest("#langToggleFloat")) return;
        let saved = originalAttrMap.get(el);
        if (!saved) {
          saved = {};
          attrNames.forEach((attr) => {
            if (el.hasAttribute(attr)) saved[attr] = el.getAttribute(attr);
          });
          originalAttrMap.set(el, saved);
        }
        attrNames.forEach((attr) => {
          if (saved[attr] !== undefined) {
            el.setAttribute(attr, lang === "en" ? translateText(saved[attr], "en") : saved[attr]);
          }
        });
      });

      // 3. Perbarui tampilan aktif tombol ID | EN
      document.querySelectorAll("#langToggleFloat button").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.lang === lang);
      });
    } finally {
      isTranslating = false;
    }
  }

  function injectStyles() {
    if (document.getElementById("langToggleStyles")) return;
    const style = document.createElement("style");
    style.id = "langToggleStyles";
    style.textContent = `
      .lang-toggle-float {
        position: fixed;
        left: 18px;
        bottom: 18px;
        z-index: 960;
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 4px;
        border-radius: 9999px;
        background: linear-gradient(90deg, rgba(0, 14, 58, 0.88) 0%, rgba(4, 96, 118, 0.88) 100%);
        border: 1.5px solid rgba(255, 255, 255, 0.65);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
      }
      .lang-toggle-float button {
        border: none;
        background: transparent;
        color: rgba(255, 255, 255, 0.72);
        font-family: inherit;
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        padding: 5px 11px;
        border-radius: 9999px;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
      }
      .lang-toggle-float button:hover {
        color: #FFFFFF;
      }
      .lang-toggle-float button.is-active {
        background: #B2C2D2;
        color: #000B33;
      }
      @media (max-width: 720px) {
        .lang-toggle-float {
          left: 12px;
          bottom: 12px;
        }
        .lang-toggle-float button {
          font-size: 0.72rem;
          padding: 5px 9px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function createToggle() {
    if (document.getElementById("langToggleFloat")) return;
    const wrap = document.createElement("div");
    wrap.id = "langToggleFloat";
    wrap.className = "lang-toggle-float";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Language Switcher");
    wrap.innerHTML = `
      <button type="button" data-lang="id">ID</button>
      <button type="button" data-lang="en">EN</button>
    `;

    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-lang]");
      if (!btn) return;
      const nextLang = btn.dataset.lang;
      localStorage.setItem(STORAGE_KEY, nextLang);
      applyLanguage(nextLang);
    });

    document.body.appendChild(wrap);
  }

  function init() {
    injectStyles();
    createToggle();

    const currentLang = getSavedLang();
    applyLanguage(currentLang);

    // Pantau perubahan konten dinamis (misal data galeri & tabel inbox Firestore)
    const observer = new MutationObserver(() => {
      if (getSavedLang() === "en" && !isTranslating) {
        applyLanguage("en");
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();