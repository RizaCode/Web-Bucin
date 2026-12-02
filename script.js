// Personal settings — ubah bagian ini jika ingin menyesuaikan website.
const CONFIG = {
  anniversary: "2026-10-30T00:00:00",
  secretCode: "30102026",
  whatsappNumber: "6285714930502",
  senderName: "Sulung",
  partnerName: "Aurelia Xaviera Jann"
};

const $ = (selector) => document.querySelector(selector);
const lockScreen = $("#lockScreen");
const mainContent = $("#mainContent");
const lockError = $("#lockError");
const musicToggle = $("#musicToggle");
let audioContext = null;
let musicTimer = null;
let noteIndex = 0;
let musicPlaying = false;

function normalizeDate(value) {
  return String(value || "").replace(/\D/g, "");
}

function unlock() {
  const answer = normalizeDate($("#secretAnswer").value);
  if (answer !== CONFIG.secretCode) {
    lockError.textContent = "Hmm, belum tepat. Petunjuknya: 30 Oktober 2026 ♡";
    $("#secretAnswer").classList.add("shake");
    setTimeout(() => $("#secretAnswer").classList.remove("shake"), 450);
    return;
  }
  lockScreen.classList.add("unlocking");
  setTimeout(() => {
    lockScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    musicToggle.classList.remove("hidden");
    document.body.classList.add("unlocked");
    startCounter();
    observeReveals();
    showToast("Selamat datang di ruang kecilmu, Aurelia ♡");
  }, 500);
}
$("#unlockBtn").addEventListener("click", unlock);
$("#secretAnswer").addEventListener("keydown", e => { if (e.key === "Enter") unlock(); });

function diffCalendar(start, end) {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();
  if (days < 0) {
    months--;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }
  if (months < 0) { years--; months += 12; }
  const anchor = new Date(start);
  anchor.setFullYear(anchor.getFullYear() + years);
  anchor.setMonth(anchor.getMonth() + months);
  anchor.setDate(anchor.getDate() + days);
  let remainder = Math.max(0, end - anchor);
  const hours = Math.floor(remainder / 3600000); remainder %= 3600000;
  const minutes = Math.floor(remainder / 60000); remainder %= 60000;
  const seconds = Math.floor(remainder / 1000);
  return {years, months, days, hours, minutes, seconds};
}
function startCounter() {
  const start = new Date(CONFIG.anniversary);
  const update = () => {
    const now = new Date();
    if (now < start) {
      const diff = start - now;
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor(diff % 86400000 / 3600000);
      const minutes = Math.floor(diff % 3600000 / 60000);
      const seconds = Math.floor(diff % 60000 / 1000);
      $("#years").textContent = "—"; $("#months").textContent = "—";
      $("#days").textContent = days; $("#hours").textContent = hours;
      $("#minutes").textContent = minutes; $("#seconds").textContent = seconds;
      $(".counter-note").textContent = "Menuju hari yang kita pilih untuk menjadi awal cerita. ♡";
      return;
    }
    const t = diffCalendar(start, now);
    Object.entries(t).forEach(([key, value]) => { $("#" + key).textContent = value; });
  };
  update(); setInterval(update, 1000);
}

function observeReveals() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("visible")); return; }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, {threshold: .12});
  items.forEach(el => observer.observe(el));
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2800);
}

