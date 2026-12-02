/* Integra as novas coleções ao app existente sem alterar os acessos legados. */
(function (W) {
  'use strict';
  var A, P = W.CQR_COLECOES_NOVAS = {};
  function define(id, data) {
    P[id] = Object.assign({id:id, essencial:id, premium:id+'_premium', pagina:'https://almocofitness.vercel.app/', checkout:{}, gratis:[], publicado:false}, data);
  }
  define('almocos', {nome:'Almoços Fitness que Resolvem',emoji:'🍲',cor:'#963F26',capa:W.CQR_CAPAS_COLECOES.almocos,
    gratis:['af-frango-xadrez-de-panela','af-carne-moida-com-abobrinha-e-feijao','af-omelete-de-brocolis-com-ricota'],
    checkout:W.ALMOCOS.checkout});
  Object.keys(W.ALMOCOS_COMPLEMENTOS_DATA || {}).forEach(function (id) {
    var d=W.ALMOCOS_COMPLEMENTOS_DATA[id], existing=W.COLECOES.find(function(c){return c.id===id;});
    define(id,{nome:d.nome,emoji:d.emoji,capa:d.foto,gratis:({sobremesas:['cqs-001','cqs-011','cqs-021'],cafes:['cqc-001','cqc-021','cqc-041'],lanches:['cql-001','cql-011','cql-021'],airfit:['af-maca-recheada','af-banana-mel','af-cookie-gigante']})[id],cor:({sobremesas:'#933D60',cafes:'#A26426',lanches:'#BC542C',airfit:'#3C6871'})[id],
      pagina:'https://app.cozinhaqueresolve.com/#/c/'+id,precoBump:d.precoBump});
    if (!existing) W.COLECOES.push({id:id,nome:d.nome,emoji:d.emoji,capa:P[id].capa,cor:P[id].cor,produto:id,rascunho:true,
      desc:'50 receitas no Essencial ou 150 no Premium, com bônus e desafio semanal dentro do app.',foot:'Receitas da Cozinha que Resolve. Tempos de preparo estimados; confira ingredientes e rótulos para suas restrições.'});
    if(existing&&W.CQR_CAPAS_COLECOES[id])existing.capa=P[id].capa;
    // As 20 fichas airfit antigas permanecem exatamente com os mesmos IDs e direitos.
    var ids=new Set(W.RECEITAS.map(function(r){return r.id;}));
    d.receitas.forEach(function(r,i){if(!ids.has(r.id)) W.RECEITAS.push(Object.assign({},r,{premium:i<50?id:id+'_premium'}));});
    W.SECOES[id]=Array.from(new Set(W.RECEITAS.filter(function(r){return r.col===id;}).map(function(r){return r.sec;})));
    (d.guias||[]).forEach(function(g){if(!W.GUIAS.some(function(x){return x.id===g.id;})) W.GUIAS.push(g);});
  });
  function own(p){return A.temAcesso(p.essencial)||A.temAcesso(p.premium);}
  function prem(p){return A.temAcesso(p.premium);}
  function shown(p){return A.colVisivel(A.col(p.id));}
  function link(p,plan,place){return p.checkout[plan]?A.pnUrl(p.checkout[plan],place,p.id):p.pagina;}
  function promo(id,place){
    var p=P[id]; if(!p||!p.publicado||!shown(p))return '';var e=A.esc;
    if(prem(p))return '';
    var upgrade=own(p), title=upgrade?'Complete sua coleção por + R$ 10':'Escolha sua coleção';
    return '<section class="box planos"><h2>'+title+'</h2><p>'+e(p.nome)+'</p>'+(upgrade?
      '<p>Mais 100 receitas, 10 bônus adicionais e acesso à Central PRO. Pagamento único.</p><a class="cta lime" href="'+e(link(p,'upgrade',place))+'">Liberar o Premium · + R$ 10 →</a>':
      '<div class="plano"><h3>Essencial · R$ 19,90</h3><p>50 receitas, 5 bônus, desafio semanal e acesso vitalício.</p><a class="cta" href="'+e(link(p,'essencial',place))+'">Escolher Essencial →</a></div><div class="plano top"><h3>Premium · R$ 29,90</h3><p>150 receitas, 15 bônus, desafio semanal, Central PRO e acesso vitalício.</p><a class="cta lime" href="'+e(link(p,'premium',place))+'">Escolher Premium →</a></div>')+
      '<a class="already" href="#/minhas">Já comprei · liberar meu acesso →</a></section>';
  }
  W.CQR_NOVAS_PROMO=promo;
  W.CQR_NOVAS_LOCK=function(id,name){var p=P[id];return '<a class="btn" href="#/c/'+id+'">‹ '+A.esc(p.nome)+'</a><div class="empty"><div>🔒</div><p>'+A.esc(name)+' faz parte desta coleção.</p></div>'+promo(id,'conteudo_bloqueado');};
  W.CQR_NOVAS_PRO=function(test){return Object.keys(P).some(function(k){return test(P[k].premium);});};
  W.CQR_NOVAS_PRODUTOS=function(){return Object.keys(P).map(function(k){return P[k];}).filter(function(p){return shown(p)&&(p.publicado||own(p));}).map(function(p){
    var rs=A.R.filter(function(r){return r.col===p.id;}),gs=W.GUIAS.filter(function(g){return g.col===p.id;});
    return {id:p.id,nome:p.nome,sub:'Receitas, bônus e desafio semanal no app',capa:p.capa,preco:'R$ 19,90',precoNota:'Essencial R$ 19,90 · Premium R$ 29,90',total:'50 ou 150 receitas',own:own(p),ownTxt:prem(p)?'Premium liberado':'Essencial liberado',open:'#/c/'+p.id,abs:p.pagina,
      extraOwn:p.publicado&&own(p)&&!prem(p)?{t:'Liberar o Premium por + R$ 10',h:link(p,'upgrade','vitrine_upgrade')}:null,
      cats:(W.SECOES[p.id]||[]).map(function(s){var list=rs.filter(function(r){return r.sec===s;});return {n:s,q:list.length,img:list.length?A.thumb(list[0]):''};}),
      bonus:gs.map(function(g){return g.nome;}),bonusNota:'5 no Essencial · 15 no Premium',extra:'Central PRO incluída no Premium'};
  });};
  W.CQR_NOVAS_BIBLIOTECA=function(){return Object.keys(P).map(function(k){return P[k];}).filter(function(p){return shown(p)&&own(p);}).map(function(p){return {h:'#/c/'+p.id,img:A.thumb({foto:p.capa}),t:p.nome,s:prem(p)?'Premium · 150 receitas · 15 bônus':'Essencial · 50 receitas · 5 bônus'};});};
  W.CQR_NOVAS_UPGRADES=function(){return Object.keys(P).map(function(k){return P[k];}).filter(function(p){return p.publicado&&shown(p)&&own(p)&&!prem(p);}).map(function(p){return {ic:p.emoji,t:p.nome+' Premium',s:'+100 receitas · +10 bônus · Central PRO',p:'+ R$ 10',h:link(p,'upgrade','vitrine_upgrades'),prod:p.id+'_upgrade',ext:1};});};
  W.COLVIEW=W.COLVIEW||{};
  Object.keys(P).forEach(function(id){W.COLVIEW[id]=function(c){
    var p=P[id], e=A.esc, rs=A.R.filter(function(r){return r.col===id;}), gs=W.GUIAS.filter(function(g){return g.col===id;});
    A.track('ViewContent',{content_name:p.nome,content_category:'colecao'});
    function recipes(premium){return (W.SECOES[id]||[]).map(function(sec){var list=rs.filter(function(r){return r.sec===sec&&(r.premium===p.premium)===premium;});return list.length?'<div class="sec"><h2>'+e(sec)+'</h2><span>'+list.length+'</span></div><div class="list">'+list.map(A.cardHTML).join('')+'</div>':'';}).join('');}
    function guides(premium){return '<div class="list">'+gs.filter(function(g){return (g.produto===p.premium)===premium;}).map(function(g){return '<a class="card" href="#/g/'+g.id+'"><div class="thumb em">'+(g.emoji||'📋')+'</div><div><h3>'+e(g.nome)+'</h3><div class="meta"><span class="pill">'+(A.guiaOk(g)?'Guia liberado':'🔒')+'</span></div></div><span class="go">›</span></a>';}).join('')+'</div>';}
    return '<a class="btn" href="#/minhas">‹ Minhas coleções</a><section class="colhero" style="--cc:'+p.cor+'"><img src="'+p.capa+'" alt=""><div><small>'+ (prem(p)?'PREMIUM':own(p)?'ESSENCIAL':'COLEÇÃO')+'</small><h1>'+e(p.nome)+'</h1><p>Receitas em gramas, lista de compras, bônus e desafio semanal no seu app.</p></div></section>'+promo(id,'colecao')+
      '<a class="menu" href="#/semanacqr/'+id+'"><span class="em">🏆</span><div><h3>Desafio da semana</h3><p>Prepare 3 receitas diferentes na semana e acompanhe seu progresso.</p></div><span>›</span></a><a class="already" href="#/pro">🧰 Central PRO '+(prem(p)?'incluída':'no Premium')+'</a>'+
      '<div class="tier"><b>Essencial</b><span>50 receitas + 5 bônus</span></div>'+recipes(false)+'<div class="sec"><h2>5 bônus Essencial</h2></div>'+guides(false)+
      '<div class="tier pre"><b>Premium</b><span>+100 receitas +10 bônus</span></div>'+recipes(true)+'<div class="sec"><h2>10 bônus adicionais Premium</h2></div>'+guides(true)+'<p class="foot">'+e(c.foot||'Cozinha que Resolve')+'</p>';
  };});
  W.APP_READY=(function(prev){return function(api){A=api;if(prev)prev(api);};})(W.APP_READY);
})(window);
