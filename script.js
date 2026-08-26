const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const surpriseBtn = document.getElementById("surpriseBtn");
const modal = document.getElementById("surpriseModal");
const closeModal = document.getElementById("closeModal");
const modalDone = document.getElementById("modalDone");
const quoteBtn = document.getElementById("quoteBtn");
const randomQuote = document.getElementById("randomQuote");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

function openModal() {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function hideModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

surpriseBtn.addEventListener("click", openModal);
closeModal.addEventListener("click", hideModal);
modalDone.addEventListener("click", hideModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) hideModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideModal();
});

const extraQuotes = [
  "Gulab Jamun, please stop being this cute. I'm trying to behave like a normal best friend.",
  "You're 50% sweetness, 50% chaos and 100% impossible to ignore.",
  "If I earned one rupee every time you made me smile, I'd still spend it all on Gulab Jamun.",
  "You have a talent for turning ordinary conversations into my favourite part of the day.",
  "Dear Pink Pandhi: your cuteness has officially exceeded the daily recommended limit.",
  "Best-friend privileges include unlimited teasing, emergency compliments and permanent VIP status.",
  "I don't need a lucky charm. I already have you — although you're considerably more dramatic.",
  "Some friendships are rare. Ours is rare, ridiculous and ridiculously precious.",
  "You are the plot twist I didn't know my everyday life needed.",
  "Reminder: drink water, smile more, and continue being my favourite nuisance."
];

quoteBtn.addEventListener("click", () => {
  const next = extraQuotes[Math.floor(Math.random() * extraQuotes.length)];
  randomQuote.style.opacity = "0";
  setTimeout(() => {
    randomQuote.textContent = `“${next}”`;
    randomQuote.style.opacity = "1";
  }, 160);
});

randomQuote.style.transition = "opacity .16s ease";

document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.style.background = "#ffe7ee";
    img.alt = "Bestie photo";
  });
});
