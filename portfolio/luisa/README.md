# Luísa Santana — Imóveis com História | Prévia de portfólio

**Prévia:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/

**Case MFX:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa-case.html

**Documentação:** https://github.com/maferreiraa/alcar-preview/blob/main/portfolio/CASE-03-LUISA.md

## Origem e preservação
Fonte consultada: maferreiraa/luisaimoveis (main). A origem não foi alterada.
Os textos e a identidade da marca derivam do projeto original; as mudanças são um exercício demonstrativo de UX, design e implementação.

## Implementado
- Hero com vídeo original do YouTube em autoplay mudo e looping, em tela cheia, com degradê e imagem estática de contingência.
- Identidade preservada (verde, terracota, creme; Cormorant Garamond e Manrope).
- Navegação mobile com botão acessível.
- Sliders de imóveis e matérias: 3 cards visíveis no desktop (>800px) e 1 no mobile (até 800px), com setas, gesto de deslizar e navegação por teclado.
- Diálogos de detalhes, sem preços, contatos ou disponibilidade inventados.
- Vídeo original preservado no hero, em autoplay mudo e looping; a seção independente de vídeo foi removida para priorizar a primeira dobra.
- Seção de pautas editoriais — títulos conceituais, não artigos publicados.
- Página principal termina nas matérias; sem bloco final de contato. WhatsApp flutuante permanece em toda a navegação e formulário nas LPs individuais continua em modo inativo.
- Meta robots noindex,nofollow; nenhum pixel e nenhuma integração que envie dados de leads.

## Verificações realizadas
- Presença de todos os arquivos HTML, CSS, JS e documentação no GitHub.
- HTML com um único H1; âncoras internas válidas e IDs únicos.
- JS sintaticamente válido, filtros e dados das três entradas presentes.
- CSS com chaves balanceadas e media queries para 1050 / 800 / 600 px.
- Links comerciais reais ausentes da prévia.
- Ainda não realizados: teste visual em navegador desktop/mobile, PageSpeed e verificação do autoplay/loop do YouTube em navegadores reais. A reprodução automática pode variar conforme bloqueios do navegador e condições de rede.

## Importante para portfólio
Fotos de banco de imagens são ilustrativas. Não apresentar propriedades ou atendimentos como reais, nem afirmar vínculo comercial com a pessoa/marca referenciada sem validação aplicável. Usar a página como estudo demonstrativo de redesign.

A apresentação do Case 03 segue a identidade MFX Creativee. A landing page usa a identidade própria do conceito Luísa.

## MVP adicional — Painel + LPs por imóvel

- **Admin Sveltia CMS + Additions (Cloudflare)**: https://maferreiraa.github.io/alcar-preview/portfolio/luisa/admin/ . Conta com acesso por usuário/senha própria para editor, publicando por integração GitHub App. O fluxo real de criação de matéria/imóvel já foi exercitado pela responsável; a autenticação e as permissões de produção exigem validação adicional.
- **Catálogo editável:** `content/imoveis.json` e `content/materias.json`, com criação/edição/exclusão via painel e publicação por commit/deploy.
- **LP individual:** `imovel/?id=casarao-janelas-verdes`, com conteúdo específico, galeria opcional, CTA e formulário de interesse.
- **Matéria individual:** `materia/?id=apartamentos-antigos`.
- **Botão flutuante WhatsApp:** em todo o site e páginas internas; no protótipo mostra explicação, sem abrir contato real. A configuração pública só aceita número autorizado.
- **Captação:** formulário de nome, WhatsApp, e-mail, consentimento e origem; simula o envio sem armazenar dados. O Apps Script `../../integracoes/luisa-mvp/Code.gs` é um **modelo não implantado**, com proposta de planilha + notificações independentes e status.
- **Não homologado:** envio de formulário real, planilha de leads e notificações ao destinatário. A interface editorial e o salvamento no GitHub têm registros criados no teste; desempenho e responsividade exigem teste visual de navegador.
- **Cuidados:** uma conta GitHub com escrita no repositório poderá alterar outros arquivos do mesmo repositório. Para entregar a uma cliente real, isolar o site em repositório próprio e configurar autenticação mais amigável, além de LGPD e anti-spam.

## Ajuste editorial de apresentação ao público final
- Removidas da homepage as seções 04 (filme complementar) e 06 (CTA explicativo de contato).
- Renumerada a seção de matérias para 04, sem mexer na sequência das seções restantes.
- Removidos aviso superior MFX e textos de engenharia/demonstração da interface de leitura; detalhes técnicos ficam na documentação.
- Adaptados textos de cards, imóveis e matérias para leitura de visitantes, com ressalvas discretas sobre a natureza ilustrativa das propriedades e o formulário sem envio.

## 2026-11-28 — Sliders responsivos e listagens completas

- Em `/portfolio/luisa/`, imóveis e matérias usam sliders horizontais que apresentam **3 cards por vez no desktop** (largura maior que 800px) e **1 por vez no celular** (800px ou menos). Botões de navegação, rolagem por toque e indicadores ajudam a descobrir o conteúdo.
- As publicações mais recentes aparecem primeiro: o editor Sveltia insere novos itens ao fim dos arrays JSON e o JavaScript inverte a sequência de exibição. A ordem das entradas originais permanece no arquivo; edições não devem alterar sua posição por si só.
- O conteúdo público é restrito a `publicado === true`, tanto nos sliders quanto nas listagens. Despublicar no painel retira os itens dessas vitrines e suas páginas individuais.
- Links **VER TODOS** abaixo dos sliders levam a `/portfolio/luisa/imoveis/` e `/portfolio/luisa/materias/`, que exibem **todos** os itens visíveis, com filtro de casas/apartamentos na primeira.
- Código compartilhado: `catalogo.js` para ambas as visualizações, `carrossel.css` para responsividade; sem plugins de carrossel, sem criar dados duplicados e sem afetar o hero em vídeo.
