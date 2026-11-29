# Sua Voz, Seu Poder — Noemiah Alvez | Prévia MFX Creativee
**Projeto para portfólio (campanha da edição 10 e 11 de junho de 2026).**

Prévia: https://maferreiraa.github.io/alcar-preview/portfolio/noemiah/

Origem de conteúdo: `maferreiraa/suavozseupoder`, ramo `main`. Essa origem não foi alterada.
Os recursos visuais são carregados do domínio público já usado na campanha original.

## Ajustes de V1
- Remove cronômetro de escassez que reinicia a cada visita.
- Exibe aviso de campanha encerrada, com ano da edição.
- Desativa pagamento START/VIP e substitui checkouts por modal demonstrativo.
- Remove Pixel Meta, GA4, Google Apps Script e webhook de terceiros nesta prévia.
- Ajusta hero para composição editorial e layout mobile; atualiza tipografia/cores e preços.
- Mantém depoimentos/vídeos acessíveis ao clique via incorporação do YouTube.
- Mantém valores da edição de 2026 apenas como evidência histórica.
- Evita a alegação sem confirmação de `Mais escolhido`.

## Pendente
- Revisar visual da prévia em navegadores reais (desktop e celular), imagens, foco de teclado, contraste e vídeos.
- Validar direitos/autorizações das fotos, marca, depoimentos e textos antes de divulgação externa do case.
- Verificar exatidão de preços e benefícios junto ao histórico aprovado pela contratante.
- [x] Apresentação específica da MFX criada em `../noemiah-case.html`, com identidade base azul-escuro e coral.
- Decidir se a apresentação final será apenas case histórico ou página de evento para nova edição (nunca inventar datas/preços).

## Correção de caminhos de imagens

- As cinco imagens originais agora estão **copiadas para esta pasta no repositório de prévia**, em `portfolio/noemiah/` e `portfolio/noemiah/assets/`.
- HTML e CSS usam caminhos relativos locais. A prévia não depende mais do domínio `noemiahalvez.com` para carregar hero, foto da mentora, local, logo ou fundo.
- A imagem de compartilhamento social passou a usar a cópia da capa na prévia.
- Confirmação de presença dos arquivos no GitHub concluída. A renderização final ainda depende da publicação do GitHub Pages e da verificação no navegador.

## V2 — Hero de imagem inteira e otimizações de conversão (28/11/2026)

- Desktop: hero fotográfico em **largura total**, com foto existente da Noemiah palestrando, degradê escuro e copy HTML sobre a imagem (sem divisão de colunas).
- Mobile/tablet até 900px: preserva arte principal original como banner, com conteúdo acessível logo abaixo.
- Headline refeita para reforçar a promessa de voz e autoridade sem fingir que o evento permanece aberto.
- Cards START e VIP reordenados visual e semanticamente, preços estáticos com legenda histórica, descrição de benefícios e botões apenas demonstrativos.
- Depoimentos em vídeo com títulos e legendas consistentes, sem criar declarações ou resultados não comprovados.
- CTA final remete a explorar o case (seções START/VIP e vídeo), sem links de checkout.
- FAQ sinalizada como conteúdo histórico; aviso sobre miniaturas externas do YouTube adicionado.
- Originais `maferreiraa/suavozseupoder` e `maferreiraa/noemiahalves` **não foram alterados**.

### Próxima validação
Abrir a prévia publicada em desktop (1366px e widescreen) e celular (390px), verificando crop da fotografia, leitura do texto sobre o degradê, ordem dos cards, foco de teclado, abertura do modal de teste, carregamento dos vídeos e contraste. Checagens estáticas passaram; ainda falta inspeção visual real.

## Case 02 finalizado para revisão
- Página de apresentação MFX: https://maferreiraa.github.io/alcar-preview/portfolio/noemiah-case.html
- Documentação de case: https://github.com/maferreiraa/alcar-preview/blob/main/portfolio/CASE-02-NOEMIAH.md
- Desempenho PageSpeed informado pela responsável pelo teste: 100 desktop e 97 mobile (nov/2026). Guardar screenshots para comprovação futura.
- Pendências para divulgação externa: revisão visual do case e autorização de uso de fotos, marca e depoimentos quando aplicável.
- A landing page aprovada não foi alterada para montar este case.