const memoryCards = document.querySelectorAll(".memory-card");
memoryCards.forEach(card => card.addEventListener("click", () => {
  $("#modalTitle").textContent = card.dataset.title;
  $("#modalStory").textContent = card.dataset.story;
  $("#memoryModal").classList.add("show");
}));
function closeMemory() { $("#memoryModal").classList.remove("show"); }
$("#closeModal").addEventListener("click", closeMemory);
$("#memoryModal").addEventListener("click", e => { if (e.target.id === "memoryModal") closeMemory(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMemory(); });

$("#envelope").addEventListener("click", () => {
  const envelope = $("#envelope");
  const content = $("#letterContent");
  const opening = !envelope.classList.contains("open");
  envelope.classList.toggle("open", opening);
  if (opening) {
    setTimeout(() => {
      content.classList.add("show");
      content.scrollIntoView({behavior:"smooth", block:"center"});
    }, 650);
  } else content.classList.remove("show");
});

const reasons = [
  "Karena kamu punya cara sendiri untuk membuat hal biasa terasa istimewa.",
  "Karena menjadi dirimu sendiri sudah lebih dari cukup untuk membuatmu berharga.",
  "Karena obrolan sederhana denganmu bisa jadi bagian terbaik dari hariku.",
  "Karena aku suka caramu melihat dunia, bahkan dari hal-hal kecil.",
  "Karena kamu mengingatkanku bahwa rasa nyaman bisa ditemukan dalam seseorang.",
  "Karena senyummu pantas mendapat banyak alasan untuk tetap ada.",
  "Karena aku ingin mengenal lebih banyak versi dirimu, bukan cuma yang sedang bahagia.",
  "Karena bersamamu, aku ingin belajar jadi seseorang yang lebih baik.",
  "Karena kamu bukan seseorang yang harus sempurna agar layak dicintai.",
  "Karena dari sekian banyak hal di dunia, aku bersyukur bisa mengenal kamu."
];
$("#reasonBtn").addEventListener("click", () => {
  const previous = $("#reasonText").dataset.last;
  let choice;
  do { choice = reasons[Math.floor(Math.random() * reasons.length)]; } while (choice === previous);
  $("#reasonText").dataset.last = choice;
  $("#reasonText").textContent = choice;
  $("#reasonText").animate([{opacity:0, transform:"translateY(8px)"},{opacity:1, transform:"translateY(0)"}], {duration:450, easing:"ease-out"});
  burstHearts();
});
function burstHearts() {
  const symbols = ["♡","♥","✧","✿"];
  for (let i=0;i<18;i++) {
    const heart = document.createElement("span");
    heart.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    heart.style.cssText = `position:fixed;left:${45+Math.random()*10}%;top:${55+Math.random()*10}%;z-index:80;pointer-events:none;color:${Math.random()>.5?"#c47d88":"#d8a58e"};font-size:${12+Math.random()*18}px;`;
    document.body.appendChild(heart);
    const dx = (Math.random()-.5)*260, dy = -80-Math.random()*220;
    heart.animate([{transform:"translate(0,0) scale(.5)",opacity:1},{transform:`translate(${dx}px,${dy}px) scale(1.3)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.1,.7,.2,1)"});
    setTimeout(()=>heart.remove(),1500);
  }
}

document.querySelectorAll(".claim-btn").forEach(button => {
  const key = "claimed_" + button.dataset.voucher;
  if (localStorage.getItem(key) === "yes") markClaimed(button);
  button.addEventListener("click", () => {
    if (button.classList.contains("used")) return;
    const voucher = button.dataset.voucher;
    const message = `Hai Sulung! Aku, Aurelia, mau klaim ${voucher} dari website bucin kita. Jangan lupa ditepati yaa ♡`;
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    localStorage.setItem(key, "yes");
    markClaimed(button);
    window.open(url, "_blank", "noopener,noreferrer");
    showToast("Kupon ditandai terpakai. WhatsApp sedang dibuka ♡");
  });
});
function markClaimed(button) {
  button.classList.add("used");
  button.textContent = "✓ Terpakai";
  button.setAttribute("aria-label", button.dataset.voucher + " sudah terpakai");
}

// Soft ambient music generated in-browser (no external audio file / copyright dependency).
// A gentle sequence of sine-wave notes; browser audio starts only after user interaction.
const melody = [523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5,880,783.99,659.25,587.33];
function playNote(freq, duration=1.6) {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const now = audioContext.currentTime;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();
  osc.type = "sine"; osc.frequency.setValueAtTime(freq, now);
  filter.type = "lowpass"; filter.frequency.value = 1800;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(.055, now + .08);
  gain.gain.exponentialRampToValueAtTime(.001, now + duration);
  osc.connect(filter); filter.connect(gain); gain.connect(audioContext.destination);
  osc.start(now); osc.stop(now + duration + .05);
}
function startMusic() {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === "suspended") audioContext.resume();
  musicPlaying = true;
  musicToggle.classList.add("playing");
  musicToggle.setAttribute("aria-label","Jeda musik latar");
  playNote(melody[noteIndex++ % melody.length]);
  musicTimer = setInterval(() => playNote(melody[noteIndex++ % melody.length]), 720);
}
function stopMusic() {
  musicPlaying = false;
  clearInterval(musicTimer);
  musicToggle.classList.remove("playing");
  musicToggle.setAttribute("aria-label","Putar musik latar");
}
musicToggle.addEventListener("click", () => musicPlaying ? stopMusic() : startMusic());

// Falling petals
function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > .5 ? "✿" : "♡";
  petal.style.left = Math.random()*100 + "vw";
  petal.style.setProperty("--drift", (Math.random()*160-80) + "px");
  petal.style.animationDuration = (9+Math.random()*9) + "s";
  petal.style.fontSize = (9+Math.random()*10) + "px";
  $("#petals").appendChild(petal);
  setTimeout(()=>petal.remove(),19000);
}
setInterval(createPetal, 950);
for(let i=0;i<8;i++) setTimeout(createPetal, i*350);
