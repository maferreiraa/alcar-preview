/**
 * Luísa Santana | MFX Creativee — integração opcional de leads
 * Arquivo MODELO de Google Apps Script (o GitHub não implanta este código).
 *
 * Para receber contatos reais: vincule a uma planilha Google autorizada;
 * configure propriedades e publique um Web App /exec, depois da homologação.
 * Até lá, LIVE_ENABLED=false e ALERTS_ENABLED=false: nenhuma linha real,
 * nenhum e-mail e nenhum WhatsApp serão enviados por este arquivo.
 *
 * NÃO ARMAZENE TOKENS NEM ENDEREÇOS PRIVADOS NESTE CÓDIGO PÚBLICO.
 */

const LUISA_ABA = 'LeadsLuisa';
const CABECALHO = [
  'Data', 'Nome', 'WhatsApp', 'E-mail', 'Página de origem',
  'Imóvel', 'Request ID', 'Status WhatsApp', 'Retorno WhatsApp',
  'Status e-mail', 'Retorno e-mail', 'Consentimento'
];

const C = {
  data:1, nome:2, whatsapp:3, email:4, pagina:5, imovel:6, request:7,
  statusWa:8, retornoWa:9, statusEmail:10, retornoEmail:11, consentimento:12
};

function propriedade_(nome) {
  return String(PropertiesService.getScriptProperties().getProperty(nome) || '').trim();
}
function ativado_(chave) { return propriedade_(chave) === 'true'; }

function abaLuisa_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Crie este Apps Script vinculado à planilha de teste.');
  return ss.getSheetByName(LUISA_ABA);
}

function prepararAbaLuisa() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Vincule o script a uma planilha.');
  const sh = ss.getSheetByName(LUISA_ABA) || ss.insertSheet(LUISA_ABA);
  if (!sh.getLastRow()) {
    sh.appendRow(CABECALHO);
    sh.setFrozenRows(1);
    sh.getRange('C:C').setNumberFormat('@');
  }
  Logger.log('Planilha preparada. Nenhuma integração ou gatilho foi ativado.');
}

function limpar_(value, limit) {
  return String(value || '').replace(/[\r\n\t]/g, ' ').trim().slice(0, limit || 200);
}
function paraCelula_(v) {
  const s = limpar_(v, 400);
  return /^[=+\-@]/.test(s) ? "'" + s : s; // evita interpretação como fórmula no Sheets
}
function linkWhatsapp_(value) {
  let raw=String(value || '').replace(/\D/g,'');
  if (raw.length === 10 || raw.length === 11) raw='55'+raw;
  if (!/^55[1-9]\d{9,10}$/.test(raw)) return '';
  return 'https://wa.me/'+raw;
}
function linkNaLinha_(sh, linha, telefone) {
  const url=linkWhatsapp_(telefone);
  if (!url) return;
  sh.getRange(linha,C.whatsapp).setRichTextValue(
    SpreadsheetApp.newRichTextValue().setText(String(telefone))
      .setLinkUrl(url).build()
  );
}
function JSONResposta_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function validarLead_(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) throw new Error('JSON inválido');
  const nome=limpar_(p.nome,120);
  const email=limpar_(p.email,150);
  const telefone=String(p.whatsapp||'').replace(/\D/g,'');
  const pagina=limpar_(p.url,400);
  const imovel=limpar_(p.origem,150);
  const request=limpar_(p.requestId,100);
  if (p.website) throw new Error('Solicitação não aceita');
  if (p.consentimento !== true) throw new Error('Consentimento obrigatório');
  if (nome.length<2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Nome ou e-mail inválido');
  if (!linkWhatsapp_(telefone)) throw new Error('WhatsApp inválido');
  if (!/^https:\/\/maferreiraa\.github\.io\/alcar-preview\/portfolio\/luisa\/imovel\/\?id=[a-z0-9-]+$/.test(pagina)) {
    throw new Error('Página de origem inválida');
  }
  if (!imovel || !request) throw new Error('Faltam origem e ID da solicitação');
  return {nome,email,telefone,pagina,imovel,request};
}

/**
 * Recepção pública. Exige configuração LIVE_ENABLED = true e implantação
 * como Web App. Este modo NÃO foi ativado nesta prévia.
 * Defesas básicas de formato e duplicidade; produção deve ter anti-spam
 * adicional (rate limiting/CAPTCHA) e aviso de privacidade revisado.
 */
