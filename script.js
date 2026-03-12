const btnDe = document.getElementById("btn-de");
const btnRu = document.getElementById("btn-ru");
let currentLang = localStorage.getItem("lang") || "de";

function updateLanguage(lang) {
  document.querySelectorAll("[data-de]").forEach((el) => {
    el.innerText = el.getAttribute(`data-${lang}`);
  });

  if (lang === "de") {
    btnDe.classList.add("bg-yellow-400", "text-black", "shadow-sm");
    btnDe.classList.remove("text-gray-500", "dark:text-gray-400");
    btnRu.classList.remove("bg-yellow-400", "text-black", "shadow-sm");
    btnRu.classList.add("text-gray-500", "dark:text-gray-400");
  } else {
    btnRu.classList.add("bg-yellow-400", "text-black", "shadow-sm");
    btnRu.classList.remove("text-gray-500", "dark:text-gray-400");
    btnDe.classList.remove("bg-yellow-400", "text-black", "shadow-sm");
    btnDe.classList.add("text-gray-500", "dark:text-gray-400");
  }

  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
}

btnDe.addEventListener("click", () => updateLanguage("de"));
btnRu.addEventListener("click", () => updateLanguage("ru"));
updateLanguage(currentLang);

const themeToggle = document.getElementById("theme-toggle");
if (
  localStorage.theme === "dark" ||
  (!("theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  document.documentElement.classList.add("dark");
}

themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  html.classList.toggle("dark");
  localStorage.theme = html.classList.contains("dark") ? "dark" : "light";
});

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const overlay = document.getElementById("menu-overlay");

function openMenu() {
  mobileMenu.classList.remove("translate-y-[-100%]");
  overlay.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  menuBtn.textContent = "✖";
}

function closeMenu() {
  mobileMenu.classList.add("translate-y-[-100%]");
  overlay.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
  menuBtn.textContent = "☰";
}

menuBtn.addEventListener("click", () => {
  const isOpen = !mobileMenu.classList.contains("translate-y-[-100%]");
  isOpen ? closeMenu() : openMenu();
});

overlay.addEventListener("click", closeMenu);
mobileMenu
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
