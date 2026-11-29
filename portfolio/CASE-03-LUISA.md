# Case 03 — Luísa Santana | Imóveis com História
**MFX Creativee · Portfólio de landing pages white-label · Estudo demonstrativo de redesign imobiliário**

**Origem de referência:** [maferreiraa/luisaimoveis](https://github.com/maferreiraa/luisaimoveis) (ramo main). **O repositório original não foi alterado.**

**Prévia interativa:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/

**Apresentação do case MFX:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa-case.html

## Resumo executivo

Redesign conceitual de uma landing page para a proposta de curadoria imobiliária "Imóveis com História", com linguagem editorial premium, vitrine de arquitetura, conteúdo de marca e interações leves e responsivas. Demonstra capacidade de execução front-end white-label em uma terceira vertical: **mercado imobiliário**.

Este projeto é um **estudo de portfólio**, não uma prova de contratação, autorização da titular da marca, disponibilidade de imóveis ou resultados comerciais.

## Problema de experiência observado no projeto original

- Hero dependia de iframe do YouTube reproduzido automaticamente, potencialmente pesado e sensível a bloqueios de reprodução.
- Navegação desaparecia em telas até 900px sem menu substituto.
- Texto do hero tinha line-height muito apertado (.95), prejudicando leitura.
- Vitrine continha três nomes narrativos com fotos de banco de imagens, mas botões levavam para um número real de WhatsApp — no estudo estes imóveis não podem ser tratados como anúncios.
- Bloco de "tour" era um placeholder ilustrativo, sem reprodução funcional naquele local.
- Temas de blog estavam apresentados como pautas, não artigos desenvolvidos.

## Solução demonstrativa

### Identidade e primeira dobra
- Preserva o vocabulário visual verde-escuro, creme, terracota e tipografia serifada do original.
- Hero de fotografia ampla, degradê e texto HTML legível, com CTA para explorar a vitrine conceitual.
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
- Remove o iframe automático do hero.
- Preserva vídeo de referência da versão original, inserido apenas após clicar para assistir.
- Miniaturas e fotografias abaixo da primeira dobra marcadas para lazy loading; primeiro visual marcado com prioridade alta.
- Sem frameworks de interface, bibliotecas de animação, pixels, checkout ou endpoints de leads.

### Conteúdo e contato
- Área de marca organizada em arquitetura, memória e possibilidades.
- Ideias de editoria exibidas como sugestões, não artigos publicados.
- CTA final e botões de detalhes abrem diálogos informativos sem enviar mensagens a terceiros.
- A cópia foi trabalhada como *exercício demonstrativo*, e não como estratégia final aprovada pela marca ou pela agência.

## Stack técnico
HTML5 semântico, CSS3 responsivo, JavaScript nativo, fontes Google, imagens ilustrativas Unsplash e reprodução sob demanda do YouTube. Prévia hospedada no GitHub Pages.

## Escopo e evidências

| Item | Estado |
| --- | --- |
| Redesign e código independente no GitHub | Concluído |
| Hero, menu mobile, filtros e diálogos | Implementados |
| Vídeo sob demanda | Implementado; reprodução externa sujeita ao YouTube |
| Assets de banco de imagens | Referências externas; verificar no navegador |
| Links de atendimento reais | Não existem na prévia |
| PageSpeed / Core Web Vitals | Ainda não medidos para esta prévia |
| QA visual real desktop e celular | A validar com revisão da usuária |
| SEO comercial / copy final | Não são objetivo do exercício white-label |
| Conversão, leads, vendas e ROI | Sem dados; não afirmar |

## Mensagem para agência

"A MFX Creativee transforma o direcionamento criativo da agência em landing pages responsivas, com acabamento visual, componentes funcionais e atenção à experiência do usuário. Neste estudo para a vertical imobiliária, a entrega demonstra direção de interface editorial, menus mobile, filtros, vídeo sob demanda e preservação do ambiente de demonstração."

## Pendências para divulgação externa
- Revisar visual no desktop e mobile e validar links de imagem e vídeo em navegador real.
- Se quiser usar a marca e imagens de uma pessoa/empresa real em apresentações públicas, confirmar permissões aplicáveis.
- Capturar screenshots reais e, opcionalmente, testar PageSpeed para apresentar métricas comprováveis.
- Incluir no site central do portfólio apenas como **estudo de redesign demonstrativo**, sem alegar contratação.

## Texto resumido para card de portfólio
**Luísa Santana — Imóveis com História | Landing page editorial (estudo)**

Experiência imobiliária de apresentação premium, com hero fotográfico, vitrine conceitual filtrável, storytelling e menu mobile. Implementada com HTML, CSS e JavaScript, sem integrações comerciais ativas ou imóveis anunciados.

**Prévia:** https://maferreiraa.github.io/alcar-preview/portfolio/luisa/
