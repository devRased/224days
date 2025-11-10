// ===== THEME TOGGLE =====
const toggleBtn = document.createElement("button");
toggleBtn.className = "theme-toggle";
toggleBtn.innerHTML = "🌙";
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkMode = document.body.classList.contains("dark");
  toggleBtn.innerHTML = darkMode ? "☀️" : "🌙";
  localStorage.setItem("theme", darkMode ? "dark" : "light");
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.innerHTML = "☀️";
}

// ===== TYPING EFFECT =====
const typedName = document.getElementById("typed-name");
const text = "Md Rasedul Islam";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    typedName.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}
typeEffect();

// ===== SCROLL ANIMATIONS =====
const elements = document.querySelectorAll("[data-animate]");
function handleScroll() {
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", handleScroll);
handleScroll();

// ===== DYNAMIC YEAR =====
document.getElementById("year").textContent = new Date().getFullYear();
