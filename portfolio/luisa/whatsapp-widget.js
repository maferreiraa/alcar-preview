(() => {
  "use strict";
  const cfg = window.LUISA_PUBLIC_CONFIG || {};
  const number = String(cfg.whatsappNumber || "").replace(/\D/g,"");
  const authorized = /^55[1-9]\d{10,11}$/.test(number);

  const buttons = document.querySelectorAll("[data-whatsapp-contact]");
  if (!buttons.length) return;

  function infoDialog() {
    let dialog = document.getElementById("whatsappPreviewInfo");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "whatsappPreviewInfo";
      dialog.className = "wa-info-dialog";
      const inner = document.createElement("div");
      inner.className = "wa-info-inner";
      const title = document.createElement("h2");
      title.textContent = "WhatsApp indisponível no momento";
      const copy = document.createElement("p");
      copy.textContent = "O contato direto por WhatsApp estará disponível em breve. Por enquanto, nenhuma conversa é iniciada por este botão.";
      const close = document.createElement("button");
      close.type = "button";
      close.textContent = "Entendi";
      close.className = "button button-dark";
      close.addEventListener("click", () => dialog.close());
      inner.append(title,copy,close);
      dialog.append(inner);
      dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
      document.body.append(dialog);
    }
    dialog.showModal();
  }

  buttons.forEach(button => button.addEventListener("click", event => {
    event.preventDefault();
    if (authorized) {
      const message = String(cfg.whatsappMessage || "").trim();
      const link = "https://wa.me/" + number + (message ? "?text=" + encodeURIComponent(message) : "");
      const w = window.open(link, "_blank", "noopener,noreferrer");
      if (!w) window.location.assign(link);
    } else {
      infoDialog();
    }
  }));
})();