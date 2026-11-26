const menuToggle = document.querySelector(".menu-toggle");
const navContainer = document.querySelector(".nav-container");
const navLinks = document.querySelector("#menu-principal");

function setMenuOpen(isOpen) {
  if (!menuToggle || !navContainer) return;

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
  );
  navContainer.classList.toggle("menu-open", isOpen);
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

navLinks?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuToggle?.getAttribute("aria-expanded") === "true"
  ) {
    setMenuOpen(false);
    menuToggle?.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    setMenuOpen(false);
  }
});

document.addEventListener("click", (event) => {
  if (navContainer && !navContainer.contains(event.target)) {
    setMenuOpen(false);
  }
});

const form = document.querySelector(".form-container");
const formStatus = document.querySelector("#form-status");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!(formStatus instanceof HTMLParagraphElement)) return;

  formStatus.textContent =
    "Dados validados. Este site é um protótipo e não envia nem armazena sua inscrição.";
  formStatus.hidden = false;
});

form?.addEventListener("reset", () => {
  if (formStatus instanceof HTMLParagraphElement) {
    formStatus.hidden = true;
    formStatus.textContent = "";
  }
});
