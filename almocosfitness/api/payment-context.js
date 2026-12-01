import {contextToken} from '../lib/payment-tracking.js';
export async function POST(request){
  const origin=request.headers.get('origin');if(origin!==new URL(request.url).origin)return new Response('Forbidden',{status:403});
  const key=process.env.CHECKOUT_CONTEXT_KEY;if(!key||!/^[a-f0-9]{64}$/.test(key))return new Response('Unavailable',{status:503});
  const token=contextToken(request.headers.get('user-agent'),key);
  return Response.json({callback:token},{headers:{'Cache-Control':'no-store'}});
}
