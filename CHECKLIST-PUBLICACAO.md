# Alçar 2.0 — Checklist de homologação e publicação

Atualização: 28/11/2026. Este documento se refere **somente à prévia** `maferreiraa/alcar-preview`. Não altera o site oficial.

## Verificações técnicas realizadas

- [x] A prévia mantém `noindex,nofollow`, sem disputar buscas com a versão oficial.
- [x] Metadados `og:title`, `og:description`, `og:image` e `twitter:card` adicionados.
- [x] JSON-LD válido para `Organization` e `Service`, descrevendo Uberlândia/MG, marca, telefone e serviços sem inventar endereço físico ou avaliações.
- [x] Apenas um elemento `h1` no HTML, com texto adaptado visualmente para desktop/mobile.
- [x] O PDF `assets/checklist-alcar.pdf` existe no repositório original, com tamanho de 2.350.760 bytes (verificação de metadados de arquivo).
- [x] O formulário da prévia foi desativado, sem envio de contatos e com acesso direto ao PDF.
- [x] A sintaxe do JavaScript passou por verificação.
- [x] Cinco cenários de teste da calculadora passaram em execução simulada de eventos (20 m²/150 lux/1.000 lm/m; 12 m²/300 lux/900 lm/m; 18 m²/400 lux/1.200 lm/m; entradas vazias de área ou fluxo).
- [x] Resultados e notas passam a indicar simulação teórica, não dimensionamento recomendado.

## Pendente antes da publicação

- [ ] Conferir abertura do PDF em navegadores reais no celular e no desktop.
- [ ] Testar links do WhatsApp, Instagram e navegação responsiva na página publicada.
- [ ] Verificar teclado, contraste, leitura, interações e desempenho em navegadores reais, inclusive abertura e fechamento do modal.
- [ ] Pedir ao profissional responsável que valide ou substitua os valores ilustrativos de lux e os multiplicadores da calculadora; sem isso, não apresentar como ferramenta de dimensionamento técnico.
- [ ] Implementar e testar a confirmação real de gravação de leads no formulário de produção. O padrão `fetch(..., mode: "no-cors")` não confirma sucesso do servidor. Adequar aviso/consentimento e tratamento de dados pessoais à operação.
- [ ] Confirmar todos os dados comerciais, credenciais e área de atendimento com o cliente.
- [ ] Na implantação oficial: retirar `noindex`, aviso de prévia, rever URLs absolutos, configurar canonical de produção e habilitar formulário somente após teste completo.
- [ ] Submeter a URL final ao Google Search Console e validar dados estruturados publicados na URL indexável.

**Observação:** o Google não garante apresentação diferenciada a partir de dados estruturados. As marcações só devem descrever informações realmente presentes e verificadas na página.
