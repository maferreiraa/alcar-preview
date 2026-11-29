# Luísa Santana — Imóveis com História | Site de demonstração

**Case 03 da MFX Creativee — FECHADO como peça de portfólio.**

- **Site:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/
- **Case HTML para agências:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa-case.html
- **Painel de edição (acesso restrito):** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/admin/
- **Todos os imóveis:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/imoveis/
- **Todas as matérias:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/materias/
- **Escopo e comprovações:** https://github.com/maferreiraa/alcar-preview/blob/main/portfolio/CASE-03-LUISA.md

## Apresentação pública

Site editorial imobiliário com o vídeo original em autoplay mudo e looping no hero; visual verde profundo, creme e terracota; menu mobile; seção de imóveis, manifesto de marca e matérias. A página principal foi desenhada para a experiência do público final. Os detalhes de tecnologia e de implementação ficam na apresentação do Case 03, não na homepage da Luísa.

As vitrines de imóveis e matérias exibem **3 cards no desktop / 1 no mobile**, com setas e rolagem horizontal, mostrando primeiro as entradas recém-cadastradas. O link **VER TODOS** leva às listagens completas, restritas aos itens `publicado: true`. A página de imóveis tem filtros para casas e apartamentos.

Cada imóvel possui sua própria LP em `imovel/?id=...`, com imagem, narrativa, informações opcionais, galeria e formulário de interesse. Cada matéria possui página em `materia/?id=...`, com categoria, título, resumo, imagem e conteúdo completo.

## Painel de conteúdo

- Sveltia CMS com autenticação pelo Sveltia CMS Additions hospedado em Cloudflare Workers e integração autorizada ao GitHub.
- Campos editáveis para imóveis e notícias, upload de imagens, visibilidade e publicação.
- Recomendações de tamanho de upload no editor: **1920 × 1080 px** (capa de imóvel), **1600 × 900 px** (capa de matéria), **1200 × 800 px** (galeria de imóvel).
- As alterações são gravadas em `content/imoveis.json` e `content/materias.json` no GitHub e ficam públicas **após** o deploy do GitHub Pages; não são publicações instantâneas em um banco de dados.
- O rótulo **Publicar** é um ajuste de interface; a operação subjacente continua sendo o salvamento normal do CMS.

## Atendimento e integrações

O WhatsApp flutuante abre um contato MFX fornecido pela responsável pelo portfólio. O formulário de interesse exibe nome, WhatsApp, e-mail e origem do imóvel, mas **não envia nem armazena leads reais** neste MVP.

O script `integracoes/luisa-mvp/Code.gs` é um modelo não implantado de planilha e notificações por e-mail/WhatsApp; precisa de credenciais próprias, validação de segurança, consentimento, anti-spam e homologação antes de qualquer uso comercial.

## Diferencial a oferecer futuramente

**Agente Editorial de IA configurado com a voz da marca — MÓDULO OPCIONAL, NÃO IMPLEMENTADO.**

O serviço pode ser proposto à agência para apoiar a produção de títulos, descrições de imóveis/produtos, artigos, resumos e textos de páginas internas, a partir de informações reais, exemplos aprovados e diretrizes de comunicação. O responsável revisa a proposta de texto e publica pelo painel.

Este MVP não inclui um agente em operação, nem publicação automática por IA.

## Status e limites

O fluxo básico do CMS foi usado para publicar registros de teste no repositório. O código e as páginas do site estão no GitHub Pages. A visualização em cada dispositivo, a performance e a acessibilidade devem continuar sendo validadas em testes específicos.

A origem `maferreiraa/luisaimoveis` foi usada como referência e não foi alterada. Fotos e imóveis da demonstração são ilustrativos. Não afirmar contratação, autorização comercial da marca, anúncios reais, métricas PageSpeed não medidas, vendas ou leads efetivos.


## Visita ao painel para quem avalia o portfólio

**Tour público em modo de leitura:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/visita-painel/

A página permite pesquisar, explorar imóveis e matérias publicados e consultar os campos de cadastro. Não é uma sessão do Sveltia CMS: usa apenas JSON público e não oferece operações de escrita ou acesso a rascunhos, credenciais, API ou repositório privado.

**Acesso ao painel real:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/admin/ (restrito). O Sveltia CMS Additions tem papel `Viewer` nativo que pode ser atribuído pela administradora a usuários específicos quando ela desejar conceder leitura autêntica do CMS. Nenhuma conta com senha pública foi disponibilizada.
