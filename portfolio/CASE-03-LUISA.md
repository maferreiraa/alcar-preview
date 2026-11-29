# Case 03 — Luísa Santana | Imóveis com História

**MFX Creativee · Portfólio white-label · STATUS: FECHADO (MVP demonstrativo)**

- **Apresentação HTML para agências:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa-case.html
- **Site público de demonstração:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/
- **Painel administrativo:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/admin/ (acesso restrito)
- **Catálogo de imóveis:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/imoveis/
- **Matérias publicadas:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/materias/
- **Referência de origem (preservada):** https://github.com/maferreiraa/luisaimoveis

## 1. Proposta e posicionamento

Construir uma experiência imobiliária editorial em que linguagem de marca, arquitetura visual e gestão de conteúdos funcionem juntos. O visitante vê um site de curadoria com personalidade; a agência vê a possibilidade de entregar um site que a pessoa responsável consegue administrar.

**É um case demonstrativo de portfólio.** Não afirmar contratação da marca titular, autorização comercial, anúncio real de propriedades, vendas, leads ou métricas de desempenho. Fotos e imóveis da vitrine são ilustrações.

## 2. Entrega principal — desenvolvida

### Site público, visual e navegação

- Preservado o **vídeo original no hero em autoplay, mudo e looping**. A reprodução em navegadores reais depende das políticas do YouTube e do dispositivo.
- Linguagem editorial com verde profundo, creme, terracota e fontes Cormorant Garamond/Manrope.
- Menu mobile, estrutura semântica, links por âncora e adaptação responsiva.
- Vitrines de imóveis e matérias alimentadas pelos arquivos editáveis do CMS.
- **Sliders** com 3 cards visíveis no desktop (>800px) e 1 card no mobile (até 800px); setas, toque e teclado, links **VER TODOS**.
- Novos registros do CMS aparecem primeiro, por inversão da ordem do array JSON. Registros com `publicado: false` não entram nas vitrines nem nas listagens.
- Filtros Todos/Casas/Apartamentos na vitrine de imóveis.
- WhatsApp flutuante discreto em todas as páginas com contato e mensagem fornecidos pela responsável pelo portfólio (destino MFX).

### Páginas internas

- Cada imóvel tem uma **LP própria**, carregada conforme o identificador `imovel/?id=...`.
- As páginas têm título, foto, narrativa, detalhes opcionais, galeria opcional e formulário de interesse em modo demonstração.
- Cada matéria tem página própria `materia/?id=...`, com capa, categoria, resumo e texto.
- Existem galerias completas em `imoveis/` e `materias/`.

### Painel de gestão

- **Sveltia CMS + Additions/Cloudflare** como autenticação de painel, sem exigir que o editor compartilhe as credenciais pessoais GitHub da responsável.
- Edição e cadastro de imóveis e matérias, upload de fotos, campo de publicação/ocultação.
- Dados persistidos em `content/imoveis.json` e `content/materias.json` por commits no GitHub. O GitHub Pages atualiza o site depois do deploy.
- A responsável pelo projeto testou o cadastro de conteúdo e confirmou o registro de matéria no repositório e a publicação no GitHub Pages.
- O botão de salvar no CMS recebeu o rótulo **Publicar** como ajuste visual; a operação nativa de commit continua sujeita ao CMS e às permissões da conta.
- Orientações de dimensão de imagem no editor: imóvel 1920 × 1080 px; matéria 1600 × 900 px; galeria 1200 × 800 px.

## 3. Fluxo editorial

1. Editor acessa o painel com conta própria.
2. Preenche campos do imóvel ou matéria e seleciona se fica publicado.
3. CMS registra a edição no GitHub.
4. GitHub Pages executa o deploy.
5. O item visível aparece no início do slider, nas listas completas e na sua página dedicada.

A publicação **não é instantânea**: depende do deploy.

## 4. Possibilidade de produto adicional — agente editorial de IA

**Conceito ofertável, NÃO implementado no Case 03.**

Uma entrega futura poderia incluir um **agente de copy baseado na linguagem da marca e no esquema editorial do CMS**, capaz de receber informações estruturadas e sugerir:

