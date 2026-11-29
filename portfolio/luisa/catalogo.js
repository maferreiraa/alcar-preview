/* Catálogo administrado pelo Sveltia CMS. A leitura pública é apenas de JSON.
   Não existe token ou API privada nesta página. */
(() => {
  "use strict";
  const root = document.querySelector(".property-grid");
  const newsRoot = document.querySelector(".journal-grid");
  if (!root && !newsRoot) return;

  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined && value !== null) node.textContent = String(value);
    return node;
  }

  function safeImage(item, fallback) {
    const raw = String(item.imagem_upload || item.imagem_url || fallback || "").trim();
    if (!raw) return "";
    try {
      const u = new URL(raw, location.href);
      return (u.protocol === "https:" || (u.protocol === "http:" && u.hostname === location.hostname)) ? u.href : "";
    } catch { return ""; }
  }

  const toPath = (type, id) => type + "/?id=" + encodeURIComponent(id);
  const publicRows = data => Array.isArray(data) ? data.filter(x => x && x.publicado === true && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(x.id || ""))) : [];

  function updateFilters(data) {
    const counts = {todos:data.length,casa:data.filter(p=>p.categoria==="casa").length,apartamento:data.filter(p=>p.categoria==="apartamento").length};
    document.querySelectorAll("[data-filter]").forEach(button => {
      const value = button.dataset.filter;
      const number = button.querySelector("span");
      if(number) number.textContent = String(counts[value] || 0).padStart(2,"0");
    });
  }

  function propertyCard(item, index, total) {
    const card = el("article","property-card");
    card.dataset.category = item.categoria === "apartamento" ? "apartamento" : "casa";
    const imageWrap = el("div","property-image");
    const photo = el("img");
    photo.src = safeImage(item);
    photo.alt = item.demonstrativo ? "Foto ilustrativa para o conceito " + item.titulo : "Foto de " + item.titulo;
    photo.loading = "lazy";
    photo.decoding = "async";
    if (!photo.src || photo.src === location.href) photo.hidden = true;
    imageWrap.append(photo,el("span","property-index",String(index+1).padStart(2,"0")+" / "+String(total).padStart(2,"0")));
    const body = el("div","property-info");
    const badge = el("p","property-type",(item.categoria === "apartamento"?"APARTAMENTO":"CASA")+(item.demonstrativo?" · EXEMPLO CONCEITUAL":""));
    const title=el("h3",null,item.titulo||"Imóvel");
    const desc=el("p",null,item.resumo||"");
    const link=el("a","text-button",item.demonstrativo?"Explorar o conceito ↗":"Conhecer imóvel ↗");
    link.href=toPath("imovel",item.id);
    body.append(badge,title,desc,link);
    card.append(imageWrap,body);
    return card;
  }

  function newsCard(item) {
    const card=el("article");
    const badge=el("span",null,String(item.categoria||"Editorial").toUpperCase());
    const title=el("h3",null,item.titulo||"Matéria");
    const excerpt=el("p",null,item.resumo||"");
    const link=el("a","journal-link",item.demonstrativo?"Ler exemplo editorial ↗":"Ler matéria ↗");
    link.href=toPath("materia",item.id);
    card.append(badge,title,excerpt,link);
    return card;
  }

  if(root) fetch("content/imoveis.json", {cache:"no-store"})
    .then(r=>{if(!r.ok)throw Error("imoveis "+r.status);return r.json()})
    .then(data=>{
      const items=publicRows(data);
      root.replaceChildren(...(items.length ? items.map((item,i)=>propertyCard(item,i,items.length)) : [el("p","catalog-empty","Ainda não há imóveis publicados.")]));
      updateFilters(items);
      const selected=document.querySelector("[data-filter][aria-pressed=true]")?.dataset.filter||"todos";
      root.querySelectorAll(".property-card").forEach(card=>card.hidden=selected!=="todos"&&card.dataset.category!==selected);
    })
    .catch(err=>console.warn("Vitrine: conteúdo administrativo indisponível; exibindo versão de contingência.",err));

  if(newsRoot) fetch("content/materias.json", {cache:"no-store"})
    .then(r=>{if(!r.ok)throw Error("materias "+r.status);return r.json()})
    .then(data=>{
      const items=publicRows(data);
      newsRoot.replaceChildren(...(items.length?items.map(newsCard):[el("p","catalog-empty","Nenhuma matéria publicada no momento.")]));
    })
    .catch(err=>console.warn("Matérias: conteúdo administrativo indisponível; exibindo versão de contingência.",err));
})();