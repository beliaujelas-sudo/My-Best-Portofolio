import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { db } from "./firebase-config.js";

const openBtn = document.getElementById("openMessageModal");
const modal = document.getElementById("messageModal");
const closeBtn = document.getElementById("closeMessageModal");
const successCloseBtn = document.getElementById("successCloseBtn");

const formView = document.getElementById("msgFormView");
const successView = document.getElementById("msgSuccessView");
const form = document.getElementById("contactMessageForm");
const submitBtn = document.getElementById("msgSubmitBtn");
const errorEl = document.getElementById("msgError");

const namaInput = document.getElementById("msgNama");
const kategoriInput = document.getElementById("msgKategori");
const pesanInput = document.getElementById("msgPesan");

function openModal() {
  if (!modal) return;
  formView.hidden = false;
  successView.hidden = true;
  errorEl.textContent = "";
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

openBtn?.addEventListener("click", openModal);
closeBtn?.addEventListener("click", closeModal);
successCloseBtn?.addEventListener("click", closeModal);

modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal?.classList.contains("is-open")) {
    closeModal();
  }
});

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const nama = (namaInput.value || "").trim() || "Anonymous";
  const kategori = kategoriInput.value;
  const pesan = (pesanInput.value || "").trim();

  if (!kategori) {
    errorEl.textContent = "Pilih kategori pesan terlebih dahulu.";
    return;
  }

  if (!pesan) {
    errorEl.textContent = "Isi pesan tidak boleh kosong.";
    return;
  }

  // 1. Anti-bot Honeypot (harus di ATAS sebelum kirim ke Firebase)
  const trapField = document.getElementById("msgWebsite");
  if (trapField && trapField.value.trim() !== "") {
    form.reset();
    formView.hidden = true;
    successView.hidden = false;
    return;
  }

  // 2. Cooldown 30 detik (harus di ATAS sebelum kirim ke Firebase)
  const COOLDOWN_MS = 30 * 1000;
  const lastSent = Number(localStorage.getItem("lastMsgSentAt") || 0);
  const waitMs = COOLDOWN_MS - (Date.now() - lastSent);
  if (waitMs > 0) {
    errorEl.textContent = `Tunggu ${Math.ceil(waitMs / 1000)} detik sebelum mengirim pesan lagi.`;
    return;
  }

  submitBtn.disabled = true;
  const originalText = submitBtn.querySelector("span").textContent;
  submitBtn.querySelector("span").textContent = "Mengirim...";

  try {
    await addDoc(collection(db, "messages"), {
      nama,
      kategori,
      pesan,
      dibaca: false,
      createdAt: serverTimestamp()
    });

    localStorage.setItem("lastMsgSentAt", String(Date.now()));

    form.reset();
    formView.hidden = true;
    successView.hidden = false;
  } catch (err) {
    console.error("Gagal mengirim pesan:", err);
    errorEl.textContent = "Pesan gagal dikirim. Coba periksa koneksi lalu ulangi.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector("span").textContent = originalText;
  }
});