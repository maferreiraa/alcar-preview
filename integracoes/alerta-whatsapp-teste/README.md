# Alçar 2.0 — Alertas de WhatsApp + e-mail (ambiente de testes)

Protótipo **isolado do site do João** e da planilha de leads reais. Os testes usam a aba `LeadsTeste` com **informações fictícias**. Nenhum envio é ativado automaticamente ao colar o código.

## Funcionamento pretendido

1. Um novo registro surge na planilha `LeadsTeste`.
2. Um único gatilho (a ser habilitado **apenas após a aprovação do modelo da Meta**) executa `processarNotificacoesTeste()`.
3. O sistema faz **dois envios independentes**: WhatsApp (status nas colunas E/F) e e-mail (status nas colunas G/H).
4. Se um canal falhar, o outro não é prejudicado. `ENVIADO` no WhatsApp indica aceite da API; no e-mail, indica chamada aceita pelo Apps Script. Nenhum confirma leitura/entrega final.
5. Por segurança, status `ENVIADO`, `EM_ENVIO` e `ERRO` não são reenviados automaticamente. Para corrigir falhas, investigue primeiro os logs e o destino.

## Configurar o código atualizado no Google Apps Script

**IMPORTANTE:** alterar o arquivo no GitHub **não atualiza** o editor do Apps Script que já recebeu a versão anterior. Copie o conteúdo INTEGRAL de `Code.gs`, substitua o conteúdo do arquivo `Código.gs` no editor e salve.

No Apps Script, abra **Configurações do projeto > Propriedades do script** e adicione:

| Propriedade | Valor |
| --- | --- |
| `EMAIL_ALERT_RECIPIENT` | Um **único endereço de e-mail seu**, usado para receber o teste (não o e-mail do João) |

Mantenha as propriedades Meta que você já cadastrou:

- `META_ACCESS_TOKEN`: novo token de teste (não expor).
- `META_PHONE_NUMBER_ID`: ID do remetente de testes da Meta.
- `META_RECIPIENT`: seu segundo número de WhatsApp com DDI e DDD, somente dígitos.
- `META_GRAPH_VERSION`: versão da API exibida no painel.
- `META_TEMPLATE_NAME`: `alerta_novo_lead` (somente após aprovação).
- `META_TEMPLATE_LANGUAGE`: `pt_BR`.

**Não publique tokens, números ou e-mails pessoais no GitHub ou em prints.**

## Testar enquanto o template WhatsApp está em análise

1. Execute `prepararPlanilhaTeste()`. Esta versão **só prepara os cabeçalhos**; não cria gatilho.
2. Confira as oito colunas: `Data | Nome | WhatsApp | Email | Status | Retorno | StatusEmail | RetornoEmail`. G/H são novas e preservam as colunas originais.
3. Execute `testarEmailFicticio()`: envia **uma mensagem de teste** ao endereço configurado em `EMAIL_ALERT_RECIPIENT`, sem ler nenhuma linha da planilha. Autorize a permissão de envio se o Google pedir.
4. Confira sua caixa de entrada e spam.
5. **Opcional:** para testar o processamento da linha fictícia já inserida, execute `processarEmailsTeste()`. A função envia mais **um e-mail por linha pendente** e preenche G/H; verifique antes quantas linhas fictícias estão pendentes.
6. **Não execute** `processarLeadsTeste()`, `processarNotificacoesTeste()` ou `ativarNotificacoesTeste()` até a Meta aprovar `alerta_novo_lead`.

## Após aprovação do template

1. Teste manualmente `processarLeadsTeste()` com apenas uma linha fictícia pendente (E/F em branco).
2. Após os dois canais passarem, se desejar automação periódica, execute `ativarNotificacoesTeste()` — cria apenas um gatilho a cada minuto.
3. Finalize o experimento com `desativarNotificacoesTeste()` (ou remova o acionador no painel **Acionadores**).
4. O site em produção ainda precisa de integração de captura de leads real; esta amostra não faz a conexão e **não deve ser apontada para formulários públicos**.