- Fichas narrativas de imóveis e descrições de produtos/serviços.
- Matérias, chamadas, resumos, títulos e textos para páginas internas.
- Variações de linguagem por público, mantendo os exemplos e o tom aprovados pela marca.
- Saída organizada nos campos do CMS, pronta para revisão e publicação humana.

**Fluxo sugerido:** briefing e fatos verificados → diretrizes de tom → rascunho assistido → aprovação humana → publicação pelo painel.

O agente **não está criado, conectado ao painel ou autorizado a publicar automaticamente** neste MVP. Sua implantação dependeria de escopo, escolha de ferramenta, acesso, custo, privacidade e regras de revisão do cliente.

### Oferta white-label possível à agência

**Site + páginas internas + painel de conteúdo** como solução principal, com **Agente Editorial de IA** como módulo opcional e independente. O conceito pode ser adaptado às verticais de imóveis, produtos, notícias e serviços.

## 5. Integrações planejadas — não ativas

- Formulário nas LPs de imóveis contém nome, WhatsApp, e-mail, consentimento e identificação da página/imóvel, mas **não envia leads reais**.
- Modelo de Apps Script e planilha com notificações independentes por e-mail e WhatsApp está em `integracoes/luisa-mvp/Code.gs`, sem implantação nem credenciais de produção.
- Para entregar ao cliente real: configurar destino e privacidade LGPD, controle de spam, validação dos envios, modelo aprovado da Meta e operação de suporte.
- Não há resultados reais de venda/conversão nem métricas PageSpeed verificadas.

## 6. Stack

HTML, CSS, JavaScript, Sveltia CMS, Sveltia CMS Additions em Cloudflare Workers, GitHub Pages e JSON. O repositório original `maferreiraa/luisaimoveis` permanece intacto.

## 7. Texto de apresentação à agência

> Uma landing page pode ser só a primeira dobra de uma entrega muito maior. No Case 03, a MFX Creativee desenvolveu uma experiência imobiliária editorial com vídeo em destaque, sliders dinâmicos, páginas próprias para imóveis e matérias e painel para publicação de conteúdo por usuário e senha. A arquitetura pode receber, sob demanda, um agente editorial de IA configurado para escrever no tom da marca, sempre com revisão humana antes de publicar.

## 8. Critérios de fechamento

- [x] Site de demonstração publicado, com vídeo no hero.
- [x] Páginas individuais de imóveis e matérias.
- [x] Catálogo e blog administráveis pelo CMS.
- [x] Login via infraestrutura Additions/Cloudflare e integração GitHub.
- [x] Sliders responsivos e páginas VER TODOS.
- [x] WhatsApp flutuante configurado.
- [x] Apresentação HTML da MFX concluída e atualizada.
- [x] Posicionamento do agente editorial como módulo **opcional/futuro**.
- [ ] **Não faz parte do fechamento demonstrativo:** produção de leads, e-mails/WhatsApp automáticos, agente de IA real e integrações comerciais.
- [ ] QA visual em todos os dispositivos e medições de performance/SEO poderão ser realizados antes de oferecer uma solução comercial como produção.

**Conclusão:** Case 03 fechado como peça de portfólio; a demonstração não deve ser descrita como site imobiliário comercial homologado.


## 9. Acesso público ao tour do painel (somente leitura)

- **Prévia interativa:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/visita-painel/
- A página `visita-painel/` é uma **prévia independente** para visitantes do portfólio, não o Sveltia CMS autenticado.
- Carrega os arquivos públicos `content/imoveis.json` e `content/materias.json` e mostra **apenas registros com `publicado: true`**. Exibe lista, busca por títulos/categorias, capa e ficha dos campos do CMS, incluindo recomendações de imagem.
- **Não possui login, token, API privada, ferramentas de edição, upload, save, delete ou publish.** Não concede acesso ao GitHub ou Cloudflare.
- O painel real `/admin/` permanece restrito a contas autorizadas e inalterado por essa demonstração.
- O Sveltia CMS Additions admite um perfil oficial **Viewer** para acesso real apenas de leitura, protegido também por token GitHub de leitura. Para concedê-lo a uma agência específica, a administradora precisa criar o usuário na área de Administração do CMS. **Nenhuma conta de visitante com senha compartilhada foi criada ou divulgada.**
- A apresentação HTML do Case 03 inclui links diretos para a visita, com ressalva de que é uma simulação de navegação e organização dos conteúdos.
