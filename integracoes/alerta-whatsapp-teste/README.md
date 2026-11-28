# Alçar 2.0 — alerta WhatsApp (ambiente de teste)

Este protótipo é **isolado**: trabalha numa aba `LeadsTeste` de uma **planilha de testes**, com **dados fictícios**. Não está instalado nem enviando mensagens. Não altera o site da Alçar, nem usa o número do João.

## O que faz

1. Um lead fictício é adicionado à aba `LeadsTeste`.
2. Um gatilho agendado verifica a aba aproximadamente a cada minuto.
3. Se uma linha ainda não foi processada, o Apps Script tenta enviar **um template aprovado** via WhatsApp Cloud API da Meta para **um único número de teste autorizado**.
4. O retorno fica na coluna `Retorno`. Status `ENVIADO` significa aceito pela API, **não comprova entrega no aparelho**; `ERRO` exige análise manual e evita reenvios automáticos.

## Pré-requisitos

- Uma conta/app em [Meta for Developers](https://developers.facebook.com/apps/) com a API oficial de WhatsApp habilitada e número *remetente de teste* da Meta.
- Seu segundo telefone com WhatsApp ativo, **adicionado e verificado** na lista de destinatários autorizados do app.
- Uma planilha nova exclusiva de testes, com Apps Script vinculado.
- Para alertas parametrizados, um template de mensagem aprovado na conta do remetente com **três parâmetros de corpo na ordem**: nome, WhatsApp e e-mail. Sugestão de corpo:
  
  ```
  🚨 LEAD NOVO!
  Nome: {{1}}
  WhatsApp: {{2}}
  E-mail: {{3}}
  ```

  A categoria e a aprovação dependem da Meta. Antes desse template, teste somente a conectividade pelo template `hello_world`.

## Configurar sem expor tokens no GitHub

1. Crie uma planilha nova (ex.: **Alçar — leads fictícios**), abra **Extensões > Apps Script**, cole o conteúdo de `Code.gs`.
2. Em **Configurações do projeto > Propriedades do script**, registre:
   - `META_ACCESS_TOKEN`: token gerado para testes na Meta (temporário pode expirar).
   - `META_PHONE_NUMBER_ID`: ID do remetente de teste na Meta.
   - `META_RECIPIENT`: seu segundo número, incluindo **55 + DDD + número**, somente dígitos. **Não é o número do João.**
   - `META_GRAPH_VERSION`: versão Graph API disponível no painel (por exemplo `vXX.0`, substituindo XX).
   - `META_TEMPLATE_NAME`: nome exato do template de alerta que foi aprovado.
   - `META_TEMPLATE_LANGUAGE`: código de idioma do template, geralmente `pt_BR`.
3. Execute `testarConexaoWhatsApp()`. O `hello_world` só comprova o envio básico. Confira a chegada no segundo número.
4. Com o template parametrizado aprovado, execute `prepararPlanilhaTeste()` e depois `inserirLeadFicticio()`.
5. Aguarde o gatilho ou execute `processarLeadsTeste()` manualmente e examine o status na planilha.
6. Quando terminar, elimine o gatilho em **Acionadores**, e retire o token de teste se não for mais necessário.

## Limites importantes

- Não enviar dados pessoais reais nesta demonstração.
- Nunca colar tokens, códigos de verificação ou chaves de API nesta conversa ou no repositório.
- O código **não conecta** o formulário público do site à planilha. Essa integração exige decisão e consentimento específicos na implantação definitiva.
- Um template de `hello_world` não contém nome/WhatsApp/e-mail do lead. Para a mensagem desejada é necessário template de alerta aprovado.
- Para produção: revisar finalidade, acesso aos dados e política de privacidade; usar credenciais de produção, mensagens autorizadas, controles contra duplicidade, logs, confirmação de entrega e tratamento de falhas.
