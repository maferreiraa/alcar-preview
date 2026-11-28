/**
 * MFX — alertas de lead (protótipo isolado).
 * Use APENAS a aba LeadsTeste, com dados fictícios, sem números de clientes.
 *
 * Requer propriedades seguras em Apps Script > Configurações > Propriedades:
 * EMAIL_ALERT_RECIPIENT = seu e-mail de teste
 * META_ACCESS_TOKEN, META_PHONE_NUMBER_ID, META_RECIPIENT,
 * META_GRAPH_VERSION, META_TEMPLATE_NAME, META_TEMPLATE_LANGUAGE
 *
 * Atualizar o arquivo no GitHub NÃO atualiza automaticamente o Apps Script.
 */
const ABA_TESTES = 'LeadsTeste';
const COL = {
  data: 1, nome: 2, whatsapp: 3, email: 4,
  statusWhatsApp: 5, retornoWhatsApp: 6,
  statusEmail: 7, retornoEmail: 8
};

function obterAbaTeste_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Abra o Apps Script vinculado à planilha de testes.');
  return ss.getSheetByName(ABA_TESTES);
}

/** Prepara a planilha. NÃO cria gatilhos nem envia notificações. */
function prepararPlanilhaTeste() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Abra o Apps Script vinculado à planilha de testes.');
  const sh = ss.getSheetByName(ABA_TESTES) || ss.insertSheet(ABA_TESTES);
  if (!sh.getLastRow()) {
    sh.appendRow([
      'Data', 'Nome', 'WhatsApp', 'Email',
      'Status', 'Retorno', 'StatusEmail', 'RetornoEmail'
    ]);
    sh.setFrozenRows(1);
  } else {
    sh.getRange(1, 7, 1, 2).setValues([['StatusEmail', 'RetornoEmail']]);
  }
  Logger.log('Aba pronta, sem gatilhos ativos.');
}

/** Insere um lead totalmente fictício, sem disparar notificações. */
function inserirLeadFicticio() {
  const sh = obterAbaTeste_();
  if (!sh) throw new Error('Execute prepararPlanilhaTeste() primeiro.');
  sh.appendRow([
    new Date(), 'Lead de teste', '(00) 90000-0000',
    'teste@example.com', '', '', '', ''
  ]);
}

/** Testa o WhatsApp com o template padrão da Meta, sem dados de lead. */
function testarConexaoWhatsApp() {
  const config = lerConfigMeta_();
  const resposta = chamarMeta_(config, {
    messaging_product: 'whatsapp',
    to: config.destinatario,
    type: 'template',
    template: { name: 'hello_world', language: { code: 'en_US' } }
  });
  Logger.log('API WhatsApp aceitou o teste: ' +
    (resposta.messages?.[0]?.id || 'sem ID'));
}

/** Envia UM e-mail de teste com dados inventados. Não lê leads. */
function testarEmailFicticio() {
  const destinatario = lerDestinatarioEmail_();
  if (MailApp.getRemainingDailyQuota() < 1) {
    throw new Error('Sem cota diária de e-mail disponível nesta conta.');
  }
  MailApp.sendEmail({
    to: destinatario,
    subject: 'MFX | Notificacao de novo contato (teste)',
    name: 'MFX - Alertas de Leads',
    body: montarCorpoEmail_('Lead de teste', '(00) 90000-0000', 'teste@example.com')
  });
  Logger.log('E-mail de teste solicitado ao MailApp. Verifique sua caixa de entrada e spam.');
}

function montarCorpoEmail_(nome, whatsapp, email) {
  return [
    'Novo contato recebido - Alçar Serviços Elétricos',
    '',
    'Esta é uma notificação automática sobre o cadastro de um novo contato.',
    '',
    'Nome: ' + limpar_(nome),
    'WhatsApp: ' + limpar_(whatsapp),
    'E-mail: ' + limpar_(email),
    '',
    'Consulte a planilha de leads para acompanhar o atendimento.',
    '',
    'Ambiente de testes MFX — utilize apenas dados fictícios.'
  ].join('\n');
}

function lerDestinatarioEmail_() {
  const destinatario = (PropertiesService.getScriptProperties()
    .getProperty('EMAIL_ALERT_RECIPIENT') || '').trim();
  if (!/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(destinatario)) {
    throw new Error('Configure EMAIL_ALERT_RECIPIENT com um único e-mail válido.');
  }
  return destinatario;
}

/** Envia e-mails apenas das linhas ainda sem StatusEmail; E/F ficam intocados. */
function processarEmailsTeste() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  try {
    const sh = obterAbaTeste_();
    if (!sh || sh.getLastRow() < 2) return;
    const destinatario = lerDestinatarioEmail_();
    const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 8).getValues();
    rows.forEach((row, index) => {
      const linha = index + 2;
      const nome = row[COL.nome - 1];
      const whatsapp = row[COL.whatsapp - 1];
      const email = row[COL.email - 1];
      const status = row[COL.statusEmail - 1];
      if (status || !nome || !whatsapp || !email) return;

      // Marca antes de enviar para não repetir automaticamente após interrupções.
      sh.getRange(linha, COL.statusEmail).setValue('EM_ENVIO');
      SpreadsheetApp.flush();
      try {
        if (MailApp.getRemainingDailyQuota() < 1) {
          throw new Error('Limite diário de e-mails atingido.');
        }
        MailApp.sendEmail({
          to: destinatario,
          subject: 'MFX | Novo contato recebido (teste) - ' + limpar_(nome),
          name: 'MFX - Alertas de Leads',
          body: montarCorpoEmail_(nome, whatsapp, email)
        });
        sh.getRange(linha, COL.statusEmail).setValue('ENVIADO');
        sh.getRange(linha, COL.retornoEmail)
          .setValue('MailApp aceitou o envio; a entrega não foi confirmada.');
      } catch (error) {
        sh.getRange(linha, COL.statusEmail).setValue('ERRO');
        sh.getRange(linha, COL.retornoEmail).setValue(String(error).slice(0, 350));
      }
    });
  } finally {
    lock.releaseLock();
  }
}

