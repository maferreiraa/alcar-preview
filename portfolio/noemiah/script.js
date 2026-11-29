/* MFX Creativee — prévia isolada de portfólio.
   Sem analytics, endpoints de inscrição, webhooks ou links de pagamento. */
document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.getElementById("demoModal");
  const dialogText = document.getElementById("demoModalText");
  document.addEventListener("click", (event) => {
    const action = event.target.closest("[data-preview-action]");
    if (action) {
      event.preventDefault();
      const ticket = (action.dataset.ticket || "").toUpperCase();
      if (dialogText) dialogText.textContent =
        (ticket ? "O ingresso " + ticket + " foi uma oferta da edição de junho de 2026. " : "") +
        "Esta é uma prévia de portfólio. Não há venda, inscrição ou coleta de dados neste ambiente.";
      dialog?.showModal();
      return;
    }
    const video = event.target.closest(".youtube-lazy");
    if (!video) return;
    const id = video.dataset.youtubeId;
    if (!/^[a-zA-Z0-9_-]{11}$/.test(id || "")) return;
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0";
    iframe.title = video.getAttribute("aria-label") || "Vídeo do YouTube";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    video.replaceWith(iframe);
  });
  document.getElementById("demoModalClose")?.addEventListener("click", () => dialog?.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});
