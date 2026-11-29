/**
 * Ajuste de rótulo de interface para o MVP Luísa Imóveis.
 *
 * Neste site, o CMS opera no fluxo simples: "Guardar/Salvar" grava no
 * ramo main, e o GitHub Pages publica automaticamente após o deploy.
 * Este código muda APENAS o texto visível do botão do editor, sem
 * interceptar o clique, alterar os dados nem ignorar validações.
 * O booleano "Publicar no site" continua controlando visibilidade.
 *
 * A interface pertence ao Sveltia CMS e sua estrutura pode mudar
 * em versões futuras. Conservar a ação nativa é intencional.
 */
(() => {
  "use strict";

  const nativeLabels = new Set(["Guardar", "Salvar", "Save"]);
  const publicationLabel = "Publicar";
  let scheduled = false;

  function relabel() {
    scheduled = false;

    // Não alterar botões de login, preferências ou outras telas do CMS.
    const route = window.location.hash;
    if (!/^#\/collections\/(?:imoveis|materias)\/(?:new|entries\/)/.test(route)) return;

    document.querySelectorAll("button").forEach(button => {
      if (!nativeLabels.has(button.textContent.trim())) return;

      // Preservar ícones e elementos da biblioteca do CMS.
      const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (nativeLabels.has(node.nodeValue.trim())) {
          node.nodeValue = node.nodeValue.replace(/Guardar|Salvar|Save/, publicationLabel);
          break;
        }
      }

      for (const attr of ["aria-label", "title"]) {
        if (nativeLabels.has(button.getAttribute(attr))) button.setAttribute(attr, publicationLabel);
      }
    });
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(relabel);
  }

  function start() {
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, {subtree:true,childList:true,characterData:true});
    window.addEventListener("hashchange", schedule);
    schedule();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
})();