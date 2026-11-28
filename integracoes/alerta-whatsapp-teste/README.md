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
