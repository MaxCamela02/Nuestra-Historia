// CONTADOR
const counter = document.getElementById("time-counter");
const startDate = new Date(2025, 11, 3);

function updateCounter() {
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  counter.textContent =
    `${days} días, ${hours} horas, ${minutes} minutos y ${seconds} segundos 💕`;
}

updateCounter();
setInterval(updateCounter, 1000);

// MÚSICA
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
let playing = false;

musicBtn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    musicBtn.textContent = "⏸️";
  } else {
    music.pause();
    musicBtn.textContent = "💝";
  }
  playing = !playing;
});

// GALERÍA
const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach(item => {
  item.addEventListener("click", () => {
    if (item.classList.contains("active")) {
      item.classList.remove("active");
      return;
    }
    galleryItems.forEach(el => el.classList.remove("active"));
    item.classList.add("active");
  });
});

// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

function toggleCard(card){
  card.classList.toggle("active");
}