function doPost(e) {
  if (!ativado_('LIVE_ENABLED')) return JSONResposta_({ok:false,error:'Ambiente desativado'});
  const lock=LockService.getScriptLock();
  if (!lock.tryLock(10000)) return JSONResposta_({ok:false,error:'Tente novamente'});
  try {
    const payload=JSON.parse(e && e.postData && e.postData.contents || '{}');
    const lead=validarLead_(payload);
    const sh=abaLuisa_();
    if(!sh) throw new Error('Execute prepararAbaLuisa primeiro');
    const cache=CacheService.getScriptCache();
    const key='luisa-'+lead.request.replace(/[^a-zA-Z0-9_-]/g,'').slice(0,72);
    if(cache.get(key)) return JSONResposta_({ok:true,duplicate:true});
    const existentes=sh.getLastRow()>1
      ? sh.getRange(2,C.request,sh.getLastRow()-1,1).getValues().flat() : [];
    if(existentes.includes(lead.request)) return JSONResposta_({ok:true,duplicate:true});
    const row=sh.getLastRow()+1;
    sh.getRange(row,C.whatsapp).setNumberFormat('@');
    sh.appendRow([
      new Date(),paraCelula_(lead.nome),lead.telefone,paraCelula_(lead.email),
      paraCelula_(lead.pagina),paraCelula_(lead.imovel),paraCelula_(lead.request),
      '', '', '', '', 'Sim'
    ]);
    linkNaLinha_(sh,row,lead.telefone);
    cache.put(key,'1',3600);
    return JSONResposta_({ok:true,received:true});
  } catch(error) {
    Logger.log('Falha no recebimento: '+String(error));
    return JSONResposta_({ok:false,error:'Não foi possível registrar a solicitação'});
  } finally { lock.releaseLock(); }
}

