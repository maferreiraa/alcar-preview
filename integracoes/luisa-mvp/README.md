# Luísa Imóveis | MVP demonstrativo de captação de leads

Este diretório contém um **modelo de Google Apps Script**, baseado na arquitetura usada no experimento Alçar (canais de e-mail e WhatsApp independentes, registros e estados na planilha, WhatsApp do lead clicável).

**Nenhum Apps Script foi implantado, nenhum e-mail disparado e nenhuma mensagem WhatsApp enviada.** O arquivo no GitHub não opera por si só.

## Fluxo previsto

1. Uma página de imóvel como `/portfolio/luisa/imovel/?id=casarao-janelas-verdes` mostra nome, WhatsApp, e-mail, consentimento e imóvel/página de origem.
2. No MVP público, o formulário somente simula o envio. `leadsEnabled: false` no arquivo `portfolio/luisa/public-config.js`.
3. Numa implantação contratada, o front-end envia o payload via POST ao Web App Google Apps Script autorizado.
4. O `doPost` valida campos, origem, consentimento, ID de requisição e insere a linha na aba `LeadsLuisa`.
5. A planilha registra: **Data | Nome | WhatsApp | E-mail | Página de origem | Imóvel | Request ID | Status WhatsApp | Retorno WhatsApp | Status e-mail | Retorno e-mail | Consentimento**. A coluna WhatsApp ganha link clicável.
6. `processarNotificacoesLuisa()` gera os dois alertas separadamente e registra o resultado. O e-mail inclui um botão clicável para WhatsApp do lead e o endereço da página de origem. O WhatsApp recebe nome, número, e-mail, imóvel e origem em um template de QUATRO variáveis que precisa estar aprovado pela Meta.

## Como preparar num ambiente de testes

1. Crie uma planilha Google **separada**, autorizada para o teste, e abra **Extensões > Apps Script**.
2. Copie o arquivo `Code.gs` inteiro. Salve. Crie as propriedades de script `LIVE_ENABLED=false` e `ALERTS_ENABLED=false` (ou deixe ausentes).
3. Execute `prepararAbaLuisa()`; confira os 12 títulos e a coluna C.
4. Execute `inserirLeadFicticioLuisa()` usando dados de demonstração. Verifique a nova linha. *Ela não gera mensagens*.
5. Configure o destinatário de e-mail **de teste autorizado** em `EMAIL_ALERT_RECIPIENT`. Configure os seguintes campos apenas em *Script Properties*, nunca no GitHub: `META_ACCESS_TOKEN`, `META_PHONE_NUMBER_ID`, `META_RECIPIENT`, `META_GRAPH_VERSION`, `META_TEMPLATE_NAME`, `META_TEMPLATE_LANGUAGE`.
6. Para testar alertas, configure `ALERTS_ENABLED=true` apenas com linhas fictícias e destinatários de teste autorizados; invoque `processarNotificacoesLuisa()` manualmente. Ainda não existe gatilho automático no script.
7. Para integrar um site comercial, após aprovação do conteúdo, aviso de privacidade, validação de anti-spam e homologação das notificações, implante o Apps Script como Web App e configure a URL `/exec` em `public-config.js` com `leadsEnabled:true`. Ative `LIVE_ENABLED=true` **somente depois** dessas verificações e use um gatilho autorizado para a função processadora.

## Cuidados e limitações

- **Não copie uma planilha de leads real do Alçar nem use destinatários de outro cliente.** Mantenha os projetos segregados.
- Sem template aprovado para quatro variáveis (nome, WhatsApp, e-mail, imóvel + URL), o aviso WhatsApp personalizado **não está concluído**. Um template do Alçar com três variáveis não serve diretamente.
- Marcar `ENVIADO` significa aceite pela API/MailApp, **não leitura ou entrega confirmada**. Status `EM_ENVIO` / `ERRO` não são reenviados automaticamente, reduzindo duplicidades.
- O frontend usa `fetch` em modo `no-cors` por restrições do Apps Script; a resposta é opaca. É preciso verificar a linha na planilha para afirmar que houve registro. Produção profissional deve preferir um endpoint que dê confirmação autenticada/CORS adequado, por exemplo um backend controlado, e tratar exceções e retentativas.
- Uma URL pública de Apps Script pode ser alvo de robôs. Adicionar proteção anti-spam, limites de solicitação e observabilidade antes de receber dados pessoais.
- A interface precisa de termos de privacidade e base legal apropriada (LGPD) antes de uso comercial; guardar credenciais em Script Properties, e proteger a planilha.
- O envio direto ao WhatsApp é distinto da **notificação automática** via Meta Cloud API: sem aprovação de template não se deve prometer notificações reais.
- Não altere status ou gatilhos de produção enquanto estiver validando o MVP.
