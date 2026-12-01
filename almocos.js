/* Almoços Fitness que Resolvem: 50 receitas Essencial + 100 Premium.
   Conteúdo editorial original, sem alegação de teste culinário ou macros.
   Coleção em rascunho até revisão e integração de compra. */
(function () {
  'use strict';
  var W = window, R = W.RECEITAS;
  W.ALMOCOS = {
    preco: 'R$ 19,90', precoPremium: 'R$ 29,90', precoUpgrade: 'R$ 10',
    checkout: { essencial: '', premium: '', upgrade: '' },
    pagina: 'https://app.cozinhaqueresolve.com/almocosfitness/'
  };
  W.COLECOES.push({ id:'almocos', nome:'Almoços Fitness que Resolvem', emoji:'🍲', cor:'#963F26',
    capa:'/almocosfitness/assets/hero-almocos.png', produto:'almocos', rascunho:true,
    desc:'50 almoços no Essencial ou 150 no Premium: receitas em gramas, guias de organização e desafio semanal no mesmo app.',
    foot:'Receitas elaboradas pela Cozinha que Resolve. O resultado depende dos ingredientes, utensílios e execução. Tempos são estimativas e indicam quando há componentes já cozidos. Não é prescrição alimentar. Use termômetro culinário para conferir a cocção de carnes, peixe e ovos; respeite alergias e rótulos.' });
  W.SECOES.almocos = [];
  var img = { frango:'/almocosfitness/assets/frango.png', carne:'/almocosfitness/assets/carne.png',
    geral:'/almocosfitness/assets/hero-almocos.png', peixe:'/img/r/salada-atum-feijao.webp',
    vegetal:'/img/r/salada-grao-de-bico.webp', massa:'/img/r/salada-macarrao-ovo.webp' };
  var SAFE = 'Use utensílios limpos e separados para alimentos crus. Meça no centro: aves 74 °C; carne moída e pratos com ovos 71 °C; peixe 63 °C; corte inteiro bovino ou suíno 63 °C e 3 minutos de descanso. Reaqueça sobras a 74 °C. Não use só a cor como critério de segurança.';
  var STORE = 'Se guardar, distribua em recipientes rasos e leve à geladeira a 4 °C ou menos em até 2 horas do preparo (1 hora em calor acima de 32 °C). Use em até 2 dias; para guardar por mais tempo, congele logo após resfriamento adequado. Descongele na geladeira. Não deixe a panela esfriando por horas.';
  var n = 0;
  function step(t, timer) { var x={t:t}; if(timer) x.timer=timer; return x; }
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
  function warning(ings) {
    var s=ings.join(' ').toLowerCase(), a=[];
    if(/ovo|gema/.test(s))a.push('Contém ovo.');
    if(/iogurte|queijo|ricota|leite|requeij|parmes/.test(s))a.push('Contém leite e pode conter lactose.');
    if(/macarrão|farinha de trigo|cuscuz marroquino|pão/.test(s))a.push('Contém trigo/glúten; confira os rótulos.');
    if(/aveia/.test(s))a.push('Aveia comum pode conter glúten; confira o rótulo e use versão certificada quando necessário.');
    if(/peixe|tilápia|sardinha|atum|pescada|salmão/.test(s))a.push('Contém peixe; confira se todas as espinhas foram retiradas.');
    if(/soja|tofu/.test(s))a.push('Contém soja.');
    if(/amendoim/.test(s))a.push('Contém amendoim.');
    if(/tahine|gergelim/.test(s))a.push('Contém gergelim.');
    if(/castanha|nozes/.test(s))a.push('Contém castanhas ou nozes.');
    return a.join(' ')+' '+SAFE+' '+STORE;
  }
  function put(sec, name, minutes, ingredients, steps, tip, photo, intro) {
    n++; if(W.SECOES.almocos.indexOf(sec)<0)W.SECOES.almocos.push(sec);
    var prep=ingredients.some(function(ing){return /cozid|desfiad|assad/.test(ing)&&!/água para cozinhar/.test(ing);}) ? 'O tempo considera os componentes indicados como cozidos, assados ou desfiados já preparados. Some o tempo deles se começar do cru.' : 'O tempo inclui separação e preparo; pode variar com o fogão, tamanho dos cortes e utensílio.';
    R.push({id:'af-'+slug(name),col:'almocos',premium:n<=50?'almocos':'almocos_premium',sec:sec,
      emoji:n<=10?'🍗':n<=20?'🥩':n<=30?'🐟':n<=40?'🍳':'🍲',nome:name,
      intro:intro||('Uma preparação de '+sec.replace('Premium · ','').toLowerCase()+' para variar o almoço com quantidades definidas.'),
      tempo:minutes,nivel:'Fácil',rende:'2 porções',tags:[n<=50?'Essencial':'Premium','Almoço'],
      ingredientes:ingredients,passos:steps.map(function(s){return typeof s==='string'?step(s):s;}),
      dica:tip+' '+prep,aviso:warning(ingredients),foto:photo||img.geral});
  }
  var COMMON=['60 g de cebola picada','6 g de alho picado','10 g de azeite','3 g de sal'];
  function basic(q,primary,veg,grams,extra){return [q+' g de '+primary,grams+' g de '+veg].concat(extra||[],COMMON);}

  /* ESSENCIAL — dez pratos de cada grupo; receitas distintas, não variações de ervas. */
  var CH=[
    ['Frango xadrez de panela','peito de frango em cubos','pimentões em cubos',200,['120 g de brócolis','20 g de molho de soja','12 g de amido de milho','120 g de água'],'Misture o amido com a água e o molho de soja. Acrescente ao frango e aos pimentões; junte o brócolis e cozinhe mexendo até engrossar.'],
    ['Frango cremoso com abóbora','peito de frango em cubos','abóbora cabotiá sem casca em cubos pequenos',250,['120 g de água','80 g de iogurte natural'],'Junte a abóbora e a água, tampe e cozinhe até os cubos ficarem macios. Desligue e incorpore o iogurte; não deixe ferver depois dele.'],
    ['Frango com quiabo e tomate','sobrecoxa de frango sem pele e sem osso em cubos','quiabo seco em rodelas',220,['150 g de tomate picado','100 g de água'],'Refogue o quiabo com o frango por 3 minutos, junte tomate e água e cozinhe tampado até o quiabo ficar macio.'],
    ['Frango ao curry com grão-de-bico','peito de frango em cubos','couve-flor em floretes pequenos',180,['180 g de grão-de-bico cozido e escorrido','120 g de leite de coco','3 g de curry em pó'],'Junte couve-flor, curry e leite de coco. Cozinhe tampado até a couve-flor ficar macia, acrescente o grão-de-bico e aqueça por completo.'],
    ['Frango com milho e creme de ricota','peito de frango em tiras','abobrinha em meias-luas',180,['120 g de milho cozido e escorrido','100 g de ricota','80 g de água'],'Bata ricota e água. Refogue a abobrinha com o frango, junte milho e o creme e aqueça em fogo baixo até ficar uniforme.'],
    ['Frango agridoce com abacaxi','peito de frango em cubos','pimentão vermelho em cubos',160,['150 g de abacaxi em cubos','15 g de molho de soja','10 g de vinagre','60 g de água'],'Junte pimentão e abacaxi, refogue por 4 minutos e acrescente molho de soja, vinagre e água. Cozinhe até o molho reduzir e envolver os cubos.'],
    ['Frango ao molho de amendoim com repolho','peito de frango em tiras','repolho em tiras',250,['35 g de pasta de amendoim sem açúcar','20 g de suco de limão','100 g de água'],'Dilua a pasta na água. Junte repolho e o molho ao frango, cozinhe até o repolho amaciar e finalize com o limão.'],
    ['Frango com ervilha e cogumelos','peito de frango em cubos','cogumelos frescos fatiados',180,['150 g de ervilhas congeladas','100 g de passata de tomate','60 g de água'],'Deixe os cogumelos perderem água, junte passata, água e ervilhas e cozinhe até o molho encorpar e a ervilha ficar macia.'],
    ['Frango com batata-doce e mostarda','sobrecoxa de frango sem pele e sem osso em cubos','batata-doce descascada em cubos de 1 cm',230,['20 g de mostarda','220 g de água'],'Junte a batata-doce, mostarda e água. Tampe e cozinhe em fogo baixo até a batata ficar macia, adicionando um pouco de água se necessário.'],
    ['Frango à jardineira com vagem','peito de frango em cubos','cenoura em cubos pequenos',180,['150 g de vagem picada','180 g de tomate picado','100 g de água'],'Junte cenoura, vagem, tomate e água e cozinhe tampado até os legumes ficarem macios, mexendo para não grudar.']
  ];
  CH.forEach(function(x){put('Frango no dia a dia',x[0],40,basic(350,x[1],x[2],x[3],x[4]),[
    'Separe e pese todos os ingredientes. Corte o frango em pedaços de cerca de 2 cm, sem lavar a carne crua. Corte os vegetais conforme a lista.',
    step('Aqueça o azeite em panela larga, refogue a cebola por 3 minutos e junte o alho por 30 segundos. Acrescente o frango e o sal e doure por cerca de 7 minutos, virando os pedaços.',7),
    step(x[5],15),'Confira 74 °C no centro dos pedaços de frango. Se necessário, prossiga em fogo baixo até chegar ao ponto seguro. Divida em 2 porções e sirva.'],
    'Deixe espaço entre os pedaços para dourar; se a panela for pequena, faça essa etapa em duas vezes.',img.frango);});

  var GB=[
    ['Carne moída com abobrinha e feijão','abobrinha em cubos',230,['180 g de feijão-carioca cozido e escorrido','150 g de tomate picado','80 g de água'],'Junte abobrinha, tomate e água, cozinhe até amaciar e adicione o feijão para aquecer.'],
    ['Carne moída com berinjela e molho de tomate','berinjela em cubos de 1 cm',250,['220 g de passata de tomate','80 g de água'],'Misture a berinjela, passata e água, tampe e cozinhe até a berinjela ficar completamente macia.'],
    ['Carne moída com abóbora e couve','abóbora em cubos de 1 cm',260,['100 g de couve em tiras','180 g de água'],'Junte abóbora e água e cozinhe tampado até amaciar. Acrescente a couve e mexa até murchar.'],
    ['Carne moída com lentilha e cenoura','cenoura em cubos pequenos',180,['200 g de lentilha cozida e escorrida','150 g de tomate picado','100 g de água'],'Cozinhe a cenoura com tomate e água. Quando estiver macia, acrescente a lentilha e aqueça.'],
    ['Carne moída com purê de ervilhas','ervilhas congeladas',250,['60 g de leite','15 g de manteiga','100 g de água'],'Em outra panela, cozinhe a ervilha com a água até macia. Bata com leite e manteiga e sirva como base para a carne.'],
    ['Carne moída com grão-de-bico e pimentão','pimentão em cubos',200,['200 g de grão-de-bico cozido','180 g de tomate picado','80 g de água'],'Refogue o pimentão, junte tomate e água e cozinhe até amaciar. Acrescente o grão-de-bico e deixe aquecer.'],
    ['Carne moída com milho e chuchu','chuchu em cubos pequenos',250,['120 g de milho cozido','180 g de passata de tomate','100 g de água'],'Junte chuchu, passata e água e cozinhe tampado até o chuchu amaciar. Acrescente o milho e aqueça.'],
    ['Carne moída com brócolis e ricota','brócolis em floretes pequenos',250,['100 g de ricota esfarelada','80 g de água'],'Adicione brócolis e água à carne, tampe até amaciar. Desligue e incorpore a ricota.'],
    ['Carne moída com repolho e arroz','repolho em tiras',230,['220 g de arroz cozido','150 g de tomate picado','80 g de água'],'Cozinhe o repolho com tomate e água até murchar. Misture o arroz cozido e aqueça completamente.'],
    ['Carne moída com cogumelos e batata','batata em cubos de 1 cm',250,['150 g de cogumelos fatiados','180 g de água'],'Junte batata, cogumelos e água, tampe e cozinhe até a batata ficar macia e o molho reduzir.']
  ];
  GB.forEach(function(x){put('Carne moída e pratos completos',x[0],40,basic(350,'carne bovina moída',x[1],x[2],x[3]),[
    'Separe os ingredientes e faça os cortes indicados. Mantenha a carne crua separada dos outros alimentos.',
    step('Aqueça o azeite, refogue cebola e alho. Acrescente a carne e o sal e cozinhe por cerca de 8 minutos, desfazendo os grumos.',8),
    step(x[4],18),'Confira pelo menos 71 °C na carne e 74 °C se o prato usar arroz ou leguminosas preparados anteriormente. Misture, divida em 2 porções e sirva.'],
    'A carne deve perder a água acumulada antes de dourar; use panela larga e mexa para soltar o fundo.',img.carne);});

  var FI=[
    ['Tilápia de forno com tomate e batata','filés de tilápia','batata em lâminas de 3 mm',250,['200 g de tomate em rodelas','20 g de suco de limão'],'Distribua batata e cebola em assadeira pequena, regue com metade do azeite e asse 20 minutos. Junte peixe temperado com alho, sal e limão, cubra com tomate e asse mais 15 a 20 minutos.'],
    ['Pescada assada com abobrinha e grão-de-bico','filés de pescada','abobrinha em meias-luas',220,['200 g de grão-de-bico cozido','100 g de tomate picado'],'Misture abobrinha, grão-de-bico, tomate e cebola com o azeite. Disponha o peixe temperado com alho e sal por cima. Cubra com papel próprio para forno e asse 20 minutos; descubra e finalize.'],
    ['Sardinha assada com pimentões','sardinha limpa aberta sem espinha central','pimentões em tiras',250,['200 g de tomate fatiado','15 g de vinagre'],'Faça uma cama de cebola, pimentão e tomate. Disponha sardinhas temperadas com alho, sal e vinagre, regue com azeite e asse cerca de 20 minutos.'],
    ['Tilápia com crosta de aveia e cenoura','filés de tilápia','cenoura em palitos finos',220,['45 g de aveia em flocos finos','50 g de ovo batido','20 g de mostarda'],'Misture ovo e mostarda. Passe o peixe nessa mistura e depois na aveia. Disponha com a cenoura e cebola, distribua azeite, alho e sal e asse até a crosta firmar.'],
    ['Salmão assado com brócolis e laranja','filé de salmão','brócolis em floretes pequenos',250,['100 g de suco de laranja','15 g de mostarda'],'Misture suco, mostarda, alho, sal e azeite. Regue peixe, brócolis e cebola na assadeira e asse até o peixe atingir o ponto seguro.'],
    ['Pescada no papelote com ervilha e cogumelo','filés de pescada','cogumelos fatiados',180,['150 g de ervilhas congeladas','30 g de suco de limão'],'Distribua peixe e vegetais em dois papelotes de papel próprio para forno. Regue com limão, azeite, alho e sal, feche deixando espaço para vapor e asse cerca de 25 minutos.'],
    ['Tilápia ao forno com purê de abóbora','filés de tilápia','abóbora descascada em cubos pequenos',300,['100 g de água','15 g de manteiga'],'Cozinhe a abóbora na água até macia e amasse com manteiga e metade do sal. Asse o peixe sobre a cebola, com alho, azeite e o sal restante. Sirva sobre o purê.'],
    ['Peixe assado com couve-flor e azeitonas','filés de peixe branco sem espinhas','couve-flor em floretes pequenos',250,['40 g de azeitonas sem caroço','180 g de passata de tomate'],'Misture couve-flor, cebola e passata na assadeira. Disponha o peixe, alho, sal e azeite. Espalhe as azeitonas, cubra e asse até a couve-flor amaciar e o peixe cozinhar.'],
    ['Sardinha com batata-doce e tomate','sardinha limpa aberta sem espinha central','batata-doce em lâminas finas',250,['200 g de tomate picado','60 g de água'],'Asse a batata-doce com a cebola, água e metade do azeite por 20 minutos. Junte sardinha, tomate, alho, sal e restante do azeite. Asse até o peixe cozinhar.'],
    ['Tilápia gratinada com espinafre','filés de tilápia','espinafre picado',200,['120 g de ricota','40 g de queijo muçarela ralado','60 g de leite'],'Murche o espinafre com cebola e alho em metade do azeite. Misture com ricota e leite. Cubra o peixe temperado com sal e azeite, salpique muçarela e asse até cozinhar e gratinar.']
  ];
  FI.forEach(function(x){put('Peixes de forno',x[0],55,basic(400,x[1],x[2],x[3],x[4]),[
    'Preaqueça o forno a 200 °C. Verifique espinhas, pese os ingredientes e faça os cortes indicados. Use assadeira de cerca de 20 × 25 cm.',
    step(x[5],30),'Meça 63 °C na parte mais espessa do peixe. Se os legumes ainda estiverem firmes, retire o peixe pronto e termine os legumes. Abra papelotes com cuidado por causa do vapor.'],
    'Filés grossos levam mais tempo; siga a temperatura interna, não apenas o tempo do forno.',img.peixe);});

  var EG=[
    ['Omelete de brócolis com ricota','brócolis bem picado',180,['100 g de ricota','40 g de água'],'Refogue o brócolis com cebola e alho, adicione a água e tampe até macio. Deixe evaporar, misture a ricota e reserve.'],
    ['Fritada de batata e cebola','batata em lâminas finas',250,['60 g de água','50 g de queijo muçarela'],'Cozinhe as lâminas de batata com água e metade do azeite em frigideira tampada até macias. Refogue cebola e alho, junte a batata e o queijo.'],
    ['Ovos ao molho com feijão-branco','tomate picado',300,['200 g de feijão-branco cozido','60 g de água'],'Refogue cebola e alho no azeite, junte tomate, água e feijão e cozinhe até formar molho. Faça quatro cavidades e quebre os ovos nelas, sem bater.'],
    ['Omelete de cogumelos com espinafre','cogumelos fatiados',180,['120 g de espinafre picado'],'Refogue cebola e alho no azeite, junte os cogumelos até perderem a água e acrescente o espinafre até murchar.'],
    ['Fritada de abobrinha com milho','abobrinha ralada e espremida',220,['100 g de milho cozido','30 g de parmesão ralado'],'Refogue cebola e alho no azeite, adicione abobrinha e milho e deixe secar o líquido. Junte o parmesão aos ovos batidos.'],
    ['Ovos mexidos com tofu e tomate','tomate em cubos',200,['200 g de tofu firme em cubos','2 g de cúrcuma'],'Refogue cebola e alho no azeite. Junte tomate, tofu e cúrcuma, mexa até o tomate amaciar. Os ovos serão mexidos no final.'],
    ['Tortilha de batata-doce e couve','batata-doce em lâminas finas',230,['100 g de couve em tiras','100 g de água'],'Cozinhe a batata-doce na frigideira tampada com água e azeite até macia. Junte cebola, alho e couve e deixe murchar sem líquido acumulado.'],
    ['Omelete com atum e ervilhas','ervilhas congeladas',180,['120 g de atum em conserva escorrido','40 g de água'],'Refogue cebola e alho no azeite, junte a ervilha com água até macia, deixe evaporar e misture o atum.'],
    ['Ovos com lentilha e pimentão','pimentão picado',180,['200 g de lentilha cozida','180 g de passata de tomate','50 g de água'],'Refogue cebola e alho no azeite, junte pimentão, lentilha, passata e água. Cozinhe até o pimentão amaciar e faça cavidades para os ovos inteiros.'],
    ['Fritada de cenoura com grão-de-bico','cenoura ralada',200,['160 g de grão-de-bico cozido','40 g de requeijão'],'Refogue cebola, alho e cenoura no azeite até amaciar. Junte grão-de-bico e requeijão e misture.']
  ];
  EG.forEach(function(x,i){var whole=i===2||i===8;put('Ovos e frigideira',x[0],35,basic(200,'ovos sem casca (cerca de 4 unidades)',x[1],x[2],x[3]),[
    'Separe os ingredientes. Quebre cada ovo em recipiente separado antes de juntar à receita. Use frigideira antiaderente de 22 a 24 cm.',
    step(x[4],15),
    whole?step('Tempere com o sal e cozinhe tampado em fogo baixo até claras e gemas firmarem. Confira 71 °C no centro do preparo.',10):i===5?step('Bata os ovos com o sal, despeje na frigideira e mexa em fogo baixo até firmar, sem líquido de ovo cru. Confira 71 °C.',5):step('Bata os ovos com o sal, despeje sobre os ingredientes distribuídos e tampe. Cozinhe em fogo baixo até o centro atingir 71 °C. Se necessário, vire com auxílio de prato grande e termine do outro lado.',10),
    'Divida em 2 porções. Retire do fogo assim que cozinhar para evitar ressecar.'],
    'Se a frigideira não tiver tampa, use uma tampa compatível; não aumente o fogo para compensar.',img.geral);});

  var VG=[
    ['Grão-de-bico com abóbora e tahine','grão-de-bico cozido',300,'abóbora em cubos pequenos',250,['30 g de tahine','20 g de suco de limão'],'Cozinhe a abóbora no refogado com água até macia. Junte grão-de-bico; desligue e incorpore tahine e limão.'],
    ['Lentilha com cogumelos e arroz','lentilha cozida',300,'cogumelos fatiados',200,['200 g de arroz cozido'],'Doure os cogumelos no refogado, junte a lentilha e o arroz e aqueça, mexendo delicadamente.'],
    ['Feijão-branco com tomate e couve','feijão-branco cozido',300,'tomate picado',250,['100 g de couve picada'],'Cozinhe o tomate no refogado até virar molho. Junte feijão e couve e cozinhe até a couve murchar.'],
    ['Tofu dourado com brócolis e amendoim','tofu firme seco em cubos',350,'brócolis picado',250,['25 g de amendoim torrado sem sal','15 g de molho de soja'],'Doure o tofu no azeite e reserve. Refogue cebola, alho e brócolis, adicione água, tampe até macio e volte o tofu com molho de soja e amendoim.'],
    ['Ervilha seca com cenoura e batata','ervilha partida seca lavada',180,'cenoura em cubos',180,['200 g de batata em cubos','700 g de água adicional'],'Junte ervilha, cenoura, batata e toda a água ao refogado. Cozinhe em panela comum por 35 a 45 minutos até a ervilha ficar macia, mexendo e completando água se necessário.'],
    ['Curry de lentilha com couve-flor','lentilha cozida',300,'couve-flor em floretes',250,['120 g de leite de coco','3 g de curry'],'Refogue a couve-flor, junte água, lentilha, curry e leite de coco e cozinhe tampado até os floretes ficarem macios.'],
    ['Grão-de-bico com espinafre e tomate','grão-de-bico cozido',300,'tomate picado',250,['150 g de espinafre picado'],'Cozinhe tomate no refogado, acrescente grão-de-bico e espinafre e deixe o espinafre murchar.'],
    ['Feijão-preto com abóbora e milho','feijão-preto cozido',300,'abóbora em cubos',250,['100 g de milho cozido'],'Cozinhe a abóbora no refogado com água até macia, junte feijão e milho e aqueça bem.'],
    ['Tofu com berinjela ao molho de tomate','tofu firme em cubos',350,'berinjela em cubos',250,['220 g de passata de tomate'],'Doure o tofu e reserve. Refogue a berinjela com cebola e alho, junte água e passata e cozinhe até macia. Volte o tofu e aqueça.'],
    ['Lentilha com beterraba e ricota','lentilha cozida',300,'beterraba ralada grossa',200,['100 g de ricota','20 g de suco de limão'],'Refogue a beterraba com cebola e alho até macia, junte água e lentilha. Aqueça, desligue e finalize com ricota e limão.']
  ];
  VG.forEach(function(x,i){put('Leguminosas e vegetais',x[0],i===4?65:35,basic(x[2],x[1],x[3],x[4],x[5].concat(['100 g de água'])),[
    'Pese todos os ingredientes e faça os cortes indicados. Os itens listados como cozidos devem estar previamente preparados.',
    step('Aqueça o azeite em panela larga. Refogue cebola e alho; reserve o sal para ajustar junto com os demais ingredientes.',4),
    step(x[6],i===4?40:18),'Adicione o sal, confira a maciez dos ingredientes e sirva em 2 porções. Quando houver componentes previamente cozidos, aqueça o prato até 74 °C.'],
    'Se usar leguminosas de conserva, escorra, enxágue e considere o sal já presente antes de temperar.',img.vegetal);});

  /* PREMIUM — 100 receitas extras, em dez técnicas de preparo. */
  var ROAST=[
    ['Frango de assadeira com mandioquinha','sobrecoxa de frango desossada','mandioquinha em cubos pequenos',300,['180 g de tomate','80 g de água']],
    ['Peito de frango recheado com ricota e espinafre','peito de frango aberto em dois filés largos','abobrinha fatiada',220,['120 g de ricota','100 g de espinafre picado']],
    ['Frango com molho de iogurte e cenoura assada','peito de frango em cubos','cenoura em palitos finos',260,['120 g de iogurte natural','20 g de mostarda']],
    ['Frango gratinado com couve-flor','peito de frango em tiras','couve-flor em floretes pequenos',250,['100 g de requeijão','40 g de muçarela','80 g de água']],
    ['Sobrecoxa com batata e laranja','sobrecoxa desossada','batata em lâminas finas',280,['120 g de suco de laranja']],
    ['Frango ao forno com berinjela e tomate','peito de frango em cubos','berinjela em cubos',250,['250 g de passata de tomate']],
    ['Frango com crosta de milho e repolho assado','peito de frango em filés finos','repolho em fatias',250,['50 g de farinha de milho fina','50 g de ovo batido']],
    ['Frango com abóbora e grão-de-bico assados','sobrecoxa desossada em cubos','abóbora em cubos pequenos',220,['200 g de grão-de-bico cozido']],
    ['Frango ao forno com maçã e cebola','sobrecoxa desossada','maçã sem sementes em gomos',220,['160 g de cebola em gomos','20 g de vinagre']],
    ['Frango com batata-doce e molho de tomate','peito de frango em filés','batata-doce em lâminas',280,['220 g de passata de tomate','60 g de água']]
  ];
  ROAST.forEach(function(x,i){var extra=x[4];put('Premium · Frango de forno',x[0],65,basic(400,x[1],x[2],x[3],extra),[
    'Preaqueça o forno a 200 °C. Separe uma assadeira de 20 × 25 cm, pese ingredientes e corte conforme indicado.',
    i===1?'Misture ricota e espinafre; tempere o frango com alho e metade do sal. Distribua o recheio nos filés, enrole e prenda com palitos, que devem ser retirados antes de servir.':i===6?'Tempere o frango com alho e metade do sal, passe no ovo batido e na farinha de milho. Reserve sem empilhar.':'Misture o frango com alho, metade do sal e os ingredientes líquidos ou cremosos listados na receita; se houver queijo para gratinar, reserve-o para o final.',
    'Misture os vegetais com cebola, azeite e o sal restante. Distribua na assadeira e acomode o frango por cima. Junte grão-de-bico, maçã ou passata, quando presentes na lista.',
    step('Asse por cerca de 35 a 45 minutos, virando os pedaços na metade se não houver recheio ou cobertura. Nos últimos 5 minutos, adicione a muçarela quando prevista. Confira o centro do frango a 74 °C e a maciez dos vegetais antes de retirar.',40),
    'Retire palitos se usados, divida em 2 porções e sirva. Se o frango ficar pronto antes dos vegetais, retire-o e termine os vegetais separados.'],
    'Cortes finos de batata e cenoura ajudam a terminar o preparo junto com o frango.',img.frango);});

  var STRIPS=[
    ['Tiras bovinas com cogumelos e mostarda','patinho bovino em tiras','cogumelos fatiados',200,['100 g de iogurte natural','20 g de mostarda']],
    ['Carne em tiras com brócolis e gergelim','coxão-mole em tiras','brócolis picado',250,['20 g de molho de soja','12 g de gergelim']],
    ['Lombo suíno com repolho e maçã','lombo suíno em tiras','repolho em tiras',220,['150 g de maçã em cubos','15 g de vinagre']],
    ['Carne com pimentão e feijão-branco','patinho em tiras','pimentão em tiras',200,['180 g de feijão-branco cozido','180 g de tomate picado']],
    ['Carne com abobrinha e molho de tomate','coxão-mole em tiras','abobrinha em cubos',260,['180 g de passata de tomate']],
    ['Lombo com abacaxi e cenoura','lombo suíno em tiras','cenoura em palitos finos',200,['160 g de abacaxi em cubos','15 g de molho de soja']],
    ['Carne com couve e mandioca','patinho em tiras','couve em tiras',150,['250 g de mandioca cozida em cubos']],
    ['Carne com cebola e lentilha','coxão-mole em tiras','cebola em meias-luas',200,['220 g de lentilha cozida','100 g de tomate']],
    ['Lombo com abóbora e ervilhas','lombo suíno em tiras','abóbora em cubos pequenos',250,['150 g de ervilhas congeladas']],
    ['Carne com berinjela e tahine','patinho em tiras','berinjela em cubos',250,['25 g de tahine','20 g de suco de limão']]
  ];
  STRIPS.forEach(function(x){put('Premium · Carnes em tiras',x[0],40,basic(350,x[1],x[2],x[3],x[4].concat(['100 g de água'])),[
    'Corte a carne contra as fibras em tiras finas e os vegetais conforme a lista. Pese os demais ingredientes.',
    step('Aqueça metade do azeite em frigideira larga. Doure a carne em duas levas, sem amontoar. Reserve quando atingir pelo menos 63 °C; deixe descansar 3 minutos.',8),
    step('Na mesma frigideira, acrescente o azeite restante, cebola, alho, vegetais e água. Tampe até os vegetais amaciarem. Junte leguminosas, mandioca ou frutas, se listadas, e aqueça.',15),
    'Volte a carne. Adicione molho de soja, passata, mostarda ou tahine quando previstos, e o sal. Deixe aquecer. Se houver iogurte ou limão, junte com o fogo desligado; se houver gergelim, salpique ao servir.',
    'Sirva em 2 porções. Se usar ingredientes previamente cozidos, o prato final deve alcançar 74 °C antes das adições frias.'],
    'Doure a carne antes de acrescentar líquidos para manter sabor e textura.',img.carne);});

  var STEW=[
    ['Peixe ao leite de coco com abóbora','filés de tilápia em cubos grandes','abóbora em cubos de 1 cm',250,['150 g de leite de coco']],
    ['Pescada ao tomate com feijão-branco','filés de pescada','tomate picado',280,['180 g de feijão-branco cozido']],
    ['Sardinha fresca com chuchu e pimentão','sardinha limpa sem espinha central','chuchu em cubos pequenos',230,['150 g de pimentão em cubos','150 g de tomate']],
    ['Peixe com banana-da-terra e coco','filés de peixe branco em cubos','banana-da-terra madura em rodelas',250,['120 g de leite de coco','180 g de tomate']],
    ['Tilápia com lentilha e espinafre','filés de tilápia','espinafre picado',180,['220 g de lentilha cozida','180 g de passata']],
    ['Ensopado de atum com batata e milho','atum em conserva escorrido','batata em cubos pequenos',250,['120 g de milho cozido','180 g de tomate']],
    ['Sardinha em conserva com grão-de-bico','sardinha em conserva escorrida','tomate picado',250,['220 g de grão-de-bico cozido','100 g de couve']],
    ['Pescada com vagem e molho de amendoim','filés de pescada','vagem picada',220,['30 g de pasta de amendoim','100 g de leite de coco']],
    ['Tilápia com ervilha e cogumelos','filés de tilápia','cogumelos fatiados',200,['150 g de ervilhas congeladas','150 g de tomate']],
    ['Peixe com couve-flor e creme de ricota','filés de peixe branco','couve-flor picada',250,['120 g de ricota','80 g de leite']]
  ];
  STEW.forEach(function(x,i){var canned=i===5||i===6;put('Premium · Peixes de panela',x[0],40,basic(canned?240:400,x[1],x[2],x[3],x[4].concat(['160 g de água'])),[
    'Separe todos os ingredientes. Verifique espinhas. Corte os vegetais em pedaços pequenos para cozinharem antes do peixe.',
    step('Refogue cebola e alho no azeite. Acrescente vegetais firmes, tomate ou passata quando presentes e a água. Tampe e cozinhe até os vegetais quase amaciarem.',15),
    'Acrescente leguminosas, milho, ervilhas, banana, leite de coco ou pasta de amendoim quando presentes. Se houver ricota, bata com o leite e reserve. Espinafre ou couve entram nos últimos 3 minutos.',
    step(canned?'Junte o peixe escorrido e cozinhe delicadamente até todo o ensopado atingir 74 °C. Evite desmanchar os pedaços.':'Acomode o peixe cru no molho, tempere com sal e tampe. Cozinhe por cerca de 10 a 15 minutos até 63 °C no centro do peixe; não mexa vigorosamente.',12),
    'Se houver creme de ricota, incorpore em fogo baixo sem deixar ferver forte. Ajuste o sal e sirva em 2 porções.'],
    'Se o molho secar antes do vegetal amaciar, adicione água quente aos poucos e registre o ajuste para a próxima vez.',img.peixe);});

  var PASTA=[
    ['Macarrão com frango, abobrinha e limão','frango cozido e desfiado',250,'abobrinha em cubos',220,['20 g de suco de limão','30 g de parmesão']],
    ['Macarrão com atum, tomate e azeitona','atum em conserva escorrido',200,'tomate picado',300,['40 g de azeitona sem caroço']],
    ['Penne com lentilha e berinjela','lentilha cozida',280,'berinjela em cubos',240,['200 g de passata de tomate']],
    ['Fusilli com carne moída e cenoura','carne moída crua',300,'cenoura ralada',180,['220 g de passata de tomate']],
    ['Espaguete com tofu e cogumelos','tofu firme em cubos',280,'cogumelos fatiados',220,['20 g de molho de soja']],
    ['Macarrão com ricota, ervilha e espinafre','ricota',180,'espinafre picado',180,['150 g de ervilhas congeladas']],
    ['Massa com sardinha e brócolis','sardinha em conserva escorrida',220,'brócolis picado',250,['180 g de tomate']],
    ['Penne com feijão-branco e abóbora','feijão-branco cozido',260,'abóbora em cubos pequenos',250,['30 g de tahine']],
    ['Talharim com frango e molho de milho','frango cozido e desfiado',250,'milho cozido',200,['100 g de leite','80 g de requeijão']],
    ['Macarrão com grão-de-bico e pimentão','grão-de-bico cozido',260,'pimentão em cubos',220,['220 g de passata de tomate']]
  ];
  PASTA.forEach(function(x,i){put('Premium · Massas para o almoço',x[0],35,basic(x[2],x[1],x[3],x[4],x[5].concat(['160 g de macarrão seco de trigo','1500 g de água para cozinhar a massa','120 g de água para o molho'])),[
    step('Ferva a água de cozimento e cozinhe o macarrão pelo tempo da embalagem. Reserve um pouco da água antes de escorrer; o restante não entra no molho.',10),
    'Refogue cebola e alho no azeite. '+(i===3?'Junte a carne moída e cozinhe até 71 °C, desfazendo os grumos.':'Reserve a proteína principal para depois de amaciar os vegetais.'),
    step(i===8?'Bata o milho com o leite e os 120 g de água para o molho. Despeje sobre o refogado e cozinhe, mexendo, até encorpar.':'Junte o vegetal, os 120 g de água para o molho e a passata ou tomate, quando presentes. Cozinhe até o vegetal amaciar.',12),
    'Adicione a proteína principal, caso ainda não tenha entrado no preparo, e os ingredientes extras previstos, exceto limão e parmesão. Aqueça até 74 °C quando usar preparos prontos. Misture o macarrão e o sal; se necessário, ajuste com um pouco da água reservada.',
    'Quando previstos, incorpore limão com fogo desligado e finalize com parmesão. Divida em 2 porções.'],
    'O tempo da massa deve seguir a marca utilizada; cozinhe até ficar firme e termine rapidamente no molho.',img.massa);});

  var RICE=[
    ['Arroz de panela com frango e cenoura','frango cru em cubos',300,'cenoura em cubos',180,['100 g de ervilhas congeladas']],
    ['Arroz com carne moída e abobrinha','carne bovina moída crua',300,'abobrinha em cubos',220,['150 g de tomate']],
    ['Arroz com lentilha e abóbora','lentilha cozida',250,'abóbora em cubos pequenos',250,['2 g de cominho']],
    ['Arroz com sardinha e pimentão','sardinha em conserva escorrida',220,'pimentão em cubos',200,['150 g de tomate']],
    ['Arroz com grão-de-bico e espinafre','grão-de-bico cozido',250,'espinafre picado',180,['100 g de cenoura ralada']],
    ['Arroz com tofu e cogumelos','tofu firme em cubos',280,'cogumelos fatiados',220,['15 g de molho de soja']],
    ['Arroz com frango, milho e couve','frango cozido e desfiado',250,'couve em tiras',150,['120 g de milho cozido']],
    ['Arroz com feijão-branco e tomate','feijão-branco cozido',250,'tomate picado',250,['100 g de vagem picada']],
    ['Arroz com lombo e ervilhas','lombo suíno em cubos pequenos',300,'ervilhas congeladas',180,['100 g de pimentão picado']],
    ['Arroz com ricota e brócolis','ricota',180,'brócolis picado',250,['30 g de parmesão']]
  ];
  RICE.forEach(function(x,i){put('Premium · Arroz em uma panela',x[0],45,basic(x[2],x[1],x[3],x[4],x[5].concat(['160 g de arroz branco cru lavado e escorrido','420 g de água quente'])),[
    'Pese os ingredientes. Separe os componentes listados como cozidos; eles entram na finalização. Corte os vegetais em pedaços de no máximo 1 cm.',
    step('Refogue cebola e alho no azeite. '+([0,1,8].indexOf(i)>=0?'Junte a proteína crua e doure, mexendo.':'Se usar tofu, doure-o e reserve; nos outros casos, reserve a proteína para o final.'),6),
    'Junte arroz, sal e vegetais firmes, exceto folhas. Refogue por 1 minuto e adicione a água quente. Se houver tomate, cominho ou molho de soja, acrescente agora.',
    step('Cozinhe semitampado em fogo baixo por 15 a 20 minutos, até o arroz ficar macio. Se secar antes, adicione água quente em pequenas quantidades.',18),
    'Misture proteínas prontas, milho e folhas, quando presentes, e aqueça até 74 °C. Para arroz com carne crua, confira ave a 74 °C, carne moída a 71 °C ou suíno a 63 °C com 3 minutos de descanso. Ricota e parmesão entram ao final. Deixe repousar 3 minutos tampado e sirva.'],
    'A quantidade de água pode variar com a panela. Evite mexer continuamente enquanto o arroz cozinha.',img.geral);});

  var STUFF=[
    ['Abobrinha recheada de carne e arroz','abobrinha',400,'carne bovina moída crua',250,['120 g de arroz cozido']],
    ['Pimentão recheado de frango e milho','pimentão',400,'frango cozido e desfiado',250,['100 g de milho cozido']],
    ['Berinjela recheada de lentilha e ricota','berinjela',450,'lentilha cozida',250,['100 g de ricota']],
    ['Tomate recheado de atum e grão-de-bico','tomate firme',450,'atum em conserva escorrido',180,['150 g de grão-de-bico cozido']],
    ['Abóbora recheada de frango e espinafre','abóbora cabotiá em dois gomos sem sementes',500,'frango cozido e desfiado',250,['120 g de espinafre']],
    ['Batata recheada de brócolis e queijo','batata grande',450,'brócolis picado',250,['100 g de ricota','40 g de muçarela']],
    ['Batata-doce recheada de carne e feijão','batata-doce',450,'carne bovina moída crua',250,['120 g de feijão-preto cozido']],
    ['Abobrinha recheada de tofu e cenoura','abobrinha',450,'tofu firme esfarelado',250,['120 g de cenoura ralada']],
    ['Pimentão recheado de ovos e ervilhas','pimentão',400,'ovos sem casca batidos',200,['150 g de ervilhas congeladas']],
    ['Berinjela recheada de sardinha e milho','berinjela',450,'sardinha em conserva escorrida',200,['100 g de milho cozido']]
  ];
  STUFF.forEach(function(x,i){put('Premium · Legumes recheados',x[0],80,basic(x[2],x[1],x[3],x[4],x[5].concat(['180 g de passata de tomate','100 g de água'])),[
    'Preaqueça o forno a 200 °C. Corte o vegetal principal em duas metades. Retire parte da polpa, preservando uma borda firme. Pique a polpa para aproveitar no recheio; descarte sementes duras.',
    step('Asse as metades regadas com metade do azeite por cerca de 20 a 35 minutos, até quase macias. Para tomate e pimentão, bastam cerca de 10 a 15 minutos.',25),
    'Refogue cebola e alho no azeite restante. Junte a polpa comestível, a passata e água. '+([0,6].indexOf(i)>=0?'Adicione a carne moída e cozinhe até 71 °C.':i===8?'Cozinhe as ervilhas no molho e depois misture os ovos, mexendo até atingir 71 °C.':'Junte a proteína e os demais ingredientes de recheio, reservando a muçarela se houver, e cozinhe até o recheio alcançar 74 °C.'),
    'Incorpore arroz, grão-de-bico, milho ou feijão já cozidos, quando presentes na lista e ainda não adicionados. Aqueça o recheio a 74 °C, tempere com sal e distribua nas metades. Se houver muçarela, cubra com ela.',
    step('Volte ao forno por 10 a 15 minutos, até o recheio atingir 74 °C e os vegetais ficarem macios. Sirva uma metade por porção; se os vegetais forem pequenos, distribua o conjunto igualmente.',15)],
    'A polpa retirada aumenta o recheio; use assadeira justa para que os vegetais fiquem apoiados.',img.geral);});

  var SOUPS=[
    ['Sopa de frango com mandioquinha','peito de frango cru em cubos',300,'mandioquinha em cubos',300,['100 g de cenoura']],
    ['Sopa de carne moída com abóbora e feijão','carne bovina moída crua',280,'abóbora em cubos',300,['200 g de feijão cozido']],
    ['Creme de lentilha com tomate e espinafre','lentilha seca lavada',180,'tomate picado',250,['150 g de espinafre']],
    ['Sopa de grão-de-bico com couve-flor','grão-de-bico cozido',350,'couve-flor picada',250,['100 g de cenoura']],
    ['Caldo de feijão-branco com couve e tofu','feijão-branco cozido',300,'couve em tiras',150,['200 g de tofu em cubos']],
    ['Sopa de peixe com batata e tomate','filé de peixe branco em cubos',350,'batata em cubos pequenos',250,['200 g de tomate']],
    ['Creme de ervilha com frango','ervilha partida seca lavada',180,'cenoura em cubos',180,['200 g de frango cozido e desfiado']],
    ['Sopa de abóbora com grão-de-bico e coco','grão-de-bico cozido',300,'abóbora em cubos',350,['120 g de leite de coco']],
    ['Sopa de arroz com ovos e legumes','arroz branco cru',100,'cenoura em cubos pequenos',200,['200 g de ovos sem casca batidos','150 g de abobrinha']],
    ['Caldo de cogumelos com lentilha e batata','lentilha cozida',300,'cogumelos fatiados',200,['250 g de batata em cubos']]
  ];
  SOUPS.forEach(function(x,i){put('Premium · Sopas e caldos',x[0],i===6?70:i===2?60:45,basic(x[2],x[1],x[3],x[4],x[5].concat(['900 g de água'])),[
    'Separe os ingredientes e corte os vegetais em cubos de cerca de 1 cm. Se usar leguminosas listadas como cozidas, deixe-as prontas e escorridas.',
    step('Refogue cebola e alho no azeite. '+(i===0||i===1?'Acrescente a carne crua e refogue por 6 minutos.':'Refogue o vegetal principal por 3 minutos, reservando folhas e peixe cru.'),6),
    step('Junte água, sal, vegetais firmes e grãos secos previstos. Cozinhe em panela comum semitampada até tudo ficar macio; lentilha seca leva cerca de 25 a 30 minutos e ervilha partida, 35 a 45 minutos. Adicione água se secar demais.',i===2?30:i===6?40:20),
    'Junte as leguminosas já cozidas, tofu, frango pronto ou leite de coco, conforme a lista. Peixe cru entra nos últimos 10 a 15 minutos até alcançar 63 °C. Folhas entram nos últimos 3 minutos. Na sopa com ovos, despeje os ovos em fio e mexa até firmar a 71 °C.',
    'Para cremes, bata apenas parte da sopa e volte à panela; não bata líquidos quentes em copo fechado. Confira frango cru a 74 °C, carne moída a 71 °C e preparos com componentes prontos a 74 °C. Sirva em 2 tigelas.'],
    'O volume de água depende da evaporação; o tempo total informado considera a versão em panela comum.',img.geral);});

  var BURGERS=[
    ['Hambúrguer de frango e cenoura com legumes','frango moído cru',350,'cenoura ralada e espremida',120,['25 g de aveia fina','200 g de abobrinha']],
    ['Almôndegas bovinas com abóbora ao tomate','carne bovina moída',350,'abóbora cozida amassada e seca',120,['30 g de aveia fina','250 g de passata de tomate']],
    ['Bolinhos de atum e batata ao forno','atum em conserva escorrido',220,'batata cozida amassada',250,['50 g de ovo batido','25 g de farinha de arroz']],
    ['Hambúrguer de lentilha e cogumelos','lentilha cozida bem escorrida',300,'cogumelos picados',180,['45 g de aveia fina']],
    ['Hambúrguer de grão-de-bico com cenoura','grão-de-bico cozido bem escorrido',320,'cenoura ralada e espremida',150,['40 g de farinha de grão-de-bico']],
    ['Almôndegas de lombo com abobrinha','lombo suíno moído cru',350,'abobrinha ralada e espremida',150,['30 g de aveia fina','200 g de passata']],
    ['Bolinhos de peixe e mandioca assados','peixe cozido sem espinhas',250,'mandioca cozida amassada',250,['50 g de ovo batido','20 g de farinha de arroz']],
    ['Hambúrguer de feijão-preto e beterraba','feijão-preto cozido e escorrido',300,'beterraba cozida ralada e espremida',150,['45 g de aveia fina']],
    ['Bolinhos de tofu com arroz e brócolis','tofu firme bem seco esfarelado',250,'brócolis cozido bem picado',150,['180 g de arroz cozido','40 g de farinha de arroz']],
    ['Almôndegas de frango com ricota','frango moído cru',350,'ricota bem escorrida',130,['25 g de aveia fina','250 g de passata de tomate']]
  ];
  BURGERS.forEach(function(x,i){put('Premium · Hambúrgueres e bolinhos',x[0],60,basic(x[2],x[1],x[3],x[4],x[5]),[
    'Pese os ingredientes e seque bem os componentes cozidos ou ralados. Preaqueça o forno a 200 °C e forre uma assadeira com papel próprio para forno.',
    step('Reserve a abobrinha extra, quando prevista, para assar ao lado dos hambúrgueres. Refogue cebola e alho em metade do azeite. Se houver cogumelos ou outros legumes crus extras, refogue-os até macios e sem líquido acumulado. Deixe amornar.',5),
    'Amasse ou processe grosseiramente a proteína principal e o vegetal comestível da lista, sem usar liquidificador com carne crua. Junte o refogado, sal, aveia ou farinha e ovos quando previstos. Reserve a passata para o molho; reserve a abobrinha extra para assar ao lado.',
    'Modele 4 hambúrgueres achatados ou 10 bolinhos pequenos. Use mãos e utensílios limpos. Se a massa vegetariana estiver muito úmida, deixe 10 minutos na geladeira antes de modelar.',
    step('Pincele com o azeite restante e asse por cerca de 25 a 35 minutos, virando cuidadosamente na metade. Confira aves a 74 °C; carnes moídas bovina e suína a 71 °C; bolinhos de componentes cozidos e ovos a 74 °C.',30),
    'Se a receita incluir passata, aqueça-a separadamente e envolva os bolinhos prontos. Divida o preparo em 2 porções.'],
    'A espessura deve ser uniforme para o centro cozinhar sem queimar a superfície.',img.geral);});

  var HIDES=[
    ['Escondidinho de frango com mandioquinha','frango cozido e desfiado',300,'mandioquinha descascada',400,['150 g de tomate','50 g de muçarela']],
    ['Escondidinho de carne com abóbora','carne bovina moída crua',300,'abóbora cabotiá sem casca',450,['180 g de passata de tomate','40 g de parmesão']],
    ['Escondidinho de lentilha com batata-doce','lentilha cozida',350,'batata-doce descascada',400,['180 g de tomate','100 g de espinafre']],
    ['Escondidinho de peixe com batata','filé de peixe branco cru em cubos',350,'batata descascada',400,['180 g de tomate','80 g de requeijão']],
    ['Escondidinho de grão-de-bico com mandioca','grão-de-bico cozido',350,'mandioca descascada',400,['150 g de pimentão','180 g de passata']],
    ['Escondidinho de lombo com cenoura e batata','lombo suíno em cubos de 1 cm',350,'batata descascada',400,['180 g de cenoura','180 g de tomate']],
    ['Escondidinho de tofu com abóbora e cogumelos','tofu firme em cubos',350,'abóbora sem casca',450,['200 g de cogumelos']],
    ['Escondidinho de sardinha com inhame','sardinha em conserva escorrida',250,'inhame descascado',400,['200 g de tomate','100 g de milho']],
    ['Escondidinho de feijão-branco com batata','feijão-branco cozido',350,'batata descascada',400,['200 g de berinjela','180 g de passata']],
    ['Escondidinho de frango com couve-flor','frango cozido e desfiado',300,'couve-flor em floretes',450,['150 g de cenoura','120 g de ricota','40 g de muçarela']]
  ];
  HIDES.forEach(function(x,i){put('Premium · Escondidinhos',x[0],75,basic(x[2],x[1],x[3],x[4],x[5].concat(['600 g de água para cozinhar a base','80 g de água para o recheio'])),[
    'Preaqueça o forno a 200 °C. Corte a base e os vegetais extras em cubos pequenos. Cozinhe a base nos 600 g de água, acrescentando mais se necessário, até muito macia. Mandioca pode levar 25 a 35 minutos; descarte o fio central.',
    'Escorra e amasse a base com metade do azeite e metade do sal. Se houver ricota, incorpore-a ao purê. Reserve muçarela ou parmesão para gratinar.',
    step('Refogue cebola e alho no azeite restante. Junte o recheio principal, os vegetais extras, tomate ou passata e os 80 g de água. Cozinhe até o recheio e os vegetais amaciarem. Peixe cru deve alcançar 63 °C; carne moída 71 °C; lombo 63 °C com 3 minutos de descanso. Se houver requeijão ou milho, misture ao final.',18),
    'Coloque o recheio em refratário pequeno, cubra com o purê e espalhe o queijo reservado quando previsto.',
    step('Asse por 15 a 20 minutos até o centro atingir 74 °C e a superfície começar a dourar. Divida em 2 porções.',20)],
    'O purê de couve-flor precisa escorrer bem para a montagem não ficar aguada.',img.geral);});

  var PIES=[
    ['Torta de frango com milho e abobrinha','frango cozido e desfiado',250,'abobrinha ralada e espremida',180,['100 g de milho cozido']],
    ['Torta de atum com tomate e ervilhas','atum em conserva escorrido',220,'tomate sem sementes picado',180,['120 g de ervilhas']],
    ['Torta de lentilha com cenoura e ricota','lentilha cozida escorrida',250,'cenoura ralada',180,['100 g de ricota']],
    ['Torta de carne moída com pimentão','carne bovina moída crua',280,'pimentão em cubos',180,['120 g de tomate']],
    ['Torta de sardinha com couve','sardinha em conserva escorrida',220,'couve em tiras finas',150,['120 g de milho cozido']],
    ['Torta de tofu com cogumelos','tofu firme seco em cubos',250,'cogumelos picados',200,['80 g de espinafre']],
    ['Torta de grão-de-bico com brócolis','grão-de-bico cozido escorrido',250,'brócolis picado',200,['40 g de parmesão']],
    ['Torta de frango com abóbora e queijo','frango cozido e desfiado',250,'abóbora cozida amassada',200,['60 g de muçarela']],
    ['Torta de feijão-branco com berinjela','feijão-branco cozido escorrido',250,'berinjela em cubos pequenos',200,['150 g de tomate']],
    ['Torta de ovos com espinafre e ricota','ovos cozidos picados',200,'espinafre picado',180,['120 g de ricota']]
  ];
  PIES.forEach(function(x,i){put('Premium · Tortas salgadas',x[0],70,basic(x[2],x[1],x[3],x[4],x[5].concat(['100 g de ovos sem casca para a massa (cerca de 2 unidades)','100 g de farinha de aveia','120 g de leite','8 g de fermento químico'])),[
    'Preaqueça o forno a 180 °C e separe forma de 20 cm de diâmetro. Unte com metade do azeite. Pese os ingredientes, escorra preparos prontos e corte os vegetais.',
    step('Refogue cebola, alho e vegetais crus no azeite restante até amaciarem e perderem o excesso de água. '+(i===3?'Junte a carne moída e cozinhe até 71 °C.':'Junte a proteína principal e os demais ingredientes do recheio, exceto o queijo que preferir reservar para a cobertura, e aqueça.'),12),
    'Deixe o recheio amornar. Bata os ovos da massa com leite e sal, misture a farinha de aveia até uniforme e incorpore o fermento por último.',
    'Misture o recheio à massa e distribua na forma. Se reservar queijo, espalhe por cima.',
    step('Asse por cerca de 30 a 40 minutos, até a massa firmar e o centro alcançar 74 °C. Aguarde 5 minutos antes de cortar e divida em 2 porções.',35)],
    'Não acrescente mais líquido ao recheio; vegetais úmidos devem ser bem escorridos para a torta firmar.',img.geral);});

  if(n!==150)throw new Error('Almoços: catálogo incompleto ('+n+').');
})();
