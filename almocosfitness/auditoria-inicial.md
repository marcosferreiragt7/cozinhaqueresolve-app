# Auditoria inicial — Almoços Fitness que Resolvem

Data: 01/12/2026. Verificações de leitura na Cakto, no Meta e no código. Nenhum produto ativo alterado, nenhuma duplicação executada, nenhum pedido/Pix criado e nenhuma compra realizada.

## Decisões atualizadas do Marcos

- Reutilizar e aperfeiçoar produtos existentes. Criar cadastro novo apenas quando não houver equivalente; não duplicar desnecessariamente.
- Preservar acessos de compradores anteriores, links e vínculos de produtos existentes.
- Entregar exatamente o ofertado na página: receitas, bônus, desafios, Central PRO no Premium, acesso e upgrades.
- Preço anunciado e efetivamente pago à vista: Essencial R$ 19,90; Premium R$ 29,90.
- O checkout existente acrescenta R$ 0,99. Conforme orientação, cadastrar base R$ 18,91 / R$ 28,91 quando essa mesma taxa se aplicar. Verificar total antes de publicar; não diminuir o preço anunciado para 18,91 / 28,91.
- Revisar o total também dos bumps e do upgrade. Não assumir que a plataforma cobra a taxa separadamente em cada adicional ou que o parcelamento tem o mesmo total.

## Cakto: modelo existente inspecionado

| Produto | ID | Preço-base atual observado | Acesso | Pixel |
|---|---|---|---|---|
| Bolos Essencial | b5208942-c541-46d5-a20a-f77615ac4e8f | R$ 19,90 | Vitalício | 1727998194935547 |
| Bolos Premium | 72de7545-5aa4-4f93-a1b0-715c3e39be2c | R$ 29,90 | Vitalício | 1727998194935547 |

- Ambos mostram token verificado e envio Navegador + servidor. Os valores dos tokens não foram revelados nem comparados; a igualdade literal do token entre cadastros ainda não foi comprovada.
- Nos dois, as opções de não enviar eventos de order bump e upsell estão desmarcadas. Isso é configuração observada, não prova de duplicação de vendas.
- Essencial aponta o pós-compra para https://app.cozinhaqueresolve.com/bolosfitness/upgrade/.
- E-mail de confirmação imediato habilitado; canal Acesso por e-mail configurável; nome de exibição Cozinha que Resolve.
- Bumps de Bolos: Fit com 3 Ingredientes, Airfryer Fit, Salgados Fit, Saladas no Pote e Pães. Não estão pré-selecionados. A opção de mostrar após primeiro campo preenchido está ligada.
- Ações do produto na lista oferecem Duplicar. Foi apenas constatado, não executado.
- Busca por Almo em todos os status retornou nenhum produto. Isso não exclui um cadastro sob nome totalmente diferente.

## Inventário ativo filtrado por Resol

Pão de Queijo e Salgados de Forno (20 receitas); Biscoitos e Torradas (20); Recheios e Patês (20); Pães Essencial/Premium/Upgrade; Saladas no Pote Essencial/Premium/Upgrade; Marmitas da Semana (20); Wraps e Lanches Frios (20); Sucos e Águas Saborizadas (20); Salgados Fit (20); Airfryer Fit (20 bolos/doces/lanches doces); Fit com 3 Ingredientes (20); Bolos Essencial/Premium/Upgrade; Central PRO; Panetones Essencial/Premium/Upgrade; Ceia Kit Completo; Kit Presente; Ceia Resolvida.

Airfryer Fit já existe e precisa de análise de equivalência: o conteúdo atual é de preparos doces, enquanto a futura coleção pode ter escopo mais amplo. Não substituir ou remover o conteúdo vendido anteriormente. Os demais complementos também devem ser comparados antes de criar cadastro novo.

## Rastreamento observado

Pixel: Pixel_Receitas, ID 1727998194935547. Meta mostra API de Conversões + Pixel. App e checkout Bolos usam o mesmo ID.

No histórico disponível consultado:

- PageView: presente, ativo; correspondência 6,1/10 na tela consultada.
- ViewContent (Ver conteúdo): presente, ativo; correspondência 6,1/10.
- InitiateCheckout: presente no histórico.
- Purchase: presente; busca nominal encontrou 3 registros, último recebido há 29 dias na interface consultada. A ausência na janela inicial de 28 dias não significava que nunca existiu.
- AddPaymentInfo: não encontrado na busca nominal.
- AddToCart e Lead: não encontrados na busca nominal; não são automaticamente necessários ao funil descrito pelo Marcos.
- Há eventos próprios do app, como Entrada, Liberou, VerUpsell e desafios.
- Diagnóstico: Nenhum erro no momento, considerando a janela de erros ativos dos últimos 3 dias. Não equivale a certificar o funil completo.

