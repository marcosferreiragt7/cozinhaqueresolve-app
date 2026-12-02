/* Fotos próprias por receita. Arquivos distintos; sem variar URL da mesma imagem. */
(function(W){
var fotos={
  "af-frango-xadrez-de-panela": "/img/cqr/af-frango-xadrez-de-panela.webp",
  "af-carne-moida-com-abobrinha-e-feijao": "/img/cqr/af-carne-moida-com-abobrinha-e-feijao.webp",
  "af-omelete-de-brocolis-com-ricota": "/img/cqr/af-omelete-de-brocolis-com-ricota.webp",
  "cqs-001": "/img/cqr/cqs-001.webp",
  "cqs-011": "/img/cqr/cqs-011.webp",
  "cqs-021": "/img/cqr/cqs-021.webp",
  "cqc-001": "/img/cqr/cqc-001.webp",
  "cqc-021": "/img/cqr/cqc-021.webp",
  "cqc-041": "/img/cqr/cqc-041.webp",
  "cql-001": "/img/cqr/cql-001.webp",
  "cql-011": "/img/cqr/cql-011.webp",
  "cql-021": "/img/cqr/cql-021.webp"
};
W.CQR_FOTOS_RECEITAS=fotos;
W.CQR_CAPAS_COLECOES={almocos:fotos["af-frango-xadrez-de-panela"],sobremesas:fotos["cqs-001"],cafes:fotos["cqc-021"],lanches:fotos["cql-001"]};
(W.RECEITAS||[]).forEach(function(r){if(fotos[r.id])r.foto=fotos[r.id];});
Object.keys(W.ALMOCOS_COMPLEMENTOS_DATA||{}).forEach(function(id){var d=W.ALMOCOS_COMPLEMENTOS_DATA[id];d.receitas.forEach(function(r){if(fotos[r.id])r.foto=fotos[r.id];});if(W.CQR_CAPAS_COLECOES[id])d.foto=W.CQR_CAPAS_COLECOES[id];else if(id==="airfit")d.foto=d.receitas[0].foto;});
})(window);
