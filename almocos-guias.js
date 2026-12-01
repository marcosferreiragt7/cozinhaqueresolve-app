/* Quinze guias da coleção, entregues dentro do app. */
(function(){
  'use strict';
  var G=window.GUIAS;
  function add(id,nome,emoji,pre,sub,itens){G.push({id:'af-g-'+id,col:'almocos',produto:pre?'almocos_premium':'almocos',nome:nome,emoji:emoji,sub:sub,itens:itens.map(function(x){return {n:x[0],t:x[1]};})});}
  add('lanches','Lanches para o intervalo','🥪',false,'15 combinações com quantidades e montagem para duas pessoas',[
    ['Antes de escolher','As combinações rendem 2 lanches. São sugestões culinárias, não porções nutricionais individuais. Leite, ovo, trigo, soja, amendoim e gergelim aparecem em algumas opções: confira os rótulos e suas restrições. Itens indicados como cozidos devem estar previamente preparados e conservados adequadamente.'],
    ['1. Iogurte com banana e canela','Divida 300 g de iogurte natural em duas tigelas, acrescente 160 g de banana em rodelas e 1 g de canela. Monte na hora. Contém leite.'],
    ['2. Pão com ricota e tomate','Amasse 120 g de ricota com 5 g de azeite e 1 g de sal. Recheie 100 g de pão com a pasta e 100 g de tomate fatiado. Contém trigo e leite.'],
    ['3. Tapioca com ovo mexido','Faça dois discos com 100 g de goma de tapioca hidratada. Em outra frigideira, aqueça 5 g de azeite e cozinhe 100 g de ovos sem casca com 1 g de sal até firmarem a 71 °C. Recheie e dobre. Contém ovo.'],
    ['4. Maçã com pasta de amendoim','Corte 300 g de maçã sem sementes e distribua 30 g de pasta de amendoim para acompanhar. Prepare na hora. Contém amendoim.'],
    ['5. Torrada com feijão-branco','Amasse 150 g de feijão-branco cozido com 10 g de azeite, 10 g de suco de limão e 1 g de sal. Distribua em 80 g de torradas. Contém trigo conforme o rótulo da torrada.'],
    ['6. Cuscuz com queijo','Hidrate 100 g de flocão de milho com 70 g de água e 1 g de sal por 10 minutos. Cozinhe na cuscuzeira tampada por cerca de 10 minutos após formar vapor, seguindo o fabricante. Divida e acrescente 60 g de queijo. Contém leite.'],
    ['7. Iogurte com mamão','Divida 300 g de iogurte e 200 g de mamão sem casca e sementes em duas tigelas. Misture ao servir. Contém leite.'],
    ['8. Sanduíche de frango e cenoura','Misture 160 g de frango cozido desfiado, 50 g de cenoura ralada e 50 g de ricota amassada. Recheie 100 g de pão. Use componentes refrigerados adequadamente e monte perto do consumo. Contém trigo e leite.'],
    ['9. Omelete com tomate','Bata 150 g de ovos sem casca com 80 g de tomate sem sementes e 1 g de sal. Aqueça 5 g de azeite em frigideira pequena e cozinhe tampado em fogo baixo até o centro alcançar 71 °C. Divida em duas partes. Contém ovo.'],
    ['10. Pão com pasta de atum','Misture 120 g de atum escorrido com 50 g de iogurte e 10 g de mostarda. Recheie 100 g de pão e monte perto de consumir. Contém peixe, leite e trigo; confira a mostarda.'],
    ['11. Queijo e fruta da estação','Separe 80 g de queijo e 250 g de fruta comestível higienizada. Divida em duas porções. Contém leite.'],
    ['12. Cenoura com homus','Bata 180 g de grão-de-bico cozido com 20 g de tahine, 10 g de limão, 10 g de azeite, 20 g de água e 1 g de sal. Sirva com 200 g de cenoura higienizada em palitos. Contém gergelim.'],
    ['13. Batata-doce com ricota','Reaqueça 250 g de batata-doce cozida a 74 °C e sirva com 100 g de ricota e 5 g de azeite. Acrescente a ricota ao servir. Contém leite.'],
    ['14. Panqueca de banana e ovo','Amasse 160 g de banana e bata com 100 g de ovos sem casca. Unte frigideira antiaderente com 5 g de azeite e cozinhe quatro panquecas pequenas em fogo baixo, dos dois lados, até 71 °C no centro. Contém ovo.'],
    ['15. Milho com ricota temperada','Reaqueça 250 g de milho cozido a 74 °C. Sirva com 100 g de ricota misturada a 10 g de limão e 5 g de azeite. Contém leite.'],
    ['Como organizar','Escolha duas combinações por semana e some os itens antes de comprar. Não prepare todos os lanches perecíveis para cinco dias de geladeira. Mantenha frios a 4 °C ou menos e retire apenas o que usar. Preparos com cocção não são todos opções de cinco minutos.']
  ]);
  G.push({id:'af-g-semana',col:'almocos',produto:'almocos',emoji:'📅',nome:'Sua semana encaminhada',sub:'Cinco almoços para duas pessoas com lista agrupada das fichas',cardapio:[
    {tipo:'SEGUNDA · FRANGO',id:'af-frango-xadrez-de-panela'},
    {tipo:'TERÇA · OVOS',id:'af-omelete-de-brocolis-com-ricota'},
    {tipo:'QUARTA · LEGUMINOSAS',id:'af-grao-de-bico-com-espinafre-e-tomate'},
    {tipo:'QUINTA · CARNE',id:'af-carne-moida-com-abobrinha-e-feijao'},
    {tipo:'SEXTA · PEIXE',id:'af-tilapia-de-forno-com-tomate-e-batata'}
  ],porcoes:[
    {n:'Rendimento e lista',t:'Cada ficha rende 2 porções. O botão de lista reúne os ingredientes das cinco receitas; confira a despensa antes de comprar. Acompanhamentos adicionais precisam de sua própria lista.'},
    {n:'Cinco escolhas, não cinco dias de geladeira',t:'Cozinhe no dia ou congele o que não será usado dentro do prazo. Há refeições com carne, peixe e ovos; não aplique uma validade única sem considerar o preparo.'},
    {n:'O que adiantar',t:'Confira componentes indicados como cozidos, como feijão e grão-de-bico. Se partir de grão seco, inclua demolho e cocção no planejamento. Mantenha utensílios separados para crus e alimentos prontos.'},
    {n:'Conservação',t:'Distribua em recipientes rasos e refrigere a 4 °C ou menos em até 2 horas; acima de 32 °C de ambiente, em até 1 hora. Use sobras refrigeradas em até 2 dias neste planejamento e congele o que precisar durar mais. Reaqueça a 74 °C.'},
    {n:'Se trocar um prato',t:'Abra a nova ficha, confira rendimento e ingredientes e ajuste a lista. Uma troca culinária não é equivalência nutricional. Escolha conforme sua preferência e necessidade individual.'}
  ]});
  add('trocas','Trocas que fazem sentido','🔄',false,'Substituições por função, sabor, textura e preparo',[
    ['Identifique a função','Veja se o ingrediente fornece estrutura, umidade, proteína, acidez ou sabor. Trocar ervas costuma mudar menos a execução que trocar ovo, farinha ou um ingrediente cremoso.'],
    ['Legumes','Use peso semelhante apenas como ponto de partida, sem equivalência nutricional. Ajuste corte e sequência: cenoura demora mais que abobrinha; folhas entram ao final; abóbora pode se desfazer antes da batata.'],
    ['Leguminosas','Use a quantidade cozida e escorrida indicada. Lentilha, feijão-branco e grão-de-bico têm texturas diferentes. Grão seco não substitui diretamente cozido sem recalcular água e tempo.'],
    ['Proteínas','Não use o tempo do peixe para cozinhar frango. Escolha uma ficha específica da proteína desejada. Use termômetro: aves 74 °C, peixe 63 °C, carne moída 71 °C.'],
    ['Lácteos e restrições','Versão sem lactose ainda contém proteína do leite e não atende alergia ao leite. Bebida vegetal altera sabor e espessura. Use apenas quando a ficha comportar e confira os rótulos.'],
    ['Farinha e ovo','Não há troca universal para todas as tortas e bolinhos. Para restrições, use formulação específica. Aveia comum pode conter glúten; confira certificação e contaminação cruzada quando necessário.'],
    ['Registre o ajuste','Anote ingrediente, peso e alteração de tempo. A experiência da sua cozinha ajuda a próxima execução, mas não transforma improviso em resultado garantido.']
  ]);
  add('bebidas','Bebidas para acompanhar','🍋',false,'Cinco preparos pelo sabor, sem promessas medicinais',[
    ['Água de laranja e hortelã · 1 litro','Misture 1000 g de água potável, 150 g de laranja higienizada em rodelas e 5 g de hortelã culinária higienizada em jarra limpa. Refrigere por 20 minutos. Retire a fruta se amargar.'],
    ['Água de pepino e limão · 1 litro','Misture 1000 g de água potável, 100 g de pepino higienizado em fatias e 30 g de suco de limão. Mantenha refrigerado até servir.'],
    ['Água de abacaxi · 1 litro','Use 1000 g de água potável, 180 g de abacaxi sem casca em cubos e 4 g de hortelã culinária higienizada. Misture e sirva gelada. Não use partes estragadas da fruta.'],
    ['Infusão de hortelã · 500 ml','Prepare um sachê culinário com 500 g de água potável conforme tempo e temperatura do rótulo. Retire o sachê. Refrigere se servir gelada. Não utilize plantas desconhecidas ou óleos essenciais.'],
    ['Chá preto com limão · 500 ml','Prepare um sachê de chá preto com 500 g de água potável conforme o rótulo e acrescente 15 g de suco de limão. Contém cafeína; escolha as águas aromatizadas se cafeína não for adequada para você.'],
    ['Conservar e servir','Faça pequenas quantidades, mantenha refrigeradas e consuma no mesmo dia. Use gelo potável e recipientes limpos. Limão e fruta não esterilizam a bebida.'],
    ['O que é este bônus','Variação de sabor para acompanhar a refeição, sem alegação de detox, emagrecimento ou redução de inchaço. Confira a adequação dos ingredientes se houver restrição ou orientação profissional individual.']
  ]);
  add('jantares','Jantares sem complicação','🌙',false,'Cinco caminhos usando fichas completas da coleção',[
    ['Comece pelo que está disponível','Confira ingredientes e conservação. As fichas seguintes rendem 2 porções. Procure pelo nome na busca do app e abra a receita para conferir quantidades e preparo.'],
    ['Frigideira','Omelete de cogumelos com espinafre: o cogumelo perde a água antes da entrada dos ovos. Confira o centro a 71 °C. A ficha é af-omelete-de-cogumelos-com-espinafre.'],
    ['Panela com leguminosas','Feijão-branco com tomate e couve: parte do feijão previamente cozido e escorrido. Se só tem grão seco, inclua o preparo antecipado. Ficha af-feijao-branco-com-tomate-e-couve.'],
    ['Frango e molho','Frango cremoso com abóbora: cozinhe frango e abóbora completamente e adicione iogurte com fogo desligado, como a ficha orienta. Ficha af-frango-cremoso-com-abobora.'],
    ['Aproveitamento planejado','Carne moída com repolho e arroz usa arroz previamente pronto e conservado adequadamente. Aqueça o conjunto a 74 °C. Ficha af-carne-moida-com-repolho-e-arroz.'],
    ['Peixe de forno','Pescada assada com abobrinha e grão-de-bico: confira os ingredientes e o centro do peixe a 63 °C. Ficha af-pescada-assada-com-abobrinha-e-grao-de-bico.'],
    ['A data não recomeça','Transformar um preparo pronto em outro prato não reinicia a conservação. Guarde porções antes de levar à mesa e siga a referência do ingrediente mais antigo. Não recupere alimento conservado inadequadamente por reaquecimento.']
  ]);
  add('base','Uma base, outros pratos','🥘',true,'Mapa para variar sem repetir a refeição inteira',[
    ['Escolha a base','Frango cozido desfiado, grão-de-bico ou legumes podem aparecer em pratos diferentes. A base não substitui a ficha final: água, tempero e execução mudam.'],
    ['Frango desfiado','Use nas fichas Macarrão com frango, abobrinha e limão; Arroz com frango, milho e couve; Escondidinho de frango com mandioquinha. Some as quantidades antes de preparar. Não conte a base como três refeições já prontas.'],
    ['Grão-de-bico','Use no Grão-de-bico com espinafre e tomate, no Macarrão com grão-de-bico e pimentão ou no Hambúrguer de grão-de-bico com cenoura. Para hambúrguer, o grão deve estar bem escorrido e seco.'],
    ['Legumes','Cenoura pode entrar ralada em fritada ou em cubos num molho. Defina o corte depois de escolher a ficha; corte diferente muda textura e tempo.'],
    ['Divida e identifique','Separe porções com nome e data. Congele as que não usar no prazo. Ao transformar a base, mantenha a data original e a orientação do componente mais antigo.']
  ]);
  add('hoje','Comece pelo almoço de hoje','⏱️',true,'Escolha conforme o tempo real e o que já está pronto',[
    ['Confira o tempo','Leia tempo total e observação de pré-preparo. Uma receita de 35 minutos com feijão cozido não inclui começar do grão seco.'],
    ['Confira a disponibilidade','Veja o que está em condição adequada de uso. Proteína congelada exige descongelamento apropriado; se não houver tempo, escolha outra receita.'],
    ['Confira o utensílio','Frigideira, panela e forno têm funções diferentes. Não troque forno por air fryer nem panela comum por pressão conservando automaticamente o tempo.'],
    ['Leia antes de começar','Confira todos os ingredientes e etapas. Separe pesos, recipientes e termômetro culinário antes de ligar o fogo.'],
    ['Termine e registre','Cozinhe no ponto indicado, confira temperatura segura e sirva. Anote seu tempo e eventuais ajustes no guia Seu repertório da semana.']
  ]);
  add('mercado','Lista por setor do mercado','🛒',true,'Modelo de compra, despensa e conferência de quantidades',[
    ['Antes de sair','Escolha fichas e porções, some os ingredientes repetidos e desconte a despensa. Peso cru, cozido e escorrido não são equivalentes.'],
    ['Hortifruti','Liste legumes, folhas, frutas e ervas. A ficha indica a parte utilizável; cascas e sementes podem exigir compra maior. Confira estado de conservação e a unidade vendida.'],
    ['Proteínas e refrigerados','Anote corte e condição: frango cru, atum escorrido, ovos, ricota. Planeje transporte refrigerado quando necessário e guarde perecíveis ao chegar.'],
    ['Mercearia','Separe arroz, massas, grãos, farinhas, tomate e temperos. Confira embalagens abertas e validade. Compare o preço por quilo.'],
    ['Modelo','Receita: ____; porções: ____; ingrediente: ____; necessário: ____; tenho: ____; comprar: ____. Agrupe os itens por setor para revisar no mercado.'],
    ['Economia possível','Pacote grande só ajuda se couber no orçamento, no armazenamento e no uso previsto. Não há custo fixo por refeição prometido, pois os preços variam por lugar e época.']
  ]);
  add('ordem','Cozinha em ordem','🧺',true,'Sequência de higiene, separação e execução',[
    ['Leia e separe','Confira ingredientes, etapas, espera e tamanho do utensílio. Separe tudo antes de ligar o fogão.'],
    ['Higiene','Lave mãos com água e sabão. Limpe bancadas e utensílios. Higienize vegetais conforme o alimento e o rótulo do produto adequado.'],
    ['Cru separado de pronto','Não coloque alimento pronto no prato usado para carne crua. Use utensílios separados ou lave e higienize entre usos. Não lave frango cru, porque respingos espalham contaminação.'],
    ['Pese antes','Separe secos, líquidos e vegetais. Mantenha carnes refrigeradas até usar; não deixe perecíveis na bancada durante preparo longo.'],
    ['Sequência','Comece pelo forno, água da massa ou vegetal firme. Faça molhos e componentes rápidos depois. Não encurte a cocção segura para ganhar tempo.'],
    ['Finalize','Sirva ou distribua em recipientes rasos para resfriamento e refrigeração adequados. Limpe o ambiente e identifique o que ficou disponível.']
  ]);
  add('textura','Ponto e textura','🥄',true,'Ajustes culinários sem perder a referência da ficha',[
    ['Molho grosso','Adicione o líquido previsto em pequenas quantidades e mexa. Água não substitui automaticamente leite ou caldo salgado.'],
    ['Molho ralo','Confira tamanho da panela e tempo de redução. Destampe apenas quando o preparo permitir. Não adicione farinha crua sem formular quantidade e cocção.'],
    ['Legumes moles','Padronize cortes e coloque ingredientes firmes antes dos delicados. Folhas e abobrinha cozinham mais rápido que cenoura e batata grossas.'],
    ['Proteína seca','Confira espessura, fogo e tempo e use termômetro. Reduzir a cocção abaixo do ponto seguro não é solução de textura.'],
    ['Torta úmida','Escorra recheios e use a forma indicada. Confira a firmeza e a temperatura central; não sirva massa crua porque a superfície dourou.'],
    ['Segurança','Aves: 74 °C; carne moída e pratos com ovos: 71 °C; peixe: 63 °C; cortes inteiros bovinos e suínos: 63 °C com 3 minutos de descanso. Cor sozinha não confirma segurança.']
  ]);
  add('marmita','Marmita bem montada','🍱',true,'Componentes, recipiente, transporte e aquecimento',[
    ['Recipiente','Use material próprio para alimentos e compatível com geladeira, congelador ou aquecimento conforme o fabricante. Não aqueça embalagem descartável sem essa indicação.'],
    ['Texturas','Separe folhas, crocantes e molhos quando necessário. Retire componentes frios antes de reaquecer a parte quente.'],
    ['Resfriar','Distribua preparos em recipientes rasos e refrigere a 4 °C ou menos em até 2 horas; em calor acima de 32 °C, em até 1 hora. Identifique data e nome.'],
    ['Transportar','Use bolsa térmica com gelo reutilizável para manter frio e leve à geladeira ao chegar. Não deixe a marmita no carro ou na mesa até o almoço.'],
    ['Reaquecer','Aqueça sobras a 74 °C no centro. No micro-ondas, redistribua o alimento e siga o equipamento para reduzir pontos frios. Aqueça apenas o que consumir.'],
    ['Não recuperar falha de conservação','Não use cheiro ou aparência como garantia. Se ficou tempo excessivo sem condição adequada, descarte; temperar ou reaquecer não corrige o problema.']
  ]);
  add('guardar','O que guardar e como usar','🧊',true,'Identificação, refrigeração, congelamento e rastreabilidade',[
    ['Etiqueta','Registre preparo, data, porções, conservação e aquecimento. Para venda, validade e rotulagem precisam de critérios e regras locais; este guia doméstico não certifica validade comercial.'],
    ['Geladeira','Mantenha a 4 °C ou menos. Distribua em recipientes rasos e refrigere em até 2 horas, ou 1 hora em ambiente acima de 32 °C. Neste planejamento, use sobras refrigeradas em até 2 dias.'],
    ['Congelador','Congele porções resfriadas adequadamente e identificadas, em recipiente próprio. Mantenha a −18 °C ou menos e programe uso em até 30 dias para qualidade neste roteiro. Congelar não recupera alimento inadequado.'],
    ['Descongelar','Faça na geladeira em recipiente que retenha líquidos. Não descongele por horas na bancada. Se usar micro-ondas, siga o equipamento e conclua o aquecimento logo depois.'],
    ['Mudou de prato','Mantenha a data original da base e considere o ingrediente mais antigo. Acrescentar ingredientes e reaquecer não reinicia a conservação.'],
    ['Inventário','Preparo: ____; data original: ____; porções: ____; geladeira/congelador: ____; uso previsto: ____; orientação da ficha: ____. Revise antes de comprar novamente.']
  ]);
  add('porcoes','Porções para sua casa','⚖️',true,'Quantidades, utensílios e ajustes de produção',[
    ['Fator','Porções desejadas divididas pelas porções da ficha. De 2 para 4, fator 2. De 2 para 3, fator 1,5.'],
    ['Exemplo','Uma ficha para 2 com 350 g de frango, 200 g de legumes e 10 g de azeite passa, como ponto de partida, a 700 g, 400 g e 20 g para 4. Confira tempero e tamanho da panela.'],
    ['Tempo','Dobrar quantidade não significa dobrar tempo. Panela cheia acumula líquido. Faça em lotes se necessário e confira o centro de cada preparo.'],
    ['Forma','Preserve espessura em tortas e escondidinhos ou divida em formas. Uma forma muito alta pode deixar a superfície pronta antes do centro.'],
    ['Central PRO','O ajustador recalcula ingredientes para quem tem Premium. Você ainda precisa conferir água, utensílio, tempo e ponto. A ferramenta não é uma prescrição nutricional.'],
    ['Anotação','Receita: ____; porções originais: ____; desejadas: ____; fator: ____; utensílio: ____; tempo observado: ____. Guarde para a próxima produção.']
  ]);
  add('aproveitar','Aproveite sem repetir o prato','♻️',true,'Planeje usos diferentes com segurança',[
    ['Antes da compra','Defina dois usos para o ingrediente: cenoura ralada em fritada e em cubos no molho; abóbora em purê e refogado. O corte muda conforme a ficha.'],
    ['Siga as quantidades','Leia as receitas completas antes de dividir. Peso de alimento cru, cozido e escorrido não é a mesma coisa.'],
    ['Preparação pronta','Confira data e conservação. A nova receita não reinicia prazo. Separe porções limpas antes de levar à mesa.'],
    ['Congele o que não usar logo','Identifique e congele em condição adequada. Não misture sobras de idades diferentes sem considerar a mais antiga.'],
    ['Quando descartar','Se houve falha de armazenamento ou contaminação, não tente recuperar com cozimento. Descartar também faz parte de cozinhar com responsabilidade.'],
    ['A próxima semana','Anote o que comprou, usou e perdeu. Ajuste a quantidade e escolha pratos que aproveitem melhor o uso real da sua casa.']
  ]);
  add('repertorio','Seu repertório da semana','📝',true,'Preferências, tempo observado e próximas escolhas',[
    ['Depois de cozinhar','Registre receita, porções servidas, tempo, equipamento e ajustes. Separe preferência pessoal de problema de execução.'],
    ['Modelo','Receita: ____; data: ____; porções: ____; tempo real: ____; o que funcionou: ____; o que mudarei: ____; repetir: sim/não; ingredientes restantes: ____.'],
    ['Próxima semana','Escolha algumas favoritas e uma novidade conforme sua rotina. Não é necessário preparar toda a coleção para aproveitar os guias.'],
    ['Desafio','Marque só o que realmente preparou. Use desfazer se registrar por engano. XP e selos acompanham o uso; não indicam resultado nutricional nem certificação profissional.'],
    ['Premium','Registre custos, ajustes e lotes na Central PRO se produzir em quantidade. Exemplos de margem não são promessa de renda; compare seus próprios números.'],
    ['Antes de comprar','Consulte o que já existe, o que foi bem aceito e o que precisa mudar. Atualize a lista por setor usando sua experiência da semana.']
  ]);
})();
