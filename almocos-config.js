/* Configuração de lançamento. Os links privados de entrega ficam fora do repositório. */
(function(W){
Object.assign(W.CEIA.codigos,{
  "7a631e93efc2d8f17c193b88491851fab9caae1d0af39a64be3ec07de5def840": "almocos",
  "d8b7652e4da98633f6d1397a6887040b163310c49a99f2fd465e7dcb5a9ebbd2": "almocos+almocos_premium",
  "5ab980f4718a3d3c085abae3b2f7beb15fa56449dd0a3f2f1888adf84a4402f2": "almocos+almocos_premium",
  "b3b93ec9723910ae657a0c5c059e2d97836ae66d339b58a4e9f1831e0c95113f": "sobremesas",
  "6289e62b411f46b0a828161408035aa4ff44fe883c619e101c458846d5a0bafe": "sobremesas+sobremesas_premium",
  "0b1fd5dafef1a038f277724295b9e613727b463c19c40d7301796ec1c1b950f5": "sobremesas+sobremesas_premium",
  "075cfed8b81709f8bd112947167d9ae8d154d5cb55b7ec955f8896017dd670d3": "cafes",
  "c0701ab108f4655903259c9b39934dfa1d5152b595e36c7d6982efecf4e0d909": "cafes+cafes_premium",
  "51663c37c996d03920e41780f937265d37c0d4719d7a9dd8ee77bfc38f61d07f": "cafes+cafes_premium",
  "3887cd74ed2e9d8840467ee6f00762216acdc2a4aca9344cad66b18f2100d717": "lanches",
  "15e8ea5cf712155af7af3324105e3203d7434ed51f09473ba430013cf539f701": "lanches+lanches_premium",
  "3191e31f4414c3435583f70bb26b736d0088d46f000ef7e39871d6ec5b3f8b37": "lanches+lanches_premium",
  "244956ef1659744f619701f912c88a6ca9bfd96a4bf604943e8eff58d45e4c8e": "airfit",
  "80fd01bc878d72145e33231f42676264b786dc4d09564e661214cd6a518448ab": "airfit+airfit_premium",
  "5538193b9eb003f6d009680344081640bf42f085cc206003c7038a28e873fd1e": "airfit+airfit_premium"
});
var P=W.CQR_COLECOES_NOVAS;
P.almocos.checkout.essencial="https://pay.cakto.com.br/rsd3jaf";
P.almocos.checkout.premium="https://pay.cakto.com.br/k2fvi2t";
P.almocos.checkout.upgrade="https://pay.cakto.com.br/dshd4fk";
Object.keys(W.CQR_FUNIL||{}).forEach(function(id){var f=W.CQR_FUNIL[id];if(!P[id])return;Object.assign(P[id].checkout,{essencial:f.essencial||"",premium:f.premium||"",upgrade:f.upgrade||""});P[id].publicado=f.ativo===true;var c=W.COLECOES.find(function(x){return x.id===id;});if(c&&P[id].publicado)c.rascunho=false;});
})(window);
