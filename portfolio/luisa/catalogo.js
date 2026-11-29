/* Luísa Santana: vitrine dinâmica, sliders responsivos e listagens completas.
   O CMS adiciona os registros novos ao fim do JSON; a ordem de leitura é invertida
   para que a publicação mais nova entre na primeira posição da vitrine.
   Somente publicado === true aparece nas páginas públicas. */
(() => {
  "use strict";
  const base = document.body.dataset.catalogRoot || "";
  const byId = (id) => document.getElementById(id);

  function node(tag, cls, content) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (content !== undefined && content !== null) el.textContent = String(content);
    return el;
  }

  function imageUrl(item) {
    const raw = String(item.imagem_upload || item.imagem_url || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(raw, window.location.href);
      if (url.protocol === "https:" || (url.protocol === "http:" && url.hostname === window.location.hostname)) return url.href;
    } catch (_) { /* Imagem não configurada */ }
    return "";
  }

  function published(data) {
    if (!Array.isArray(data)) return [];
    return data.filter(item => item && item.publicado === true &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(item.id || ""))).reverse();
  }

  function propertyCard(item, index, total) {
    const card = node("article", "property-card");
    card.dataset.category = item.categoria === "apartamento" ? "apartamento" : "casa";
    const cover = node("div", "property-image");
    const image = node("img");
    const src = imageUrl(item);
    if (src) {
      image.src = src;
      image.alt = item.demonstrativo ? "Imagem ilustrativa de " + item.titulo : "Imagem do imóvel " + item.titulo;
      image.loading = "lazy";
      image.decoding = "async";
      cover.append(image);
    }
    cover.append(node("span", "property-index", String(index + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0")));
    const details = node("div", "property-info");
    details.append(
      node("p", "property-type", (item.categoria === "apartamento" ? "APARTAMENTO" : "CASA") + (item.demonstrativo ? " · INSPIRAÇÃO" : "")),
      node("h3", null, item.titulo || "Imóvel"),
      node("p", null, item.resumo || "")
    );
    const link = node("a", "text-button", "Conhecer o espaço ↗");
    link.href = base + "imovel/?id=" + encodeURIComponent(item.id);
    details.append(link);
    card.append(cover, details);
    return card;
  }

  function articleCard(item) {
    const card = node("article", "journal-card");
    const src = imageUrl(item);
    if (src) {
      const cover = node("div", "journal-cover");
      const image = node("img");
      image.src = src;
      image.alt = item.demonstrativo ? "Imagem ilustrativa para a matéria " + item.titulo : "Imagem de capa da matéria " + item.titulo;
      image.loading = "lazy";
      image.decoding = "async";
      cover.append(image);
      card.append(cover);
    }
    const details = node("div", "journal-card-body");
    details.append(
      node("span", null, String(item.categoria || "Editorial").toUpperCase()),
      node("h3", null, item.titulo || "Matéria"),
      node("p", null, item.resumo || "")
    );
    const link = node("a", "journal-link", "Ler matéria ↗");
    link.href = base + "materia/?id=" + encodeURIComponent(item.id);
    details.append(link);
    card.append(details);
    return card;
  }

  const hasCarousel = (track) => track.classList.contains("carousel-track");
  function perPage() {
    return window.matchMedia("(max-width: 800px)").matches ? 1 : 3;
  }

  function createSlider(track) {
    const section = track.closest("[data-carousel-section]");
    const back = section?.querySelector("[data-slide-prev]");
    const next = section?.querySelector("[data-slide-next]");
    const indicator = section?.querySelector("[data-slide-status]");
    let raf = 0;

    function visibleNodes() {
      return Array.from(track.children).filter(child => child.matches(".property-card, .journal-card"));
    }

    function refresh() {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        raf = 0;
        const slides = visibleNodes();
        const count = slides.length;
        const page = perPage();
        const maxStart = Math.max(0, count - page);
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, track.scrollLeft / maxScroll)) : 0;
        const start = Math.round(progress * maxStart);
        const hasPages = count > page;
        if (back) { back.disabled = !hasPages || track.scrollLeft <= 2; back.hidden = !hasPages; }
        if (next) { next.disabled = !hasPages || track.scrollLeft >= maxScroll - 2; next.hidden = !hasPages; }
        if (indicator) {
          indicator.textContent = count ? (start + 1) + "–" + Math.min(count, start + page) + " de " + count : "Nenhum conteúdo publicado";
          indicator.hidden = !hasPages;
        }
      });
    }

    function move(direction) {
      const items = visibleNodes();
      if (!items.length) return;
      const windowSize = perPage();
      const distance = items[0].getBoundingClientRect().width +
        (parseFloat(getComputedStyle(track).columnGap) || 0);
      track.scrollBy({ left: direction * windowSize * distance, behavior: "smooth" });
    }
    back?.addEventListener("click", () => move(-1));
    next?.addEventListener("click", () => move(1));
    track.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("resize", refresh, { passive: true });
    track.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        move(e.key === "ArrowRight" ? 1 : -1);
      }
    });
    refresh();
    return refresh;
  }

  function applyFilter(track, all, selected, update) {
    const filtered = selected === "todos" ? all : all.filter(item =>
      (item.categoria === "apartamento" ? "apartamento" : "casa") === selected);
    track.replaceChildren(...(filtered.length
      ? filtered.map((item, i) => propertyCard(item, i, filtered.length))
      : [node("p", "catalog-empty", "Não há imóveis publicados nesta categoria.")]));
    track.scrollLeft = 0;
    if (update) update();
  }

  function updateCounts(data) {
    const counts = {
      todos: data.length,
      casa: data.filter(item => item.categoria !== "apartamento").length,
      apartamento: data.filter(item => item.categoria === "apartamento").length
    };
    document.querySelectorAll("[data-filter]").forEach(button => {
      const count = button.querySelector("span");
      if (count) count.textContent = String(counts[button.dataset.filter] || 0).padStart(2, "0");
    });
  }

  function bindFilters(track, data, refresh) {
    const buttons = document.querySelectorAll("[data-filter]");
    if (!buttons.length) {
      applyFilter(track, data, "todos", refresh);
      return;
    }
    updateCounts(data);
    let selected = "todos";
    buttons.forEach(button => {
      button.addEventListener("click", () => {
        selected = button.dataset.filter;
        buttons.forEach(x => {
          const active = x === button;
          x.classList.toggle("is-active", active);
          x.setAttribute("aria-pressed", String(active));
        });
        applyFilter(track, data, selected, refresh);
      });
    });
    applyFilter(track, data, selected, refresh);
  }

  function load(track) {
    const kind = track.dataset.catalog;
    if (kind !== "imoveis" && kind !== "materias") return;
    const update = hasCarousel(track) ? createSlider(track) : null;
    const path = base + "content/" + kind + ".json";
    fetch(path, { cache: "no-store" })
      .then(res => { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); })
      .then(data => {
        const all = published(data);
        if (kind === "imoveis") bindFilters(track, all, update);
        else {
          track.replaceChildren(...(all.length
            ? all.map(articleCard)
            : [node("p", "catalog-empty", "Nenhuma matéria publicada no momento.")]));
          track.scrollLeft = 0;
          if (update) update();
        }
        const countEl = byId(kind === "imoveis" ? "allPropertiesCount" : "allArticlesCount");
        if (countEl) countEl.textContent = all.length === 1 ? "1 publicação" : all.length + " publicações";
      })
      .catch(err => {
        console.warn("Não foi possível carregar o catálogo.", err);
        track.replaceChildren(node("p", "catalog-empty", "Não foi possível carregar os conteúdos agora. Tente atualizar a página."));
        if (update) update();
      });
  }

  document.querySelectorAll("[data-catalog]").forEach(load);
})();