// script.js
const params = new URLSearchParams(window.location.search);
const guest = params.get("to");
if (guest) {
  document.getElementById("guestName").textContent = guest;
}

const audio = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function openInvitation() {
  document.getElementById("cover").style.display = "none";
  document.getElementById("content").classList.remove("content-hidden");
  musicBtn.classList.remove("hidden");
  audio.play().catch(() => {});
}

function toggleMusic() {
  if (audio.paused) {
    audio.play().catch(() => {});
    musicBtn.textContent = "🎵";
  } else {
    audio.pause();
    musicBtn.textContent = "🔇";
  }
}

// Hitung mundur: Minggu, 27 Desember 2026 pukul 19.00 WITA (UTC+8)
const targetDate = new Date("2026-12-27T19:00:00+08:00").getTime();
const countdownEl = document.getElementById("countdown");

setInterval(() => {
  const diff = targetDate - Date.now();
  if (diff <= 0) {
    countdownEl.textContent = "Acara sedang berlangsung / telah selesai";
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  countdownEl.textContent = `${days} Hari ${hours} Jam ${mins} Menit ${secs} Detik`;
}, 1000);

