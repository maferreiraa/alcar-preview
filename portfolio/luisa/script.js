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

  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      // Cards are rendered asynchronously by the CMS catalogue.
      document.querySelectorAll(".property-card[data-category]").forEach(card => {
        card.hidden = selected !== "todos" && card.dataset.category !== selected;
      });
    });
  });
});