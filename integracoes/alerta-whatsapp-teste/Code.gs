/**
 * Alçar 2.0 — PROTÓTIPO DE TESTE (não é a integração de produção).
 * Execute SOMENTE numa planilha de testes com dados fictícios.
 * Nenhum segredo ou telefone deve ser escrito neste arquivo/GitHub.
 *
 * Propriedades de script obrigatórias:
 * META_ACCESS_TOKEN, META_PHONE_NUMBER_ID, META_RECIPIENT,
 * META_GRAPH_VERSION (ex.: a versão disponível na documentação da sua conta)
 * Para alertas reais de teste: META_TEMPLATE_NAME e META_TEMPLATE_LANGUAGE
 */
const ABA_TESTES = 'LeadsTeste';
const COL = {data:1,nome:2,whatsapp:3,email:4,status:5,retorno:6};

/** Cria cabeçalho e um gatilho a cada minuto, sem duplicar gatilhos. */
function prepararPlanilhaTeste() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Vincule o script a uma planilha de testes.');
  const sh = ss.getSheetByName(ABA_TESTES) || ss.insertSheet(ABA_TESTES);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Data','Nome','WhatsApp','Email','Status','Retorno']);
    sh.setFrozenRows(1);
  }
  const existe = ScriptApp.getProjectTriggers()
    .some(t => t.getHandlerFunction() === 'processarLeadsTeste');
  if (!existe) ScriptApp.newTrigger('processarLeadsTeste').timeBased().everyMinutes(1).create();
}

/** Adiciona uma linha inteiramente fictícia, para simular chegada de lead. */
function inserirLeadFicticio() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss && ss.getSheetByName(ABA_TESTES);
  if (!sh) throw new Error('Execute prepararPlanilhaTeste() primeiro.');
  sh.appendRow([new Date(),'Lead de teste','(00) 90000-0000','teste@example.com','','']);
}

/** Primeiro teste de conectividade: usa o template de teste hello_world. */
function testarConexaoWhatsApp() {
  const config = lerConfig();
  const payload = {
    messaging_product:'whatsapp',
    to:config.destinatario,
    type:'template',
    template:{name:'hello_world',language:{code:'en_US'}}
  };
  const resposta = chamarMeta(config,payload);
  Logger.log('Mensagem de teste aceita pela API. ID: ' + (resposta.messages?.[0]?.id || 'não retornado'));
}

/**
 * Processa novas linhas de teste, sem reenviar ENVIADO/EM_ENVIO/ERRO.
 * Em caso de erro, exige verificação e intervenção manual: não reenvia automaticamente.
 */
function processarLeadsTeste() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss && ss.getSheetByName(ABA_TESTES);
    if (!sh || sh.getLastRow() < 2) return;
    const config = lerConfig();
    if (!config.template) throw new Error('Configure META_TEMPLATE_NAME antes de habilitar alertas de lead.');
    const rows = sh.getRange(2,1,sh.getLastRow()-1,6).getValues();
    rows.forEach((row,index)=>{
      const linha = index+2;
      const [data,nome,whatsapp,email,status] = row;
      if (status || !nome || !whatsapp || !email) return;
      sh.getRange(linha,COL.status).setValue('EM_ENVIO');
      SpreadsheetApp.flush();
      const payload = {
        messaging_product:'whatsapp',
        to:config.destinatario,
        type:'template',
        template:{
          name:config.template,
          language:{code:config.lingua},
          components:[{
            type:'body',
            parameters:[
              {type:'text',text:limpar(nome)},
              {type:'text',text:limpar(whatsapp)},
              {type:'text',text:limpar(email)}
            ]
          }]
        }
      };
      try {
        const resultado = chamarMeta(config,payload);
        sh.getRange(linha,COL.status).setValue('ENVIADO');
        sh.getRange(linha,COL.retorno).setValue(resultado.messages?.[0]?.id || 'API aceitou; ID indisponível');
      } catch(err) {
        sh.getRange(linha,COL.status).setValue('ERRO');
        sh.getRange(linha,COL.retorno).setValue(String(err).slice(0,350));
      }
    });
  } finally { lock.releaseLock(); }
}

function limpar(valor) {
  return String(valor ?? '').replace(/[\r\n\t]/g,' ').trim().slice(0,180) || 'Não informado';
}

function lerConfig() {
  const p = PropertiesService.getScriptProperties();
  const token=p.getProperty('META_ACCESS_TOKEN');
  const id=p.getProperty('META_PHONE_NUMBER_ID');
  const to=p.getProperty('META_RECIPIENT');
  const versao=p.getProperty('META_GRAPH_VERSION');
  if (!token || !id || !to || !versao) throw new Error('Configure as 4 propriedades META_* obrigatórias em Configurações do projeto > Propriedades do script.');
  if (!/^v\d+\.\d+$/.test(versao)) throw new Error('META_GRAPH_VERSION deve seguir o formato vXX.0.');
  if (!/^\d{10,15}$/.test(to)) throw new Error('META_RECIPIENT deve ter DDI e DDD, somente dígitos, sem +.');
  return {
    token,id,destinatario:to,versao,
    template:p.getProperty('META_TEMPLATE_NAME'),
    lingua:p.getProperty('META_TEMPLATE_LANGUAGE') || 'pt_BR'
  };
}

function chamarMeta(config,payload) {
  const url='https://graph.facebook.com/'+config.versao+'/'+encodeURIComponent(config.id)+'/messages';
  const response=UrlFetchApp.fetch(url,{
    method:'post',
    contentType:'application/json',
    headers:{Authorization:'Bearer '+config.token},
    payload:JSON.stringify(payload),
    muteHttpExceptions:true
  });
  const status=response.getResponseCode();
  let data={};
  try { data=JSON.parse(response.getContentText()); } catch(e) {}
  if (status<200 || status>=300 || data.error) {
    throw new Error('Meta HTTP '+status+': '+(data.error?.message || 'Erro sem detalhes retornados'));
  }
  return data;
}