### Os cinco estágios definidos pelo Marcos

| Estágio | Mapeamento proposto a validar | Estado atual |
|---|---|---|
| Visita à página | PageView | Confirmado em código e histórico |
| Interesse por rolagem/clique | ViewContent com critério de engajamento; clique pode requerer sinal separado conforme sua função | Hoje ViewContent dispara no carregamento, não na rolagem; gatilho pretendido precisa ser implementado/testado na nova página |
| Entrada no checkout | InitiateCheckout | Página dispara no clique; Cakto documenta disparo ao abrir checkout. Verificar contagem e eventual duplicação antes de replicar |
| Informações de pagamento, cartão/Pix | AddPaymentInfo ou evento de intenção equivalente, somente diante de evidência real do checkout | Não confirmado. Selecionar Pix não é comprovar dados inseridos; gerar Pix não é compra paga |
| Compra aprovada | Purchase | Histórico presente; nova compra controlada ainda não testada |

O código local de Bolos não fornece eventID no InitiateCheckout da página. A Cakto informa deduplicação no seu envio navegador/servidor; não se comprovou deduplicação entre o clique enviado pela página e a visita registrada pelo checkout.

Fontes oficiais lidas:

- https://ajuda.cakto.com.br/pt-br/articles/56-como-configurar-o-pixel-do-facebook-na-cakto — documenta InitiateCheckout na abertura, Purchase na aprovação e a importância do token para Pix pago posteriormente. Não documenta AddPaymentInfo como evento automático nesse texto.
- https://ajuda.cakto.com.br/pt-br/articles/1-como-funcionam-os-webhooks-na-cakto-guia-completo — relaciona eventos como pix_gerado, purchase_approved e purchase_refused. Possível fonte de integração, ainda não implementada.

## Teste de UTMs e checkout

Teste identificado por utm_source=auditoria e utm_campaign=almocos_20261201.

- Página repassa utm_source, utm_medium, utm_campaign, utm_term, utm_content e utm_id, além de sck, para os links de checkout.
- Não repassou ad_id, adset_id ou placement enviados na URL de teste.
- Fonte local confirma lista permitida restrita aos UTMs, sck, src e fbclid. Há persistência local de origem por 30 dias.
- Checkout abriu normalmente e exibiu preço-base R$ 19,90 mais taxa de R$ 0,99. No Pix: R$ 20,89. Isso motivou a decisão de base 18,91/28,91 para total 19,90/29,90 quando aplicável.
- Cartão abriu com parcelamento selecionado de 4x; não assume total igual ao à vista. Conferir configuração de parcelas dos novos produtos para não prometer total incorreto.
- Não foram preenchidos dados, gerado Pix ou pressionado pagamento.

## Matriz promessa × entrega — ainda pendente

| Promessa da página | Entrega necessária | Critério de conclusão |
|---|---|---|
| Essencial 50 receitas | 50 fichas distintas | Ingredientes, rendimento, tempo, passos, dicas e imagens; acessos conferidos |
| Premium 150 receitas | 50 Essencial + 100 adicionais | Sem contagem duplicada, sem liberar extras no Essencial |
| 5/15 bônus | 5 guias comuns + 10 Premium | Conteúdo integral no app, links funcionando e regras de acesso |
| App gamificado e desafio semanal | Integração ao nível geral e desafio Almoços | Marca/desmarca coerente, XP sem duplicação, metas e recompensas consistentes |
| Central PRO no Premium | Direitos de acesso à ferramenta | Premium libera, Essencial não ganha direito indevido; compradores já habilitados preservados |
| Upgrade +R$ 10 | Produto/oferta upgrade e vitrine condicional | Valor final R$ 10; Essencial ganha Premium; comprador Premium não recebe oferta repetida |
| Acesso vitalício | Configuração e entrega coerentes | Sem cobrança adicional pelo mesmo acesso |
| Bumps | Coleções e ofertas corretas | Verificar quantidades, planos e total efetivamente cobrado antes de anunciar |
| Link pronto para anúncios | Página publicada + checkout + rastreamento | Fluxo completo verificado, inclusive compra e liberação em teste controlado |

Esta auditoria não certifica a nova coleção como pronta. Página atual segue como prévia e não foi publicada nesta etapa.
