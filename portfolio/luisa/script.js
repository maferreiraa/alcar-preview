/* Luísa Santana — navegação, filtros e modais de demonstração. */
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  const menuButton = document.querySelector(".menu-toggle");
  const dialog = document.getElementById("detailDialog");
  const detailTitle = document.getElementById("detailTitle");
  const detailText = document.getElementById("detailText");
  let lastFocus = null;

  const content = {
    casarao: {
      title: "O casarão das janelas verdes",
      description: "Um conceito editorial para apresentar propriedades com fachada marcante, detalhes de época e presença arquitetônica. A imagem é ilustrativa e não corresponde a um anúncio imobiliário ativo."
    },
    taco: {
      title: "Taco, brisa e silêncio",
      description: "Um conceito de apresentação para apartamentos com memória, texturas originais e luz natural. Não representa uma unidade disponível, metragem ou condição comercial verificada."
    },
    cobogos: {
      title: "A casa dos cobogós",
      description: "Um exercício de narrativa visual inspirado no diálogo entre arquitetura brasileira, sombra e ventilação. A fotografia é ilustrativa e este card não corresponde a um imóvel anunciado."
    },
    contato: {
      title: "Uma experiência de contato, sem envio de dados.",
      description: "Em um projeto comercial, este botão poderia abrir um canal de atendimento autorizado ou um formulário integrado. Nesta prévia de portfólio, nenhum contato real é iniciado e nenhum dado pessoal é coletado."
    }
  };

  function setMenu(open) {
    if (!nav || !menuButton) return;
    nav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
  }
  menuButton?.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", event => {
    if (nav?.classList.contains("is-open") && !nav.contains(event.target) && !menuButton.contains(event.target)) {
      setMenu(false);
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) setMenu(false);
  });

  function openDialog(key, source) {
    if (!dialog || !detailTitle || !detailText || !content[key]) return;
    detailTitle.textContent = content[key].title;
    detailText.textContent = content[key].description;
    lastFocus = source;
    dialog.showModal();
    dialog.querySelector("[data-close-dialog]")?.focus();
  }
  document.querySelectorAll("[data-property]").forEach(button => {
    button.addEventListener("click", () => openDialog(button.dataset.property, button));
  });
  document.querySelectorAll("[data-demo-contact]").forEach(button => {
    button.addEventListener("click", () => openDialog("contato", button));
  });
  dialog?.querySelectorAll("[data-close-dialog]").forEach(button => {
    button.addEventListener("click", () => dialog.close());
  });
  dialog?.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener("close", () => lastFocus?.focus());

  const filterButtons = document.querySelectorAll("[data-filter]");
  // Cartões são atualizados assincronamente pelo catálogo CMS; consultar no clique.
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll(".property-card[data-category]").forEach(card => {
        card.hidden = selected !== "todos" && card.dataset.category !== selected;
      });
    });
  });

  const player = document.getElementById("filmPlayer");
  const trigger = player?.querySelector("[data-youtube-id]");
  trigger?.addEventListener("click", () => {
    const videoId = trigger.dataset.youtubeId;
    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId || "")) return;
    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=1&playsinline=1&rel=0";
    frame.title = "Vídeo de referência da versão original — Luísa Santana";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    trigger.replaceWith(frame);
  });
});
