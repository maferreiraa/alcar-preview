# Case 03 — Luísa Santana | Imóveis com História
**MFX Creativee · Portfólio de landing pages white-label · Estudo demonstrativo de redesign imobiliário**

**Origem de referência:** [maferreiraa/luisaimoveis](https://github.com/maferreiraa/luisaimoveis) (ramo main). **O repositório original não foi alterado.**

**Prévia interativa:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/

**Apresentação do case MFX:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa-case.html

## Resumo executivo

Redesign conceitual de uma landing page para a proposta de curadoria imobiliária "Imóveis com História", com linguagem editorial premium, vitrine de arquitetura, conteúdo de marca e interações leves e responsivas. Demonstra capacidade de execução front-end white-label em uma terceira vertical: **mercado imobiliário**.

Este projeto é um **estudo de portfólio**, não uma prova de contratação, autorização da titular da marca, disponibilidade de imóveis ou resultados comerciais.

## Problema de experiência observado no projeto original

- O hero original já tinha vídeo do YouTube em autoplay e looping: diferencial criativo a preservar. O desenvolvimento refinou o enquadramento responsivo, a camada de contraste e a organização visual sem removê-lo.
- Navegação desaparecia em telas até 900px sem menu substituto.
- Texto do hero tinha line-height muito apertado (.95), prejudicando leitura.
- Vitrine continha três nomes narrativos com fotos de banco de imagens, mas botões levavam para um número real de WhatsApp — no estudo estes imóveis não podem ser tratados como anúncios.
- Bloco de "tour" era um placeholder ilustrativo, sem reprodução funcional naquele local.
- Temas de blog estavam apresentados como pautas, não artigos desenvolvidos.

## Solução demonstrativa

### Identidade e primeira dobra
- Preserva o vocabulário visual verde-escuro, creme, terracota e tipografia serifada do original.
- Hero com vídeo original do YouTube em autoplay mudo e looping, enquadramento responsivo, degradê de contraste e texto HTML legível; imagem ilustrativa funciona como fallback visual.
- Aviso visível de estudo de portfólio, sem atendimento real.

### Mobile e experiência de navegação
- Menu responsivo acessível com botão que gerencia aria-expanded.
- Grelha de imóveis e artigos adaptadas para tablets e celulares.
- Foco visível, link "pular conteúdo", ajuste de espaçamento e redução de movimento sob preferência de acessibilidade.

### Vitrine editorial e interações
- Três exemplos originais de narrativa imobiliária: "O casarão das janelas verdes", "Taco, brisa e silêncio" e "A casa dos cobogós".
- Filtros funcionais Todos / Casas / Apartamentos.
- Cards com descrição e janela de detalhes **demonstrativa**.
- Nenhum dado inventado sobre preços, metragens, localização exata, disponibilidade, atendimento ou proprietários.
- Imagens externas do Unsplash tratadas explicitamente como **ilustrativas** e não imóveis anunciados.

### Vídeo e desempenho
- Preserva o vídeo de fundo original no hero, com autoplay, mute, loop, playsinline e controles ocultos. A reprodução automática pode variar de acordo com políticas do navegador e disponibilidade do YouTube.
- A versão revisada para apresentação ao público mantém o vídeo no hero e remove as seções independentes de filme e contato, a pedido da responsável pelo portfólio.
- Miniaturas e fotografias abaixo da primeira dobra marcadas para lazy loading; primeiro visual marcado com prioridade alta.
- Sem frameworks de interface, bibliotecas de animação, pixels, checkout ou endpoints de leads.

### Conteúdo e contato
- Área de marca organizada em arquitetura, memória e possibilidades.
- Ideias de editoria exibidas como sugestões, não artigos publicados.
- CTA final e botões de detalhes abrem diálogos informativos sem enviar mensagens a terceiros.
- A cópia foi trabalhada como *exercício demonstrativo*, e não como estratégia final aprovada pela marca ou pela agência.

## Stack técnico
HTML5 semântico, CSS3 responsivo, JavaScript nativo, fontes Google, imagens ilustrativas Unsplash, vídeo do YouTube em autoplay/loop no hero. Prévia hospedada no GitHub Pages.

## Escopo e evidências

| Item | Estado |
| --- | --- |
| Redesign e código independente no GitHub | Concluído |
| Hero, menu mobile, filtros e diálogos | Implementados |
| Vídeo do hero (autoplay e loop) | Configurado no código; depende de permissão de autoplay do navegador e do YouTube |
| Vídeo autônomo na seção filme | Removido da versão pública, que prioriza o vídeo no hero |
| Assets de banco de imagens | Referências externas; verificar no navegador |
| Links de atendimento reais | Não existem na prévia |
| PageSpeed / Core Web Vitals | Ainda não medidos para esta prévia |
| QA visual real desktop e celular | A validar com revisão da usuária |
| SEO comercial / copy final | Não são objetivo do exercício white-label |
| Conversão, leads, vendas e ROI | Sem dados; não afirmar |

## Mensagem para agência

"A MFX Creativee transforma o direcionamento criativo da agência em landing pages responsivas, com acabamento visual, componentes funcionais e atenção à experiência do usuário. Neste estudo para a vertical imobiliária, a entrega demonstra direção de interface editorial, menus mobile, filtros, vídeo em looping no hero, LPs individuais e preservação das integrações desativadas."

## Pendências para divulgação externa
- Revisar visual no desktop e mobile e validar links de imagem e vídeo em navegador real.
- Se quiser usar a marca e imagens de uma pessoa/empresa real em apresentações públicas, confirmar permissões aplicáveis.
- Capturar screenshots reais e, opcionalmente, testar PageSpeed para apresentar métricas comprováveis.
- Incluir no site central do portfólio apenas como **estudo de redesign demonstrativo**, sem alegar contratação.

## Texto resumido para card de portfólio
**Luísa Santana — Imóveis com História | Landing page editorial (estudo)**

Experiência imobiliária de apresentação premium, com hero em vídeo automático e looping, vitrine conceitual filtrável, storytelling e menu mobile. Implementada com HTML, CSS e JavaScript, sem integrações comerciais ativas ou imóveis anunciados.

**Prévia:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/

## Expansão do Case 03 — MVP administrativo e LPs de imóveis

Após a primeira versão, acrescentamos uma demonstração técnica com painel de conteúdo baseado em Sveltia CMS + GitHub, JSON de imóveis e matérias, vitrine e artigos carregados dinamicamente, páginas específicas por imóvel e formulário de interesse demonstrativo com atribuição de origem. Há botão de WhatsApp fixo com destino comercial MFX informado pela responsável, separado do formulário demonstrativo ainda inativo.

A arquitetura de leads foi documentada em `integracoes/luisa-mvp/Code.gs` como **modelo** para uma planilha de 12 colunas, WhatsApp clicável e alertas independentes por e-mail/Meta Cloud API com registro de status. **Nenhum formulário público está ligado a planilha real e nenhuma notificação está ativa.** O template Meta com quatro campos, permissões Google e homologação de ponta a ponta ainda dependem de configuração posterior.

**URLs:**
- CMS: https://maferreiraa.github.io/alcar-preview/portfolio/luisa/admin/
- Exemplo de imóvel: https://maferreiraa.github.io/alcar-preview/portfolio/luisa/imovel/?id=casarao-janelas-verdes
- Exemplo de matéria: https://maferreiraa.github.io/alcar-preview/portfolio/luisa/materia/?id=apartamentos-antigos

**Pendências de QA adicionais:** testes visuais e de acessibilidade em desktop/mobile, desempenho, reprodução do hero, formulário demo e teste do Apps Script apenas com dados fictícios. A responsável já criou registros de matéria e imóvel e confirmou a publicação no GitHub Pages. Nenhuma nota PageSpeed está afirmada para a versão expandida.

## Ajuste de apresentação ao visitante

A página principal foi refinada para parecer uma experiência editorial imobiliária direcionada ao público final, não um relatório de implementação. Removidas as seções numeradas 04 (filme independente) e 06 (contato explicativo). A seção de matérias foi renumerada para 04 e a sequência restante foi preservada. O vídeo principal no hero, a vitrine, as LPs individuais e o WhatsApp flutuante continuam. As informações necessárias para esclarecer a natureza ilustrativa dos imóveis e o estado inativo da captação permanecem discretas no site.

## Slider de publicações e ver todos

Foi implementada apresentação cronológica inversa (novos registros do CMS primeiro) em ambas as vitrines, com slider de 3 cards no desktop e 1 no mobile, navegação manual, seção VER TODOS e páginas completas de imóveis e matérias. Somente registros marcados `publicado: true` são exibidos. A ordenação usa a posição no JSON (o CMS insere novos ao final) e não inventa datas de publicação.