/** Processa notificações do WhatsApp com template aprovado, independentemente do e-mail. */
function processarLeadsTeste() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  try {
    const sh = obterAbaTeste_();
    if (!sh || sh.getLastRow() < 2) return;
    const config = lerConfigMeta_();
    if (!config.template) {
      throw new Error('Configure META_TEMPLATE_NAME com o modelo aprovado.');
    }
    const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 8).getValues();
    rows.forEach((row, index) => {
      const linha = index + 2;
      const nome = row[COL.nome - 1];
      const whatsapp = row[COL.whatsapp - 1];
      const email = row[COL.email - 1];
      const status = row[COL.statusWhatsApp - 1];
      if (status || !nome || !whatsapp || !email) return;

      sh.getRange(linha, COL.statusWhatsApp).setValue('EM_ENVIO');
      SpreadsheetApp.flush();
      const payload = {
        messaging_product: 'whatsapp',
        to: config.destinatario,
        type: 'template',
        template: {
          name: config.template,
          language: { code: config.lingua },
          components: [{
            type: 'body',
            parameters: [
              { type: 'text', text: limpar_(nome) },
              { type: 'text', text: limpar_(whatsapp) },
              { type: 'text', text: limpar_(email) }
            ]
          }]
        }
      };
      try {
        const retorno = chamarMeta_(config, payload);
        sh.getRange(linha, COL.statusWhatsApp).setValue('ENVIADO');
        sh.getRange(linha, COL.retornoWhatsApp)
          .setValue(retorno.messages?.[0]?.id || 'API aceitou; sem ID de mensagem.');
      } catch (error) {
        sh.getRange(linha, COL.statusWhatsApp).setValue('ERRO');
        sh.getRange(linha, COL.retornoWhatsApp).setValue(String(error).slice(0, 350));
      }
    });
  } finally {
    lock.releaseLock();
  }
}

/** Depois da aprovação do template, um único gatilho poderá executar os dois canais. */
function processarNotificacoesTeste() {
  processarEmailsTeste();
  processarLeadsTeste();
}

/**
 * SOMENTE DEPOIS da aprovação do template da Meta e de testar cada canal.
 * Cria um único gatilho de verificação periódica; não o execute agora.
 */
function ativarNotificacoesTeste() {
  prepararPlanilhaTeste();
  lerDestinatarioEmail_();
  const config = lerConfigMeta_();
  if (!config.template) throw new Error('O template do WhatsApp ainda não foi configurado.');
  const existe = ScriptApp.getProjectTriggers()
    .some(t => t.getHandlerFunction() === 'processarNotificacoesTeste');
  if (!existe) {
    ScriptApp.newTrigger('processarNotificacoesTeste').timeBased().everyMinutes(1).create();
  }
  Logger.log('Gatilho único criado. Desative-o em Acionadores ao terminar os testes.');
}

/** Encerra a automação de teste sem apagar registros. */
function desativarNotificacoesTeste() {
  ScriptApp.getProjectTriggers().forEach(t => {
    if (t.getHandlerFunction() === 'processarNotificacoesTeste' ||
        t.getHandlerFunction() === 'processarLeadsTeste') {
      ScriptApp.deleteTrigger(t);
    }
  });
}

function limpar_(valor) {
  return String(valor ?? '').replace(/[\r\n\t]/g, ' ').trim().slice(0, 180) ||
    'Não informado';
}

function lerConfigMeta_() {
  const p = PropertiesService.getScriptProperties();
  const token = p.getProperty('META_ACCESS_TOKEN');
  const id = p.getProperty('META_PHONE_NUMBER_ID');
  const destinatario = p.getProperty('META_RECIPIENT');
  const versao = p.getProperty('META_GRAPH_VERSION');
  if (!token || !id || !destinatario || !versao) {
    throw new Error('Configure as propriedades META_* do WhatsApp.');
  }
  if (!/^v\d+\.\d+$/.test(versao)) {
    throw new Error('META_GRAPH_VERSION inválida (exemplo: v25.0).');
  }
  if (!/^\d{10,15}$/.test(destinatario)) {
    throw new Error('META_RECIPIENT exige DDI + DDD + número, somente dígitos.');
  }
  return {
    token, id, destinatario, versao,
    template: p.getProperty('META_TEMPLATE_NAME'),
    lingua: p.getProperty('META_TEMPLATE_LANGUAGE') || 'pt_BR'
  };
}

function chamarMeta_(config, payload) {
  const url = 'https://graph.facebook.com/' + config.versao + '/' +
    encodeURIComponent(config.id) + '/messages';
  const response = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + config.token },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });
  const status = response.getResponseCode();
  let data = {};
  try { data = JSON.parse(response.getContentText()); } catch (e) {}
  if (status < 200 || status >= 300 || data.error) {
    throw new Error('Meta HTTP ' + status + ': ' +
      (data.error?.message || 'Erro sem detalhes retornados'));
  }
  return data;
}
