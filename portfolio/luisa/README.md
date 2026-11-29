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
- Vitrine de três exemplos conceituais, filtros Todos / Casas / Apartamentos.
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

- **Admin Sveltia CMS (GitHub)**: https://maferreiraa.github.io/alcar-preview/portfolio/luisa/admin/ . Login com GitHub autorizado a fazer commits; para o MVP é possível usar token pessoal de acesso restrito ao repositório. Login real ainda precisa de teste manual do titular.
- **Catálogo editável:** `content/imoveis.json` e `content/materias.json`, com criação/edição/exclusão via painel e publicação por commit/deploy.
- **LP individual:** `imovel/?id=casarao-janelas-verdes`, com conteúdo específico, galeria opcional, CTA e formulário de interesse.
- **Matéria individual:** `materia/?id=apartamentos-antigos`.
- **Botão flutuante WhatsApp:** em todo o site e páginas internas; no protótipo mostra explicação, sem abrir contato real. A configuração pública só aceita número autorizado.
- **Captação:** formulário de nome, WhatsApp, e-mail, consentimento e origem; simula o envio sem armazenar dados. O Apps Script `../../integracoes/luisa-mvp/Code.gs` é um **modelo não implantado**, com proposta de planilha + notificações independentes e status.
- **Não homologado:** login e gravação do CMS em navegador real, upload de fotos, envio de formulário real, planilha e notificações ao destinatário. O deploy público é de demonstração, não CRM de produção.
- **Cuidados:** uma conta GitHub com escrita no repositório poderá alterar outros arquivos do mesmo repositório. Para entregar a uma cliente real, isolar o site em repositório próprio e configurar autenticação mais amigável, além de LGPD e anti-spam.

## Ajuste editorial de apresentação ao público final
- Removidas da homepage as seções 04 (filme complementar) e 06 (CTA explicativo de contato).
- Renumerada a seção de matérias para 04, sem mexer na sequência das seções restantes.
- Removidos aviso superior MFX e textos de engenharia/demonstração da interface de leitura; detalhes técnicos ficam na documentação.
- Adaptados textos de cards, imóveis e matérias para leitura de visitantes, com ressalvas discretas sobre a natureza ilustrativa das propriedades e o formulário sem envio.
