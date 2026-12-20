(() => {
  const STORAGE_KEY = "siteLang";
  const DEFAULT_LANG = "id";

  const TITLES = {
    "Kamrillah. S — Portofolio": "Kamrillah. S — Portfolio",
    "Galeri Visual — Kamrillah. S": "Visual Gallery — Kamrillah. S",
    "My Private Inbox — Kamrillah. S": "My Private Inbox — Kamrillah. S"
  };

  const PHRASES = {
    // ===== NAVBAR & NAVIGASI =====
    "Navigasi Utama": "Main Navigation",
    "Buka menu": "Open menu",
    "Profil": "Profile",
    "Tentang": "About",
    "Pendidikan": "Education",
    "Karya": "Works",
    "Kontak": "Contact",
    "Kembali ke Galeri Visual": "Back to Visual Gallery",
    "Pilih Kategori Foto": "Select Photo Category",
    "← Kembali ke Portofolio": "← Back to Portfolio",
    "← Lihat Website": "← View Website",

    // ===== HERO & PROFIL (index.html) =====
    "Halo semuanya!": "Hello everyone!",
    "Mahasiswa Pendidikan Matematika Universitas Sembilanbelas November Kolaka yang memiliki ketertarikan pada fotografi, videografi, dan eksplorasi visual kreatif hanya bermodalkan smartphone.":
      "A Mathematics Education student at Universitas Sembilanbelas November Kolaka with a passion for photography, videography, and creative visual exploration using just a smartphone.",
    "Lihat Karya": "View Works",
    "Hubungi saya": "Contact Me",

    // ===== TENTANG SAYA (index.html) =====
    "Kilas Balik": "Flashback",
    "Tentang Saya": "About Me",
    "Perkenalkan, nama saya Kamrillah. S, akrab disapa Aril atau Beliau. Saat ini saya sedang menempuh studi di Program Studi Pendidikan Matematika, Universitas Sembilanbelas November Kolaka. Di luar rutinitas akademis, saya adalah seorang pecinta fotografi dan videografi yang mengandalkan smartphone sebagai medium utama berkarya.":
      "Hi, my name is Kamrillah. S, commonly known as Aril or Beliau. I am currently pursuing a degree in Mathematics Education at Universitas Sembilanbelas November Kolaka. Beyond academics, I am a photography and videography enthusiast who relies on a smartphone as my primary creative tool.",
    "Bagi saya, keindahan visual tidak selalu menuntut peralatan yang rumit. Melalui lensa sederhana, saya belajar menangkap momen sehari-hari, menonjolkan detail yang sering terlewatkan, dan merangkai cerita visual yang jujur. Keterbatasan alat justru menjadi ruang eksplorasi untuk memaksimalkan kreativitas.":
      "To me, visual beauty doesn't always require complicated gear. Through a simple lens, I learn to capture everyday moments, highlight overlooked details, and craft honest visual stories. Limited equipment becomes a space for exploration to push creativity further.",
    "Melalui karya-karya visual yang saya hasilkan, saya berusaha menangkap cerita sederhana yang sering terlewatkan oleh banyak orang.":
      "Through my visual works, I strive to capture simple stories that are often overlooked by many.",
    "Tahan dan tarik ID Card": "Hold and drag the ID Card",

    // ===== RIWAYAT PENDIDIKAN (index.html) =====
    "Riwayat Pendidikan": "Education History",
    "Sekolah Dasar": "Elementary School",
    "Sekolah Menengah Pertama": "Junior High School",
    "Sekolah Menengah Atas - Jurusan MIPA": "Senior High School - Science Major",
    "Program Studi Pendidikan Matematika (S-1)": "Bachelor of Mathematics Education (S-1)",
    "2024-Sekarang": "2024-Present",

    // ===== GALERI VISUAL (index.html & galeri.html) =====
    "Galeri Visual": "Visual Gallery",
    "Detail": "Details",
    "Memuat Kategori...": "Loading Category...",
    "Eksplorasi keindahan langit malam, hamparan bintang, dan galaksi Bima Sakti yang diabadikan langsung melalui kamera smartphone.":
      "Exploring the beauty of the night sky, starfields, and the Milky Way captured directly through a smartphone camera.",
    "Menangkap ketenangan alam terbuka, detail flora, serta cahaya alami yang berpadu dalam komposisi sederhana penuh makna.":
      "Capturing the serenity of open nature, floral details, and natural light blended into simple yet meaningful compositions.",
    "Rekaman dinamika jalanan, gerak kendaraan, dan momen spontan kehidupan ruang publik dengan pendekatan visual yang jujur.":
      "Documenting street dynamics, moving traffic, and spontaneous moments of public life with an honest visual approach.",
    "Karya monokrom yang menonjolkan permainan kontras, bayangan, tekstur, dan emosi tanpa distraksi warna.":
      "Monochrome works highlighting contrast, shadow, texture, and emotion without the distraction of color.",
    "Kumpulan bidikan eksperimental dan objek-objek tak terduga sehari-hari yang menarik perhatian secara spontan.":
      "A collection of experimental shots and unexpected everyday objects that spontaneously catch the eye.",
    "Perpaduan bidikan visual spontan sehari-hari dengan sentuhan tipografi kreatif yang memperkuat suasana dan cerita foto.":
      "A blend of spontaneous everyday visual shots with creative typography that enhances the mood and story of each photo.",

    // Deskripsi & Caption di js/galeri-data.js
    "Koleksi foto langit malam, hamparan bintang, dan galaksi Bima Sakti yang diabadikan menggunakan kamera smartphone.":
      "A collection of night sky, starfield, and Milky Way photos captured with a smartphone camera.",
    "Menangkap ketenangan alam terbuka, detail flora, serta cahaya alami dalam komposisi sederhana.":
      "Capturing the serenity of open nature, floral details, and natural light in simple compositions.",
    "Rekaman dinamika jalanan, gerak kendaraan, dan momen spontan kehidupan ruang publik.":
      "Documenting street dynamics, moving traffic, and spontaneous moments of public life.",
    "Milky Way di Langit Kolaka": "Milky Way over Kolaka",
    "Milky Way di Langit Gu Timur": "Milky Way over East Gu",
    "Bunga Celosia di Lahan Terbuka": "Celosia Flower in an Open Field",
    "Pemandangan di Tepi Pantai": "Seaside View",
    "Senja di Sudut Jalan": "Dusk at the Street Corner",
    "Rutinitas yang Terlewatkan": "Overlooked Routine",
    "Genggaman dalam Monokrom": "Grip in Monochrome",
    "Detail Iris & Cahaya": "Iris & Light Detail",
    "Terjebak Hujan": "Caught in the Rain",
    "Judul Foto": "Photo Title",
    "Keterangan singkat": "Short caption",

    // ===== KONTAK & MODAL PESAN (index.html) =====
    "Mari Berkolaborasi": "Let's Collaborate",
    "Lihat Beranda": "Back to Home",
    "Terbuka untuk kolaborasi, diskusi fotografi smartphone, pendidikan matematika, penelitian, proyek kreatif lainnya, atau sekedar ingin menyapa?":
      "Open for collaborations, discussions on smartphone photography, mathematics education, research, other creative projects, or just saying hello?",
    "Kirim Pesan": "Send Message",
    "Punya saran, kritik, ide, atau ajakan kolaborasi? Tulis di sini, ya!":
      "Have suggestions, feedback, ideas, or collaboration invites? Drop them here!",
    "Nama (opsional, boleh anonim)": "Name (optional, anonymous welcome)",
    "Kategori Pesan": "Message Category",
    "Saran": "Suggestion",
    "Kritik": "Critique",
    "Kolaborasi": "Collaboration",
    "Sapaan": "Greeting",
    "Lainnya": "Other",
    "Tulis pesanmu di sini...": "Write your message here...",
    "Pesan ini bersifat privat. Hanya akan dibaca oleh pemilik website.":
      "This message is private. It will only be read by the website owner.",
    "Pesan Berhasil Dikirim!": "Message Sent Successfully!",
    "Terima kasih sudah meluangkan waktu untuk memberikan pesan. Pesanmu telah diterima secara privat.":
      "Thank you for taking the time to leave a message. Your message has been received privately.",
    "Tutup": "Close",
    "Mengirim...": "Sending...",
    "Private Inbox Admin": "Admin Private Inbox",
    "Buka Private Inbox Admin": "Open Admin Private Inbox",

    // ===== DASHBOARD ADMIN (inbox.html) =====
    "Khusus pemilik website portofolio Kamrillah. S":
      "For the owner of Kamrillah. S's portfolio website only",
    "Email Admin": "Admin Email",
    "Password": "Password",
    "Caps Lock sedang aktif": "Caps Lock is on",
    "Masuk ke Dashboard": "Sign In to Dashboard",
    "Memeriksa...": "Checking...",
    "Email atau password salah.": "Incorrect email or password.",
    "Belum Dibaca": "Unread",
    "Belum dibaca": "Unread",
    "Kategori": "Categories",
    "Keluar (Logout)": "Sign Out",
    "Kumpulan pesan, saran, kritik, dan ajakan kolaborasi dari pengunjung website.":
      "A collection of messages, suggestions, feedback, and collaboration invites from visitors.",
    "Cari pesan...": "Search messages...",
    "Total Pesan": "Total Messages",
    "Saran / Kritik": "Suggestions / Feedback",
    "Nama": "Name",
    "Pesan": "Message",
    "Waktu": "Time",
    "Aksi": "Actions",
    "Memuat pesan...": "Loading messages...",
    "Belum ada pesan pada filter ini.": "No messages in this filter yet.",
    "Akses ditolak. Pastikan email login sama dengan di Firestore Rules.":
      "Access denied. Make sure your login email matches the Firestore Rules.",
    "Tandai baca": "Mark read",
    "Tandai Dibaca": "Mark as Read",
    "Tandai Belum Dibaca": "Mark as Unread",
    "Hapus": "Delete",
    "Baru saja": "Just now"
  };

  const originalTextMap = new WeakMap();
  const originalAttrMap = new WeakMap();
  const originalTitle = document.title;
  let observer = null;
  let isTranslating = false;

  function getSavedLang() {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  }

  function normalize(str) {
    return str.replace(/\s+/g, " ").trim();
  }

  function translateText(raw, lang) {
    if (lang === "id") return raw;
    const key = normalize(raw);
    if (!key) return raw;

    const translated = PHRASES[key];
    if (!translated) return raw;

    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    return `${lead}${translated}${trail}`;
  }

  function startObserver() {
    if (!observer) return;
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function applyLanguage(lang) {
    if (isTranslating) return;
    isTranslating = true;

    if (observer) observer.disconnect();

    try {
      document.documentElement.lang = lang;

      if (lang === "en" && TITLES[originalTitle]) {
        document.title = TITLES[originalTitle];
      } else {
        document.title = originalTitle;
      }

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
          }
        }
      );

      let node;
      while ((node = walker.nextNode())) {
        if (!originalTextMap.has(node)) {
          originalTextMap.set(node, node.nodeValue);
        }
        const source = originalTextMap.get(node);
        const nextVal = lang === "en" ? translateText(source, "en") : source;
        if (node.nodeValue !== nextVal) {
          node.nodeValue = nextVal;
        }
      }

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
            const nextAttr = lang === "en" ? translateText(saved[attr], "en") : saved[attr];
            if (el.getAttribute(attr) !== nextAttr) {
              el.setAttribute(attr, nextAttr);
            }
          }
        });
      });

      document.querySelectorAll("#langToggleFloat button").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.lang === lang);
      });
    } finally {
      if (observer) {
        observer.takeRecords();
        startObserver();
      }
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
        transition: background-color 0.2s ease, color 0.2s ease;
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

    observer = new MutationObserver(() => {
      if (getSavedLang() === "en" && !isTranslating) {
        applyLanguage("en");
      }
    });

    applyLanguage(getSavedLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();