import {createHash,createHmac,timingSafeEqual,randomBytes,createCipheriv,createDecipheriv} from 'node:crypto';
import {brotliCompressSync,brotliDecompressSync} from 'node:zlib';
export function signatureOK(raw,timestamp,signature,secret,now=Date.now()){
  if(!secret||!/^\d+$/.test(timestamp||'')||Math.abs(now/1000-Number(timestamp))>300)return false;
  const expected='v1='+createHmac('sha256',secret).update(timestamp+'.').update(raw).digest('hex');
  return (signature||'').split(',').some(s=>{const a=Buffer.from(s.trim()),b=Buffer.from(expected);return a.length===b.length&&timingSafeEqual(a,b);});
}
// O callback é opaco e autenticado. Não contém e-mail, telefone, CPF ou cartão.
export function contextToken(agent,key,now=Date.now()){
  if(!key||!agent)return null;
  const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',Buffer.from(key,'hex'),iv);
  const compressed=brotliCompressSync(Buffer.from(JSON.stringify({u:agent,t:Math.floor(now/1000)})));
  const ciphertext=Buffer.concat([cipher.update(compressed),cipher.final()]);
  const token=Buffer.concat([iv,cipher.getAuthTag(),ciphertext]).toString('base64url');
  return token.length<=255?token:null;
}
export function readContext(token,key,now=Date.now()){
  try{if(!key||!token||token.length>255)return null;const b=Buffer.from(token,'base64url');
    const decipher=createDecipheriv('aes-256-gcm',Buffer.from(key,'hex'),b.subarray(0,12));decipher.setAuthTag(b.subarray(12,28));
    const json=brotliDecompressSync(Buffer.concat([decipher.update(b.subarray(28)),decipher.final()]),{maxOutputLength:4096});
    const c=JSON.parse(json);return typeof c.u==='string'&&c.u.length<=2048&&c.t<=now/1000+60&&now/1000-c.t<7*86400?c:null;
  }catch{return null;}
}
const hash=s=>createHash('sha256').update(s).digest('hex');
export function paymentEvents(payload,{allowed,key,now=Date.now()}){
  if(!['pix_gerado','purchase_refused','purchase_approved'].includes(payload.event))return [];
  return (Array.isArray(payload.data)?payload.data:[payload.data]).filter(Boolean).flatMap(d=>{
    if(!allowed.has(d.product?.id)||!d.id||!['pix','credit_card','debit_card','threeDs'].includes(d.paymentMethod))return [];
    if(d.offer_type==='orderbump')return []; // Um preenchimento de pagamento por pedido principal/upgrade.
    const context=readContext(d.callback,key,now);if(!context)return [];
    const time=Math.floor(Date.parse(d.createdAt)/1000);if(!Number.isFinite(time)||time>now/1000+60||now/1000-time>7*86400)return [];
    const ud={client_user_agent:context.u},email=(d.customer?.email||'').trim().toLowerCase(),phone=(d.customer?.phone||'').replace(/\D/g,'');
    if(email)ud.em=[hash(email)];if(phone)ud.ph=[hash(phone)];if(d.fbp)ud.fbp=d.fbp;if(d.fbc)ud.fbc=d.fbc;
    if(!email&&!phone&&!d.fbp&&!d.fbc)return [];
    let source='https://pay.cakto.com.br/';try{const u=new URL(d.checkoutUrl);if(u.hostname==='pay.cakto.com.br')source=u.origin+u.pathname;}catch{}
    return [{event_name:'AddPaymentInfo',event_id:'cqr:payment-info:'+d.id,event_time:time,action_source:'website',event_source_url:source,user_data:ud,
      custom_data:{currency:d.currency||'BRL',content_ids:[d.product.id],content_type:'product',payment_method:d.paymentMethod}}];
  });
}