function escaparHtml_(value) {
  return String(value || '').replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
function htmlEmail_(p) {
  const url=linkWhatsapp_(p.whatsapp);
  return '<div style="font:15px/1.7 Arial,sans-serif;color:#203b32;max-width:640px">' +
    '<h2>Novo interesse em imóvel — Luísa Imóveis</h2>' +
    '<p><strong>Nome:</strong> '+escaparHtml_(p.nome)+'</p>'+
    '<p><strong>WhatsApp:</strong> '+escaparHtml_(p.whatsapp)+'</p>'+
    '<p><strong>E-mail:</strong> '+escaparHtml_(p.email)+'</p>'+
    '<p><strong>Imóvel:</strong> '+escaparHtml_(p.imovel)+'</p>'+
    '<p><strong>Página de origem:</strong> <a href="'+escaparHtml_(p.pagina)+'">'+escaparHtml_(p.pagina)+'</a></p>'+
    (url?'<p><a href="'+url+'" style="background:#1b8655;color:#fff;padding:12px 16px;text-decoration:none;border-radius:6px">Abrir WhatsApp do interessado</a></p>':'')+
    '<p style="font-size:12px">Notificação automática. Confirme dados e consentimento antes de contato.</p></div>';
}
function corpoEmail_(p) {
  return [
    'Novo interesse em imóvel — Luísa Imóveis','','Nome: '+p.nome,
    'WhatsApp: '+p.whatsapp,'E-mail: '+p.email,
    'Imóvel: '+p.imovel,'Página de origem: '+p.pagina,
    'Conversar com interessado: '+linkWhatsapp_(p.whatsapp)
  ].join('\n');
}

function configMeta_() {
  const token=propriedade_('META_ACCESS_TOKEN');
  const phoneId=propriedade_('META_PHONE_NUMBER_ID');
  const target=propriedade_('META_RECIPIENT');
  const name=propriedade_('META_TEMPLATE_NAME');
  const version=propriedade_('META_GRAPH_VERSION') || 'v25.0';
  if(!token || !/^\d+$/.test(phoneId)||!/^\d{12,15}$/.test(target) ||
     !name || !/^v\d+\.\d+$/.test(version)){
    throw new Error('Configure Meta Cloud API e o modelo aprovado');
  }
  return {token,phoneId,target,name,version,
    language:propriedade_('META_TEMPLATE_LANGUAGE')||'pt_BR'};
}
function enviarMeta_(p) {
  const cfg=configMeta_();
  // O modelo de mensagem da Meta deve ter QUATRO variáveis no corpo:
  // {{1}} nome, {{2}} WhatsApp, {{3}} e-mail, {{4}} imóvel/origem.
  const body={
    messaging_product:'whatsapp',to:cfg.target,type:'template',
    template:{name:cfg.name,language:{code:cfg.language},
      components:[{type:'body',parameters:[
        {type:'text',text:p.nome},
        {type:'text',text:p.whatsapp},
        {type:'text',text:p.email},
        {type:'text',text:p.imovel+' — '+p.pagina.slice(0,220)}
      ]}]}
  };
  const res=UrlFetchApp.fetch(
    'https://graph.facebook.com/'+cfg.version+'/'+cfg.phoneId+'/messages',{
    method:'post',contentType:'application/json',muteHttpExceptions:true,
    headers:{Authorization:'Bearer '+cfg.token},payload:JSON.stringify(body)
  });
  const json=JSON.parse(res.getContentText()||'{}');
  if(res.getResponseCode()<200||res.getResponseCode()>=300||json.error){
    throw new Error('Meta HTTP '+res.getResponseCode()+': '+(json.error?.message||'Falha no envio'));
  }
  return json.messages?.[0]?.id || 'Aceito pela API, sem ID';
}

function processarNotificacoesLuisa() {
  if(!ativado_('ALERTS_ENABLED')) {
    Logger.log('Alertas desativados nas propriedades do script');
    return;
  }
  const sh=abaLuisa_();
  if (!sh || sh.getLastRow()<2)return;
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000)) return;
  try {
    const values=sh.getRange(2,1,sh.getLastRow()-1,CABECALHO.length).getValues();
    const emailTo=propriedade_('EMAIL_ALERT_RECIPIENT');
    values.forEach((row,index)=>{
      const rowNumber=index+2;
      const p={nome:String(row[C.nome-1]),whatsapp:String(row[C.whatsapp-1]),
        email:String(row[C.email-1]),pagina:String(row[C.pagina-1]),
        imovel:String(row[C.imovel-1])};
      if(!p.nome||!p.whatsapp||!p.email||!p.pagina||!p.imovel)return;
      // E-mail e WhatsApp têm estados INDEPENDENTES.
      if(!row[C.statusEmail-1] && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTo)){
        sh.getRange(rowNumber,C.statusEmail).setValue('EM_ENVIO');
        SpreadsheetApp.flush();
        try{
          if(MailApp.getRemainingDailyQuota()<1) throw new Error('Cota de e-mail esgotada');
          MailApp.sendEmail({to:emailTo,name:'MFX | Luísa Imóveis',
            subject:'Novo interesse: '+p.imovel.slice(0,80),
            body:corpoEmail_(p),htmlBody:htmlEmail_(p)});
          sh.getRange(rowNumber,C.statusEmail).setValue('ENVIADO');
          sh.getRange(rowNumber,C.retornoEmail).setValue('Aceito pelo MailApp; entrega não confirmada.');
        }catch(e){
          sh.getRange(rowNumber,C.statusEmail).setValue('ERRO');
          sh.getRange(rowNumber,C.retornoEmail).setValue(String(e).slice(0,320));
        }
      }
      if(!row[C.statusWa-1]){
        sh.getRange(rowNumber,C.statusWa).setValue('EM_ENVIO');
        SpreadsheetApp.flush();
        try{
          const id=enviarMeta_(p);
          sh.getRange(rowNumber,C.statusWa).setValue('ENVIADO');
          sh.getRange(rowNumber,C.retornoWa).setValue('API aceitou: '+id);
        }catch(e){
          sh.getRange(rowNumber,C.statusWa).setValue('ERRO');
          sh.getRange(rowNumber,C.retornoWa).setValue(String(e).slice(0,320));
        }
      }
    });
  } finally {lock.releaseLock();}
}

/** Inserir APENAS lead fictício; não envia mensagens nem cria gatilhos. */
function inserirLeadFicticioLuisa() {
  const sh=abaLuisa_();
  if(!sh)throw new Error('Execute prepararAbaLuisa primeiro');
  sh.appendRow([
    new Date(),'Lead fictício','(00) 90000-0000','teste@example.com',
    'https://maferreiraa.github.io/alcar-preview/portfolio/luisa/imovel/?id=casarao-janelas-verdes',
    'O casarão das janelas verdes','teste-ficticio-'+Date.now(),
    '','', '','', 'Sim'
  ]);
}
/** Desative imediatamente qualquer gatilho criado manualmente para o teste. */
function desativarGatilhosLuisa(){
  ScriptApp.getProjectTriggers().forEach(t=>{
    if(t.getHandlerFunction()==='processarNotificacoesLuisa')ScriptApp.deleteTrigger(t);
  });
}