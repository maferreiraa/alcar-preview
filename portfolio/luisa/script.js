/* Luísa Santana — navegação responsiva e filtro de imóveis. */
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  const menuButton = document.querySelector(".menu-toggle");

  function setMenu(open) {
    if (!nav || !menuButton) return;
    nav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
  }

  menuButton?.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", event => {
    if (nav?.classList.contains("is-open") && !nav.contains(event.target) && !menuButton?.contains(event.target)) setMenu(false);
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 800) setMenu(false); });

  // Os filtros e os controles de carrossel são gerenciados pelo catalogo.js,
  // que conhece a ordem mais recente e também alimenta as páginas Ver todos.
});
