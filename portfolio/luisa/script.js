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

  // No mobile, navegadores podem interromper uma rolagem suave longa.
  // "Voltar ao topo" salta diretamente à posição 0, sem parar em outra seção.
  document.querySelectorAll("[data-back-to-top]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      setMenu(false);

      const root = document.documentElement;
      const priorBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";

      // Rolagem imediata: evita interrupções em saltos longos no navegador móvel.
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (window.scrollY > 0) window.scrollTo(0, 0);

      // Devolve o comportamento suave aos demais links internos.
      requestAnimationFrame(() => {
        root.style.scrollBehavior = priorBehavior;
      });
    });
  });

  // Os filtros e os controles de carrossel são gerenciados pelo catalogo.js,
  // que conhece a ordem mais recente e também alimenta as páginas Ver todos.
});
