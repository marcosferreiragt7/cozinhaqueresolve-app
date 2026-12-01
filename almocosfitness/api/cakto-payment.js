import {signatureOK,paymentEvents} from '../lib/payment-tracking.js';
export async function POST(request){
  const secret=process.env.CAKTO_WEBHOOK_SECRET,token=process.env.META_ACCESS_TOKEN,key=process.env.CHECKOUT_CONTEXT_KEY;
  const ids=(process.env.CAKTO_PRODUCT_IDS||'').split(',').filter(Boolean);
  if(!secret||!token||!key||!ids.length)return new Response('Unavailable',{status:503});
  if(Number(request.headers.get('content-length')||0)>250000)return new Response('Too large',{status:413});
  const raw=Buffer.from(await request.arrayBuffer());if(raw.length>250000)return new Response('Too large',{status:413});
  if(!signatureOK(raw,request.headers.get('x-cakto-timestamp'),request.headers.get('x-cakto-signature'),secret))return new Response('Unauthorized',{status:401});
  let payload;try{payload=JSON.parse(raw.toString('utf8'));}catch{return new Response('Invalid JSON',{status:400});}
  const events=paymentEvents(payload,{allowed:new Set(ids),key});
  if(!events.length)return Response.json({accepted:0});
  // Purchase continua exclusivamente na integração nativa da Cakto: sem duplicação.
  const data={data:events,access_token:token};if(process.env.META_TEST_EVENT_CODE)data.test_event_code=process.env.META_TEST_EVENT_CODE;
  try{
    const result=await fetch('https://graph.facebook.com/v25.0/1727998194935547/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(10000)});
    if(!result.ok){console.error('payment_tracking_meta_status',result.status);return new Response('Upstream unavailable',{status:502});}
    const confirmation=await result.json();if(confirmation.events_received!==events.length){console.error('payment_tracking_count_mismatch');return new Response('Upstream incomplete',{status:502});}
    return Response.json({accepted:events.length});
  }catch{console.error('payment_tracking_delivery_failed');return new Response('Upstream unavailable',{status:502});}
}
