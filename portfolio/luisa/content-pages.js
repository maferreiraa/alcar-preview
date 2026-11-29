/* Renderização das LPs e matérias individuais a partir dos JSONs do CMS.
   Na demonstração os formulários não transmitem dados pessoais. */
(() => {
  "use strict";
  const pageType = document.body.dataset.pageType;
  if (!["imovel","materia"].includes(pageType)) return;
  const id = new URLSearchParams(window.location.search).get("id") || "";
  const valid = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
  const path = pageType === "imovel" ? "../content/imoveis.json" : "../content/materias.json";

  function text(id, value) {
    const node = document.getElementById(id);
    if(node) node.textContent = String(value === undefined || value === null ? "" : value);
    return node;
  }
  function imageSrc(item) {
    const raw = String(item.imagem_upload || item.imagem_url || "").trim();
    if(!raw)return "";
    try{
      const u=new URL(raw,location.href);
      return (u.protocol==="https:" || (u.protocol==="http:" && u.hostname===location.hostname)) ? u.href : "";
    }catch{return ""}
  }
  function paragraphs(node, value){
    if(!node)return;
    node.replaceChildren();
    String(value||"").split(/\n\s*\n/g).map(s=>s.trim()).filter(Boolean).forEach(s=>{
      const p=document.createElement("p");p.textContent=s;node.appendChild(p);
    });
  }
  function sourceLabel(item){
    return String(item.titulo||"Imóvel") + (item.demonstrativo?" (exemplo demonstrativo)":"");
  }
  function renderProperty(item){
    text("detailBadge",(item.categoria==="apartamento"?"APARTAMENTO":"CASA")+(item.demonstrativo?" · EXEMPLO DE PORTFÓLIO":" · CURADORIA"));
    text("detailTitle",item.titulo||"Imóvel");
    text("detailSummary",item.resumo||"");
    text("detailHeadline",item.titulo||"Conheça este espaço");
    paragraphs(document.getElementById("detailDescription"),item.descricao);
    text("interestOrigin","Imóvel de origem: "+sourceLabel(item));
    text("leadOrigin",item.id);
    text("detailNote",item.demonstrativo?"Imagens e descrições ilustrativas: esta página não representa um imóvel disponível para negociação.":"Informações do imóvel conforme cadastro editorial. Confirme os detalhes com o responsável antes de qualquer negociação.");
    const cover=imageSrc(item);
    if(cover){
      const photo=document.createElement("img");
      photo.src=cover;photo.alt=item.demonstrativo?"Imagem ilustrativa de "+item.titulo:"Fotografia de "+item.titulo;
      photo.decoding="async";photo.fetchPriority="high";
      document.getElementById("detailHeroPhoto")?.replaceChildren(photo);
    }
    const facts=[
      ["Localização",item.localizacao],["Área",item.area],["Quartos",item.quartos],["Vagas",item.vagas],["Valor informado",item.preco]
    ].filter(row=>String(row[1]||"").trim());
    const factsNode=document.getElementById("detailFacts");
    factsNode?.replaceChildren();
    facts.forEach(([key,value])=>{
      const row=document.createElement("div");row.className="detail-fact";
      const label=document.createElement("strong");label.textContent=key;
      const val=document.createElement("span");val.textContent=value;
      row.append(label,val);factsNode?.appendChild(row);
    });
    const images=Array.isArray(item.galeria)?item.galeria.filter(Boolean):[];
    const gallery=document.getElementById("detailGallery");
    const section=document.querySelector(".detail-gallery-section");
    if(images.length && gallery && section){
      for(const itemUrl of images){
        const raw=typeof itemUrl==="string"?itemUrl:String(itemUrl?.imagem||"");
        const u=imageSrc({imagem_upload:raw});
        if(!u)continue;
        const img=document.createElement("img");img.src=u;img.loading="lazy";img.alt="Detalhe da galeria de "+item.titulo;
        gallery.appendChild(img);
      }
      section.hidden=gallery.children.length===0;
    }
    document.title=(item.titulo||"Imóvel")+" | Luísa Santana — Imóveis com História";
    initializeLeadForm(item);
  }

  function initializeLeadForm(item){
    const form=document.getElementById("leadForm");
    const button=document.getElementById("leadSubmit");
    const status=document.getElementById("leadStatus");
    if(!form||!button||!status)return;
    const cfg=window.LUISA_PUBLIC_CONFIG||{};
    const enabled=Boolean(cfg.leadsEnabled && /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(String(cfg.leadsEndpoint||"")));
    if(enabled){
      button.textContent="Enviar meu interesse ↗";
      status.textContent="Dados usados exclusivamente para contato sobre o imóvel. Antes da implantação comercial, publique a política de privacidade e valide as notificações.";
      const consent=form.querySelector(".form-consent span");
      if(consent)consent.textContent="Concordo com o envio de meus dados (nome, WhatsApp, e-mail e página de origem) para que a corretora entre em contato sobre este imóvel.";
    }
    form.addEventListener("submit",async event=>{
      event.preventDefault();
      status.className="form-status";
      if(!form.reportValidity())return;
      if(form.elements.website?.value)return;
      const cleanPhone=String(form.elements.whatsapp.value||"").replace(/\D/g,"");
      const number=cleanPhone.startsWith("55")&&cleanPhone.length>=12?cleanPhone:"55"+cleanPhone;
      if(!/^55[1-9]\d{9,10}$/.test(number)){
        status.textContent="Digite um WhatsApp brasileiro com DDD válido.";
        status.classList.add("error");return;
      }
      if(!enabled){
        status.textContent="Simulação concluída! O formulário está pronto para integração, mas nenhum dado foi enviado, armazenado ou compartilhado nesta prévia.";
        status.classList.add("success");return;
      }
      button.disabled=true;
      status.textContent="Solicitando o processamento do interesse...";
      const payload={
        nome:String(form.elements.nome.value||"").trim().slice(0,120),
        whatsapp:number,
        email:String(form.elements.email.value||"").trim().slice(0,150),
        origem:String(item.titulo||"").slice(0,150),
        imovelId:String(item.id||"").slice(0,90),
        url:window.location.origin+window.location.pathname+"?id="+encodeURIComponent(item.id),
        consentimento:true,
        website:"",
        requestId:window.crypto?.randomUUID?.()||String(Date.now())+"-"+Math.random().toString(36).slice(2),
        submittedAt:new Date().toISOString()
      };
      try{
        // Apps Script aceita POST simples text/plain; no-cors dá resposta opaca,
        // por isso NÃO é possível afirmar que o servidor gravou a linha.
        await fetch(cfg.leadsEndpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});
        status.textContent="Solicitação enviada para processamento. O navegador não consegue confirmar o registro na planilha; verifique o painel de leads ou contate a corretora se necessário.";
        status.classList.add("success");
      }catch(err){
        status.textContent="Não foi possível encaminhar. Tente novamente ou utilize o canal de contato direto.";
        status.classList.add("error");
      }finally{button.disabled=false}
    });
  }

  function renderArticle(item){
    text("articleCategory",String(item.categoria||"Editorial").toUpperCase()+(item.demonstrativo?" · EXEMPLO":""));
    text("articleTitle",item.titulo||"Matéria");
    text("articleSummary",item.resumo||"");
    text("articleDisclaimer",item.demonstrativo?"Matéria demonstrativa · Este texto não foi publicado como notícia real.":"Conteúdo editorial cadastrado pela equipe.");
    paragraphs(document.getElementById("articleBody"),item.conteudo);
    const src=imageSrc(item);
    if(src){
      const img=document.getElementById("articleCover");
      if(img){img.src=src;img.alt="Imagem editorial de "+item.titulo}
      const wrap=document.getElementById("articleCoverWrap");if(wrap)wrap.hidden=false;
    }
    document.title=(item.titulo||"Matéria")+" | Luísa Santana — Imóveis com História";
  }

  function error(textValue){
    if(pageType==="imovel"){
      text("detailTitle",textValue);text("detailSummary","Volte à vitrine para escolher outro imóvel.");
      document.getElementById("leadForm")?.remove();
    }else{
      text("articleTitle",textValue);text("articleSummary","Volte à página inicial para ver outras matérias.");
      text("articleBody","");
    }
  }
  if(!valid){error("Conteúdo não encontrado");return}
  fetch(path,{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Conteúdo não disponível");return r.json()})
    .then(rows=>{
      if(!Array.isArray(rows))throw Error("Formato de catálogo inválido");
      const item=rows.find(row=>row && row.id===id && row.publicado===true);
      if(!item){error("Conteúdo não encontrado");return}
      if(pageType==="imovel")renderProperty(item);else renderArticle(item);
    })
    .catch(()=>error("Não foi possível carregar o conteúdo"));
})();