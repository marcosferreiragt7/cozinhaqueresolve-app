(function(W,D){
  'use strict';var C=W.CQR_OFERTA||{},modal=D.getElementById('aviso');
  var keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','fbclid','ad_id','adset_id','campaign_id','placement','src','sck'];
  var params=new URLSearchParams(W.location.search),saved={};
  try{var record=JSON.parse(localStorage.getItem('cqr:almocos:origem')||'null');if(record&&Date.now()-record.at<30*864e5)saved=record.params||{};}catch(e){}
  keys.forEach(function(k){if(params.has(k))saved[k]=params.get(k);});
  try{localStorage.setItem('cqr:almocos:origem',JSON.stringify({at:Date.now(),params:saved}));}catch(e){}
  function event(name,data,custom){if(!C.ativo||!W.fbq)return;W.fbq(custom?'trackCustom':'track',name,Object.assign({content_ids:[C.produto],content_type:'product',content_name:'Almoços Fitness que Resolvem'},data||{}));}
  var qualified=false,rolled=false;
  function qualify(source){if(qualified)return;qualified=true;event('ViewContent',{engagement_source:source});}
  function checkout(plan){var u=new URL(C.checkout[plan]);keys.forEach(function(k){if(saved[k])u.searchParams.set(k,saved[k]);});if(!u.searchParams.has('sck'))u.searchParams.set('sck',[saved.utm_source,saved.utm_campaign,saved.utm_content].filter(Boolean).join('|')||'almocos_direto');return u.toString();}
  if(C.ativo){
    if(!W.fbq){var n=W.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};if(!W._fbq)W._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];var s=D.createElement('script');s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js';D.head.appendChild(s);}
    W.fbq('init',C.pixel);event('PageView');
    W.addEventListener('scroll',function(){var height=D.documentElement.scrollHeight-W.innerHeight;if(!rolled&&height>0&&W.scrollY/height>=0.5){rolled=true;qualify('scroll_50');event('RolouPagina',{percentual:50},true);}}, {passive:true});
  }
  D.querySelectorAll('[data-plan]').forEach(function(b){b.addEventListener('click',async function(){var plan=b.dataset.plan;
    if(!C.ativo){D.getElementById('aviso-titulo').textContent=plan+' · em preparação';modal.showModal();return;}
    qualify('clique_comprar');event('CliqueComprar',{plano:plan,valor:plan==='Premium'?29.9:19.9,currency:'BRL'},true);
    // InitiateCheckout é emitido pela Cakto na chegada; clique na página não duplica a etapa.
    b.disabled=true;var destination=new URL(checkout(plan));
    try{var response=await fetch('/api/payment-context',{method:'POST',signal:AbortSignal.timeout(1800)});if(response.ok){var context=await response.json();if(context.callback)destination.searchParams.set('callback',context.callback);}}catch(e){}
    W.location.assign(destination.toString());
  });});
  D.getElementById('fechar').addEventListener('click',function(){modal.close();});
})(window,document);
