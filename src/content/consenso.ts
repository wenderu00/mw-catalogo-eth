import type { Conceito } from "./types";

export const consenso: Conceito[] = [
  {
    id: "proof-of-stake",
    titulo: "Proof of Stake",
    categoria: "consenso",
    nivel: "iniciante",
    resumo: "O mecanismo em que validadores depositam ETH como garantia para propor e votar em blocos, e perdem parte dele se trapacearem.",
    explicacao: [
      "Uma rede descentralizada precisa de uma forma de todos concordarem sobre qual é a versão oficial da história. No Ethereum, desde setembro de 2022, isso é feito por Proof of Stake (prova de participação).",
      "Nesse modelo, quem quer ajudar a produzir blocos deposita ETH como garantia e se torna validador. Os validadores se revezam propondo blocos e votando nos blocos dos outros.",
      "A segurança vem do dinheiro em jogo: quem segue as regras recebe recompensas; quem tenta enganar a rede pode perder parte do depósito. Atacar a rede exigiria controlar uma fração enorme de todo o ETH depositado — e arriscar perdê-lo.",
      "Antes, o Ethereum usava Proof of Work, em que a segurança vinha de gastar energia com mineração. A troca reduziu o consumo de energia da rede em cerca de 99,9%.",
    ],
    analogia:
      "É como um júri em que cada jurado deixa uma caução valiosa antes de votar. Votar com honestidade rende uma pequena remuneração; ser pego mentindo faz perder parte da caução.",
    tecnico: {
      texto: [
        "O Proof of Stake do Ethereum combina dois mecanismos: LMD GHOST, a regra de escolha de bifurcação que define a ponta da cadeia a cada momento, e Casper FFG, o mecanismo que dá finalidade a checkpoints. Juntos, formam o protocolo conhecido como Gasper.",
        "O peso de cada voto é proporcional ao saldo efetivo do validador, e as assinaturas usam o esquema BLS, que permite agregar milhares de votos em uma única assinatura compacta.",
      ],
    },
    pontosChave: [
      "Validadores depositam ETH como garantia.",
      "Comportamento honesto gera recompensas; trapaça gera punições.",
      "Usado pelo Ethereum desde The Merge (setembro de 2022).",
      "Consome uma fração mínima da energia do Proof of Work.",
    ],
    relacionados: ["validadores", "finalidade", "the-merge", "staking"],
    tags: ["consenso", "pos", "segurança"],
  },
  {
    id: "validadores",
    titulo: "Validadores",
    categoria: "consenso",
    nivel: "intermediario",
    resumo: "Participantes que depositam no mínimo 32 ETH para propor blocos, votar na cadeia correta e manter a rede segura.",
    explicacao: [
      "Um validador é uma identidade na camada de consenso que tem ETH depositado como garantia. Para ativar um validador, é preciso depositar no mínimo 32 ETH no contrato de depósito.",
      "Validadores têm três tarefas principais: propor um bloco quando são sorteados para um slot, votar (atestar) a cada época sobre qual é a cadeia correta e, ocasionalmente, participar do comitê de sincronização, que ajuda clientes leves a acompanhar a rede.",
      "Rodar um validador exige um computador ligado o tempo todo, com um cliente de execução, um cliente de consenso e um cliente validador. Ficar offline gera pequenas perdas; agir de forma maliciosa gera punições bem maiores.",
      "Desde a Pectra (maio de 2025), a EIP-7251 permite que um único validador tenha saldo efetivo de até 2048 ETH, em vez de 32. Isso reduz o número de validadores necessários para grandes depósitos e permite que recompensas se acumulem automaticamente.",
    ],
    analogia:
      "Validadores são como fiscais de prova que deixaram um depósito para trabalhar: de tempos em tempos, um deles organiza a pilha de provas (propõe o bloco) e todos assinam embaixo confirmando que está tudo certo (atestam).",
    tecnico: {
      texto: [
        "O peso de um validador é seu saldo efetivo, um valor arredondado do saldo real e ajustado com histerese para evitar recálculos frequentes. Com credenciais de saque do tipo 0x01, o teto é 32 ETH e o excedente é sacado automaticamente; com credenciais 0x02 (Pectra), o teto vai a 2048 ETH e as recompensas se capitalizam.",
        "Entradas e saídas passam por filas com limite de rotatividade (churn) por época, o que impede que grande parte do stake entre ou saia de uma só vez e afete a segurança.",
      ],
    },
    pontosChave: [
      "Mínimo de 32 ETH para ativar um validador.",
      "Propõem blocos, atestam e participam de comitês.",
      "Desde a Pectra, saldo efetivo máximo de 2048 ETH (EIP-7251).",
      "Entradas e saídas passam por filas limitadas.",
    ],
    eips: [7251],
    relacionados: ["atestacoes", "slashing", "staking", "clientes"],
    tags: ["validadores", "stake", "pos"],
  },
  {
    id: "slots-e-epocas",
    titulo: "Slots e épocas",
    categoria: "consenso",
    nivel: "iniciante",
    resumo: "O relógio do Ethereum: um slot dura 12 segundos e uma época reúne 32 slots, cerca de 6,4 minutos.",
    explicacao: [
      "No Proof of Stake, o tempo é dividido em intervalos fixos. Um slot dura 12 segundos e é a oportunidade para que um bloco seja proposto. Em cada slot, um validador é sorteado para ser o proponente.",
      "Uma época é um conjunto de 32 slots, ou seja, 6 minutos e 24 segundos. É na escala das épocas que o protocolo organiza os votos dos validadores, calcula recompensas e avança a finalidade.",
      "Durante uma época, todos os validadores ativos são distribuídos entre os slots e divididos em comitês. Assim, cada validador vota exatamente uma vez por época, e o trabalho fica espalhado ao longo do tempo.",
    ],
    analogia:
      "É como uma aula dividida em turnos: cada turno de 12 segundos tem um aluno sorteado para falar (o proponente), e a cada 32 turnos o professor faz a chamada completa da turma (a época).",
    tecnico: {
      texto: [
        "O sorteio de proponentes e comitês usa o RANDAO, um valor aleatório que cada proponente ajuda a atualizar ao revelar uma assinatura BLS no seu bloco. Na camada de execução, esse valor fica acessível pelo opcode PREVRANDAO.",
        "Os checkpoints de finalidade são os primeiros slots de cada época. Um slot sem bloco (proponente offline) não interrompe o relógio: o slot seguinte começa normalmente.",
      ],
      codigo: {
        lang: "text",
        src: `1 slot   = 12 s
1 época  = 32 slots = 384 s ≈ 6,4 min
1 dia    ≈ 7.200 slots ≈ 225 épocas`,
        legenda: "Escalas de tempo do consenso",
      },
    },
    pontosChave: [
      "Slot: 12 segundos, uma chance de bloco.",
      "Época: 32 slots, cerca de 6,4 minutos.",
      "Cada validador atesta uma vez por época.",
      "O sorteio de proponentes usa o RANDAO.",
    ],
    eips: [4399],
    relacionados: ["bloco", "atestacoes", "finalidade", "validadores"],
    tags: ["slots", "épocas", "tempo"],
  },
  {
    id: "atestacoes",
    titulo: "Atestações",
    categoria: "consenso",
    nivel: "intermediario",
    resumo: "Votos assinados que cada validador emite uma vez por época, apontando a cadeia que considera correta.",
    explicacao: [
      "Uma atestação é o voto de um validador. Uma vez por época, no slot que lhe foi atribuído, ele assina uma mensagem dizendo qual bloco vê como a ponta atual da cadeia.",
      "Na mesma mensagem, o validador também vota em dois checkpoints (marcos no início das épocas): um mais antigo, que já considera justificado, e um mais recente, que quer ver justificado. Esses votos alimentam o processo de finalidade.",
      "Atestações corretas e rápidas geram recompensas, que são a maior parte do que um validador ganha. Atestações atrasadas, erradas ou ausentes reduzem ou anulam essa recompensa.",
    ],
    analogia:
      "É como uma votação em assembleia em que cada membro, na sua vez, levanta uma ficha assinada dizendo “concordo com a ata até este ponto”. As fichas são recolhidas e contadas em lotes, em vez de uma a uma.",
    tecnico: {
      texto: [
        "Os dados de uma atestação incluem slot, beacon_block_root (voto de cabeça, para o LMD GHOST), source e target (checkpoints do Casper FFG). Validadores do mesmo comitê que votam igual têm suas assinaturas BLS agregadas em uma só.",
        "A EIP-7549 (Pectra) moveu o índice do comitê para fora dos dados assinados, permitindo agregar votos idênticos de comitês diferentes e reduzindo o espaço que as atestações ocupam nos blocos.",
      ],
    },
    pontosChave: [
      "Cada validador atesta uma vez por época.",
      "O voto inclui a cabeça da cadeia e dois checkpoints.",
      "Assinaturas BLS são agregadas para economizar espaço.",
      "São a principal fonte de recompensa dos validadores.",
    ],
    eips: [7549],
    relacionados: ["lmd-ghost", "finalidade", "slots-e-epocas", "validadores"],
    tags: ["atestações", "votos", "bls"],
  },
  {
    id: "finalidade",
    titulo: "Finalidade",
    categoria: "consenso",
    nivel: "intermediario",
    resumo: "O ponto em que um bloco não pode mais ser revertido sem que um terço de todo o ETH em stake seja destruído.",
    explicacao: [
      "Em uma blockchain, blocos recentes ainda podem ser substituídos se a rede mudar de ideia sobre qual é a cadeia correta. Finalidade é a garantia de que, a partir de certo ponto, isso não acontece mais.",
      "No Ethereum, a finalidade é alcançada em etapas. Quando validadores que somam pelo menos dois terços do stake votam em um checkpoint, ele fica “justificado”. Quando o checkpoint seguinte também é justificado, o anterior se torna “finalizado”.",
      "Na prática, um bloco costuma ser finalizado em cerca de duas épocas, ou seja, uns 13 minutos. Reverter um bloco finalizado exigiria que pelo menos um terço de todo o ETH em stake fosse punido e destruído — um custo gigantesco.",
      "Se mais de um terço dos validadores ficar offline, a finalidade para. Nesse caso, um mecanismo chamado vazamento por inatividade reduz gradualmente o saldo dos ausentes até que os ativos voltem a ser dois terços.",
    ],
    analogia:
      "É como um contrato que primeiro é assinado pelas partes (justificado) e depois registrado em cartório (finalizado). Desfazer o registro não é impossível, mas exigiria um custo tão alto que, na prática, ninguém tenta.",
    tecnico: {
      texto: [
        "A finalidade vem do Casper FFG. Um link de supermaioria (≥ 2/3 do saldo efetivo) entre um checkpoint de origem justificado e um checkpoint alvo justifica o alvo; se o alvo é o checkpoint imediatamente seguinte, a origem é finalizada.",
        "A segurança econômica decorre das regras de slashing: dois checkpoints conflitantes só podem ser finalizados se pelo menos 1/3 do stake violar as regras de voto. Há pesquisas para reduzir o tempo até a finalidade a um único slot.",
      ],
    },
    pontosChave: [
      "Justificado: votos de 2/3 do stake no checkpoint.",
      "Finalizado: o checkpoint seguinte também é justificado.",
      "Leva cerca de duas épocas (~13 minutos).",
      "Reverter exigiria destruir ao menos 1/3 do stake.",
    ],
    relacionados: ["atestacoes", "slashing", "lmd-ghost", "proof-of-stake"],
    tags: ["finalidade", "casper", "segurança"],
  },
  {
    id: "lmd-ghost",
    titulo: "LMD GHOST (escolha de bifurcação)",
    categoria: "consenso",
    nivel: "avancado",
    resumo: "A regra que cada nó usa para decidir qual é a ponta da cadeia, seguindo os ramos com mais votos recentes de validadores.",
    explicacao: [
      "Às vezes, por atrasos de rede, surgem dois blocos concorrentes para a mesma posição, criando uma bifurcação temporária. Cada nó precisa de uma regra para escolher qual ramo seguir. No Ethereum, essa regra é o LMD GHOST.",
      "O nome resume a ideia. “Latest Message Driven” (guiado pela mensagem mais recente): só conta o último voto de cada validador. “Greedy Heaviest Observed SubTree” (subárvore observada mais pesada, de forma gulosa): partindo do último bloco finalizado, em cada bifurcação o nó escolhe o ramo que tem mais peso de votos.",
      "Como todos os nós aplicam a mesma regra sobre os mesmos votos, eles tendem a convergir rapidamente para a mesma cadeia, mesmo antes de os blocos serem finalizados.",
    ],
    analogia:
      "Imagine um grupo andando por uma trilha que se divide várias vezes. Em cada bifurcação, eles olham para quantas pessoas, contando só a posição mais recente de cada uma, seguiram por cada caminho, e escolhem o lado mais movimentado.",
    tecnico: {
      texto: [
        "O algoritmo começa no checkpoint justificado mais recente e, em cada filho, soma o saldo efetivo dos validadores cujo último voto aponta para aquele bloco ou para algum descendente dele. Escolhe-se o filho mais pesado, repetindo até chegar a uma folha.",
        "Para resistir a ataques de reorganização, o protocolo dá um peso extra temporário (proposer boost) ao bloco do slot atual que chega a tempo. Votos de validadores que cometeram equivocação são desconsiderados.",
      ],
      codigo: {
        lang: "text",
        src: `cabeça = checkpoint_justificado
enquanto cabeça tem filhos:
    cabeça = filho com maior soma de
             peso dos últimos votos
             na sua subárvore
retorna cabeça`,
        legenda: "Ideia do LMD GHOST em pseudocódigo",
      },
    },
    pontosChave: [
      "Decide qual ramo seguir quando há bifurcações.",
      "Conta apenas o voto mais recente de cada validador.",
      "Escolhe, a cada bifurcação, o ramo com mais peso.",
      "Trabalha em conjunto com o Casper FFG (finalidade).",
    ],
    relacionados: ["atestacoes", "finalidade", "proof-of-stake", "slots-e-epocas"],
    tags: ["fork choice", "consenso", "ghost"],
  },
  {
    id: "slashing",
    titulo: "Slashing",
    categoria: "consenso",
    nivel: "intermediario",
    resumo: "A punição severa para validadores que assinam mensagens contraditórias: perda de ETH e expulsão forçada da rede.",
    explicacao: [
      "Slashing é a punição aplicada a validadores que comprovadamente tentaram enganar a rede. Não se trata de ficar offline — isso gera apenas pequenas perdas —, mas de assinar mensagens contraditórias.",
      "Existem três infrações: propor dois blocos diferentes para o mesmo slot, assinar duas atestações diferentes para a mesma época alvo e fazer um voto que “envolve” outro voto anterior (surround vote). Qualquer validador pode denunciar a infração com as duas assinaturas como prova.",
      "O validador punido perde parte do saldo, é removido do conjunto de validadores e só pode sacar o restante depois de cerca de 36 dias. Se muitos validadores forem punidos no mesmo período, a penalidade cresce, podendo chegar a todo o saldo.",
      "A causa mais comum de slashing acidental é rodar a mesma chave de validador em duas máquinas ao mesmo tempo, por exemplo ao configurar um backup.",
    ],
    analogia:
      "É como um árbitro que assina duas súmulas diferentes para o mesmo jogo: as duas assinaturas são a prova da fraude, ele perde a caução e é banido do campeonato.",
    tecnico: {
      texto: [
        "A punição tem três partes: uma penalidade inicial (desde a Pectra, 1/4096 do saldo efetivo), uma penalidade de correlação aplicada na metade do período de saída, proporcional ao total punido nos ~36 dias ao redor (chegando ao saldo inteiro se cerca de 1/3 do stake for punido), e a perda das recompensas durante o período de saída. Quem denuncia recebe uma pequena recompensa.",
        "Clientes validadores mantêm um banco de dados de proteção contra slashing, que registra tudo o que já foi assinado e recusa assinar mensagens conflitantes. Esse histórico pode ser exportado no formato padronizado da EIP-3076 ao migrar de cliente.",
      ],
    },
    pontosChave: [
      "Pune assinaturas contraditórias, não simples inatividade.",
      "Três infrações: proposta dupla, voto duplo e voto envolvente.",
      "Gera perda de saldo e saída forçada (~36 dias).",
      "A penalidade cresce se muitos forem punidos juntos.",
    ],
    eips: [3076, 7251],
    relacionados: ["validadores", "finalidade", "atestacoes", "staking"],
    tags: ["slashing", "punição", "segurança"],
  },
  {
    id: "the-merge",
    titulo: "The Merge",
    categoria: "consenso",
    nivel: "iniciante",
    resumo: "A transição de setembro de 2022 em que o Ethereum trocou o Proof of Work pelo Proof of Stake sem interromper a rede.",
    explicacao: [
      "The Merge (a Fusão) foi o momento, em 15 de setembro de 2022, em que o Ethereum deixou de usar mineração (Proof of Work) e passou a usar validadores (Proof of Stake).",
      "O nome vem da união de duas cadeias: a rede original, com todas as contas e contratos, e a Beacon Chain, uma cadeia de Proof of Stake que já rodava em paralelo desde dezembro de 2020. A rede original passou a ser a camada de execução, e a Beacon Chain, a camada de consenso.",
      "Para usuários, nada mudou de forma visível: saldos, endereços e contratos continuaram iguais. Por baixo, porém, o consumo de energia caiu cerca de 99,9% e a emissão de novos ETH foi reduzida em aproximadamente 90%.",
      "Saques do ETH em stake não vieram junto: eles só foram habilitados depois, na atualização Shapella, em abril de 2023.",
    ],
    analogia:
      "É como trocar o motor de um avião em pleno voo: os passageiros continuam sentados, com suas bagagens, enquanto o motor movido a combustível é substituído por outro muito mais eficiente.",
    tecnico: {
      texto: [
        "A transição foi acionada quando a dificuldade total acumulada atingiu um valor pré-definido (Terminal Total Difficulty), no bloco de execução 15.537.393. A partir dali, os blocos passaram a ser produzidos por validadores, conforme a EIP-3675.",
        "Campos ligados à mineração foram zerados ou reaproveitados: o opcode DIFFICULTY virou PREVRANDAO (EIP-4399), que expõe a aleatoriedade da camada de consenso. Clientes de execução e de consenso passaram a se comunicar pela Engine API.",
      ],
    },
    pontosChave: [
      "Aconteceu em 15 de setembro de 2022.",
      "Uniu a rede original à Beacon Chain.",
      "Reduziu o consumo de energia em cerca de 99,9%.",
      "Saques de stake só chegaram com a Shapella (2023).",
    ],
    eips: [3675, 4399],
    relacionados: ["proof-of-stake", "beacon-chain", "clientes", "staking"],
    tags: ["merge", "história", "pos"],
  },
  {
    id: "clientes",
    titulo: "Clientes",
    categoria: "consenso",
    nivel: "intermediario",
    resumo: "Os programas que rodam um nó do Ethereum: um cliente de execução e um de consenso, trabalhando em par.",
    explicacao: [
      "Um cliente é o software que faz um computador participar da rede Ethereum. Desde The Merge, um nó completo precisa de dois programas trabalhando juntos.",
      "O cliente de execução recebe e repassa transações, executa a EVM e mantém o estado (saldos, contratos). O cliente de consenso acompanha a Beacon Chain, processa atestações e aplica a regra de escolha de bifurcação para saber qual é a cadeia correta.",
      "Quem quer validar roda, além desses dois, um cliente validador, que guarda as chaves do validador e assina blocos e atestações.",
      "Existem várias implementações independentes de cada tipo, escritas por equipes diferentes e em linguagens diferentes. Essa diversidade é uma defesa importante: se um cliente tiver um bug, os outros mantêm a rede funcionando.",
    ],
    analogia:
      "É como um carro com motor e piloto: o cliente de execução é o motor, que faz as coisas acontecerem; o cliente de consenso é o piloto, que decide o caminho. Ter várias montadoras diferentes evita que um defeito de fábrica pare todos os carros.",
    tecnico: {
      texto: [
        "Os clientes de execução e de consenso conversam pela Engine API, uma interface JSON-RPC autenticada com JWT. O cliente de consenso envia o bloco de execução para ser validado e informa qual é a cabeça da cadeia (forkchoiceUpdated); quando o validador vai propor, ele pede ao cliente de execução para montar um bloco.",
        "A diversidade importa especialmente para a finalidade: se um único cliente com bug for usado por mais de 2/3 dos validadores, ele poderia finalizar uma cadeia inválida. Por isso, recomenda-se que nenhum cliente ultrapasse 1/3 da rede.",
      ],
    },
    pontosChave: [
      "Um nó roda um cliente de execução e um de consenso.",
      "Validadores usam também um cliente validador.",
      "Os dois clientes se comunicam pela Engine API.",
      "Diversidade de clientes protege a rede contra bugs.",
    ],
    relacionados: ["evm", "the-merge", "validadores", "beacon-chain"],
    tags: ["clientes", "nós", "software"],
  },
  {
    id: "mev-e-pbs",
    titulo: "MEV e PBS",
    categoria: "consenso",
    nivel: "avancado",
    resumo: "O valor extraído ao ordenar transações (MEV) e a separação entre quem monta blocos e quem os propõe (PBS).",
    explicacao: [
      "Quem monta um bloco decide quais transações entram e em que ordem. Essa decisão vale dinheiro: reordenar operações de troca, liquidar empréstimos primeiro ou aproveitar diferenças de preço gera lucro. Esse valor é chamado de MEV (Maximal Extractable Value).",
      "Extrair MEV exige infraestrutura sofisticada. Se só grandes validadores conseguissem fazer isso, eles ganhariam mais e a rede tenderia à centralização.",
      "A resposta é a PBS (Proposer-Builder Separation): construtores especializados montam blocos e disputam, oferecendo pagamentos, o direito de tê-los propostos; o validador apenas escolhe a melhor oferta. Assim, até um validador doméstico recebe parte do MEV sem precisar de estrutura própria.",
      "Hoje, a maioria dos blocos é produzida assim, mas por meio de um sistema fora do protocolo, que depende de intermediários de confiança (relays). Há uma proposta, a ePBS (EIP-7732), para colocar essa separação dentro do próprio protocolo em uma atualização futura.",
    ],
    analogia:
      "É como um organizador de feira que leiloa a ordem das barracas: comerciantes especializados (construtores) oferecem valores pelas melhores posições, e o organizador (validador) só aceita o maior lance, sem precisar entender de vendas.",
    tecnico: {
      texto: [
        "No modelo atual, o cliente de consenso do proponente recebe de relays apenas o cabeçalho do bloco e o valor do lance, assina esse cabeçalho às cegas e só então recebe o corpo completo. O relay atua como intermediário confiável entre construtor e proponente.",
        "A ePBS prevê que o proponente comprometa-se com o lance de um construtor dentro do protocolo, e que o construtor revele o conteúdo depois, com um comitê verificando a pontualidade. Isso elimina a necessidade de confiar em intermediários.",
      ],
    },
    pontosChave: [
      "MEV é o lucro obtido ao ordenar transações.",
      "PBS separa a montagem do bloco da sua proposta.",
      "Ajuda validadores pequenos a receber parte do MEV.",
      "A ePBS (EIP-7732) levaria a separação para o protocolo.",
    ],
    eips: [7732],
    relacionados: ["front-running", "priority-fee", "validadores", "sequenciadores"],
    tags: ["mev", "pbs", "construtores"],
  },
  {
    id: "staking",
    titulo: "Staking",
    categoria: "consenso",
    nivel: "iniciante",
    resumo: "Depositar ETH para ajudar a proteger a rede e receber recompensas, de forma solo ou por meio de serviços.",
    explicacao: [
      "Fazer staking é colocar ETH como garantia para participar da validação da rede. Em troca, quem faz staking recebe recompensas em ETH, geralmente de alguns pontos percentuais ao ano, que variam conforme o total depositado na rede e a atividade.",
      "A forma mais independente é o staking solo: depositar 32 ETH ou mais e rodar o próprio validador em casa. Ela dá controle total, mas exige conhecimento técnico e um computador sempre ligado.",
      "Para quem tem menos ETH ou prefere não operar a infraestrutura, existem alternativas: serviços que operam o validador por você, pools que juntam o ETH de várias pessoas e o staking líquido, em que você recebe um token que representa o ETH depositado. Cada opção troca parte do controle por conveniência e acrescenta riscos de terceiros.",
      "Desde a atualização Shapella (abril de 2023), é possível sacar recompensas e o próprio depósito. Com a Pectra (2025), saídas também podem ser solicitadas diretamente a partir da camada de execução.",
    ],
    analogia:
      "É parecido com ser sócio-fiador de um condomínio: você deixa um valor depositado que garante o bom funcionamento e recebe uma participação por isso — mas, se descumprir as regras, parte do depósito é retida.",
    tecnico: {
      texto: [
        "Os depósitos são feitos no contrato de depósito na camada de execução; desde a EIP-6110 (Pectra), eles são processados diretamente pelo protocolo, chegando mais rápido à camada de consenso. A EIP-7002 permite acionar a saída de um validador usando as credenciais de saque da camada de execução.",
        "As recompensas vêm de atestações, propostas de blocos e comitês de sincronização (camada de consenso), mais gorjetas e pagamentos de MEV (camada de execução). Saques parciais do excedente são automáticos e varridos periodicamente para o endereço de saque.",
      ],
    },
    pontosChave: [
      "Staking é depositar ETH para validar e ganhar recompensas.",
      "Staking solo exige 32 ETH e um nó próprio.",
      "Serviços e staking líquido trocam controle por conveniência.",
      "Saques são possíveis desde a Shapella (abril de 2023).",
    ],
    eips: [4895, 6110, 7002, 7251],
    relacionados: ["validadores", "slashing", "proof-of-stake", "autocustodia"],
    tags: ["staking", "recompensas", "eth"],
  },
];