## Cuidados

- E-mail é enviado pela conta Google que autoriza o script. Confirme com o cliente qual remetente e destinatário usar numa implantação contratada.
- Apps Script impõe **cotas diárias de envio** e exige permissão para o serviço `MailApp`: https://developers.google.com/apps-script/reference/mail/mail-app
- Modelo do WhatsApp necessita aprovação. Alguns testes e mensagens podem estar sujeitos a políticas de cobrança.
- Use dados fictícios na prévia. Numa entrega comercial: limitar o acesso à planilha, esclarecer tratamento de dados pessoais, confirmar que o e-mail destinatário é autorizado e validar consentimento/avisos conforme o contexto.

## Nova funcionalidade: abrir a conversa com o lead no WhatsApp

A versão atualizada do `Code.gs` inclui:

- `atualizarLinksWhatsappTeste()`: converte os números **válidos** já presentes na coluna C da aba `LeadsTeste` em links clicáveis `https://wa.me/55DDDNUMERO`, sem modificar o texto visível nem criar novos registros.
- `testarEmailComLinkWhatsapp()`: envia **um único e-mail fictício** para `EMAIL_ALERT_RECIPIENT`, incluindo um botão HTML **Conversar pelo WhatsApp** que aponta para o **seu próprio segundo número de teste**, obtido de `META_RECIPIENT`. Também inclui o link em texto simples.
- `inserirLeadFicticioComMeuNumero()`: cria **um lead de demonstração** com o segundo número de teste, deixa as colunas de status vazias e já coloca o link na coluna C.
- `processarEmailsTeste()`: o e-mail por linha passa a incluir botão, quando há telefone válido, e marca o status em G/H como antes. **Não reenvia** e-mails com G já marcado.

### Como testar antes da aprovação da Meta

1. Copie novamente o **arquivo inteiro** `Code.gs` atualizado do GitHub para o editor de Apps Script e salve. O arquivo no GitHub não sincroniza sozinho com o Google.
2. Para ver o botão no e-mail: execute **`testarEmailComLinkWhatsapp`**. Não altera a planilha.
3. O lead fictício inicial `(00) 90000-0000` **não é um telefone válido** e por isso não recebe link.
4. Para testar o link da planilha sem informar seu telefone na conversa ou no código, execute **`inserirLeadFicticioComMeuNumero`**. A função busca `META_RECIPIENT` nas propriedades do script e adiciona **nova linha fictícia** com telefone clicável. Em seguida, confirme o link na célula da coluna **C**.
5. Se existir uma linha com telefone brasileiro válido já na planilha, execute `atualizarLinksWhatsappTeste` para torná-lo clicável. Essa função **não dispara nenhum aviso**.
6. Não execute `processarLeadsTeste`, `processarNotificacoesTeste` ou `ativarNotificacoesTeste` enquanto `alerta_novo_lead` estiver em análise.

**Limites:** telefones apenas têm o formato validado (DDD + número brasileiros); isso não comprova que a pessoa é titular do WhatsApp. Valores inválidos são mantidos sem link. O link abre uma conversa com o número indicado, mas não envia automaticamente mensagem alguma.

### Botão de contato dentro do alerta recebido pelo WhatsApp

É tecnicamente possível usar um botão de **URL dinâmica** em um template de mensagem da Meta, sujeito às regras e à aprovação da plataforma. **Não adicionamos agora esse botão**, porque o template `alerta_novo_lead` já foi enviado para análise, e modificá-lo exigiria rever seu formato/solicitar nova aprovação. Depois que o fluxo atual for validado, podemos criar um **novo modelo separado** com o botão, testar suas regras e acrescentar o parâmetro dinâmico ao payload. O e-mail e a planilha já são utilizáveis independentemente disso.
