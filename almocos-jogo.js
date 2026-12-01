/* Desafios integrados ao XP do app. Marcação e desfazer são síncronos. */
(function(W){
  'use strict';
  var A, G=W.JOGO, P=W.CQR_COLECOES_NOVAS;
  if(!G||!P)return;
  function state(j,id){j.cqrSemanas=j.cqrSemanas||{};return j.cqrSemanas[id]||(j.cqrSemanas[id]={});}
  function active(p){return A&&(A.temAcesso(p.essencial)||A.temAcesso(p.premium));}
  function entries(j,id,wk){var s=state(j,id);return Object.keys(s).filter(function(d){return G.semanaDe(new Date(d+'T12:00:00'))===wk;}).map(function(d){return s[d];});}
  function count(j,id,wk){return new Set(entries(j,id,wk)).size;}
  function weeks(j,id){return new Set(Object.keys(state(j,id)).map(function(d){return G.semanaDe(new Date(d+'T12:00:00'));}));}
  function complete(j,id){return Array.from(weeks(j,id)).filter(function(wk){return count(j,id,wk)>=3;}).length;}
  Object.keys(P).forEach(function(id){var p=P[id];[1,2,4].forEach(function(n){G.SELOS['cqr_'+id+'_'+n]=[p.emoji,n+' semana'+(n>1?'s':'')+' · '+p.nome];});
    G.registrar({id:'cqr_'+id,nome:'Semana · '+p.nome,colNome:p.nome,emoji:p.emoji,bg:'#F7E8DA',cor:p.cor,href:'#/semanacqr/'+id,ajudaHref:'#/semanacqr/'+id,
      vende:'#/c/'+id,pitch:'3 receitas diferentes na semana, uma por dia.',ativo:function(){return active(p);},visivel:function(){return A&&A.colVisivel(A.col(id));},
      status:function(j){var n=count(j,id,G.semanaDe());return {txt:Math.min(3,n)+' de 3 receitas nesta semana',pct:Math.min(1,n/3),tag:n>=3?'Concluída':''};},
      homeCard:function(j){return '<a class="jg-home" href="#/semanacqr/'+id+'"><b>'+A.esc(p.nome)+'</b><p>'+Math.min(3,count(j,id,G.semanaDe()))+' de 3 receitas na semana</p></a>';},
      onXP:function(j,tipo,r,novos){
        if(!r||r.col!==id||!active(p))return;
        var s=state(j,id),today=G.hoje(),key='cqr:'+id+':'+today,wk=G.semanaDe();
        if(tipo==='desfeita'){
          // O app desfaz a marcação da receita; retire o registro dela onde foi feito.
          Object.keys(s).filter(function(d){return s[d]===r.id;}).forEach(function(d){var w=G.semanaDe(new Date(d+'T12:00:00'));delete s[d];if(count(j,id,w)<3)G.desfazer(j,'cqr:semana:'+id+':'+w);});
          [1,2,4].forEach(function(n){if(complete(j,id)<n)j.selos=j.selos.filter(function(k){return k!=='cqr_'+id+'_'+n;});});
          return;
        }
        if(tipo!=='feita'||s[today]||entries(j,id,wk).indexOf(r.id)>=0)return;
        s[today]=r.id;
        if(count(j,id,wk)===3&&!j.log['u:cqr:semana:'+id+':'+wk]){var before=G.antes(j);G.ganhar(j,50,'Semana resolvida');var total=complete(j,id);[1,2,4].forEach(function(n){if(total>=n)G.selo(j,'cqr_'+id+'_'+n,novos);});G.registraDesfazer(j,'cqr:semana:'+id+':'+wk,before);}
      }
    });
  });
  W.ROTAS['/semanacqr']={nav:'desafios',html:function(id){var p=P[id];if(!p)return '<div class="empty">Desafio não encontrado.</div>';
    var e=A.esc;if(!active(p))return '<a class="btn" href="#/c/'+id+'">‹ Coleção</a>'+W.CQR_NOVAS_PROMO(id,'desafio_bloqueado');
    var j=G.J(),s=state(j,id),wk=G.semanaDe(),n=count(j,id,wk),list=A.R.filter(function(r){return r.col===id&&!A.bloqueada(r);});
    return '<a class="btn" href="#/c/'+id+'">‹ '+e(p.nome)+'</a>'+G.topo(j)+'<section class="box"><h1>Uma semana mais resolvida</h1><p>Prepare 3 receitas diferentes desta coleção, em 3 dias da semana. Depois de cozinhar, marque “Já fiz” na receita. Ao completar as três, você recebe mais 50 XP.</p><h2>'+Math.min(n,3)+' de 3 nesta semana</h2><p>Semana de '+new Date(wk+'T12:00:00').toLocaleDateString('pt-BR')+'. O progresso fica salvo neste aparelho.</p><p>Uma receita conta por dia. Favoritar e abrir uma receita não contam como preparo. Se marcar sem querer, desmarque na receita para desfazer.</p></section>'+G.selosHTML(j,[1,2,4].map(function(n){return 'cqr_'+id+'_'+n;}),'Suas conquistas')+
      '<div class="sec"><h2>Escolha seu próximo preparo</h2></div><div class="list">'+list.map(A.cardHTML).join('')+'</div>';
  }};
  W.APP_READY=(function(prev){return function(api){A=api;if(prev)prev(api);};})(W.APP_READY);
})(window);
