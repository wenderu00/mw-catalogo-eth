import type { Conceito } from "./types";

export const escalabilidade: Conceito[] = [
  {
    id: "layer-2",
    titulo: "Layer 2 (camada 2)",
    categoria: "escalabilidade",
    nivel: "iniciante",
    resumo: "Rede construída sobre o Ethereum que executa transações fora dele e herda sua segurança ao publicar dados e provas na L1.",
    explicacao: [
      "A camada 1 (L1) do Ethereum prioriza descentralização e segurança, o que limita quantas transações cabem em cada bloco. Uma layer 2 (L2) executa as transações em outro ambiente, mais rápido e barato, e usa o Ethereum como base de liquidação.",
      "O que diferencia uma L2 de verdade de uma rede qualquer é a herança de segurança: os dados das transações são publicados no Ethereum e existe um mecanismo (prova de fraude ou prova de validade) que impede o operador de roubar ou inventar saldos.",
      "Hoje a principal família de L2 são os rollups, otimistas ou ZK. A estratégia do Ethereum é “centrada em rollups”: a L1 oferece segurança e espaço de dados, e as L2s oferecem escala para os usuários.",
    ],
    analogia:
      "É como um caixa expresso que atende rapidamente várias compras e, de tempos em tempos, entrega ao gerente (a L1) um relatório completo, que pode ser conferido e contestado.",
    tecnico: {
      texto: [
        "Uma L2 mantém contratos na L1: uma ponte que custodia ativos depositados e um contrato que recebe raízes de estado e dados das transações (em calldata ou, desde a EIP-4844, em blobs).",
        "Graus de maturidade importam: muitas L2s ainda têm operadores centralizados, upgrades sem atraso ou sistemas de prova com “rodinhas de treino”. Avaliar quem pode atualizar os contratos e se há saída forçada é essencial.",
      ],
    },
    pontosChave: [
      "Executa fora da L1, liquida na L1.",
      "Herda segurança publicando dados e provas no Ethereum.",
      "Rollups são o principal tipo de L2.",
      "Maturidade e controle de upgrades variam entre L2s.",
    ],
    relacionados: ["optimistic-rollups", "zk-rollups", "disponibilidade-de-dados", "sequenciadores"],
    tags: ["l2", "rollups", "escalabilidade"],
  },
  {
    id: "optimistic-rollups",
    titulo: "Rollups otimistas",
    categoria: "escalabilidade",
    nivel: "intermediario",
    resumo: "Rollups que presumem que os lotes publicados são válidos e permitem contestá-los com provas de fraude por cerca de 7 dias.",
    explicacao: [
      "Um rollup otimista publica no Ethereum lotes de transações e o estado resultante, sem provar de imediato que está tudo certo — ele é “otimista”.",
      "Durante uma janela de contestação, normalmente de cerca de 7 dias, qualquer observador pode apresentar uma prova de fraude. Se ela for aceita, o estado incorreto é descartado e quem o publicou é penalizado.",
      "A consequência prática: saques da L2 para a L1 pela ponte nativa demoram cerca de uma semana. Basta um único verificador honesto para manter o sistema seguro.",
    ],
    analogia:
      "É como uma prestação de contas aceita na confiança, mas que fica exposta por uma semana no mural do condomínio: se alguém achar erro, aponta e a conta é refeita.",
    tecnico: {
      texto: [
        "Provas de fraude modernas são interativas: as partes fazem uma bissecção sobre a execução até isolar uma única instrução, que é reexecutada on-chain para decidir quem está certo.",
        "A suposição de segurança é “1 de N”: pelo menos um participante honesto e atento deve verificar os lotes e conseguir publicar a contestação dentro do prazo, mesmo sob censura temporária.",
      ],
    },
    pontosChave: [
      "Estado presumido válido até prova em contrário.",
      "Janela de contestação de ~7 dias.",
      "Saque nativo para a L1 leva cerca de uma semana.",
      "Seguro com apenas um verificador honesto.",
    ],
    relacionados: ["layer-2", "zk-rollups", "disponibilidade-de-dados", "finalidade"],
    tags: ["rollups", "fraude", "l2"],
  },
  {
    id: "zk-rollups",
    titulo: "ZK rollups",
    categoria: "escalabilidade",
    nivel: "avancado",
    resumo: "Rollups que publicam provas de validade criptográficas, verificadas na L1, garantindo que cada novo estado está correto.",
    explicacao: [
      "Um ZK rollup gera, para cada lote, uma prova de validade: um certificado matemático de que todas as transações foram executadas corretamente. Um contrato no Ethereum verifica essa prova antes de aceitar o novo estado.",
      "Como a correção é provada e não presumida, não há janela de contestação. Assim que a prova é verificada na L1, os saques podem ser liberados — geralmente em horas, conforme a frequência das provas.",
      "O desafio é a geração de provas, que exige muito processamento. Avanços como zkEVMs, compatíveis com a EVM, tornaram possível rodar contratos Ethereum quase sem alterações nesses rollups.",
    ],
    analogia:
      "É como entregar a prova de matemática junto com uma demonstração que o professor confere em segundos: não é preciso esperar ninguém reclamar para saber que está certa.",
    tecnico: {
      texto: [
        "Sistemas comuns são SNARKs (provas pequenas, verificação barata) e STARKs (sem trusted setup, provas maiores, resistência pós-quântica presumida). “ZK” aqui se refere sobretudo à sucintez; nem todo ZK rollup oculta dados.",
        "O rollup ainda precisa publicar os dados (ou diffs de estado) para que usuários consigam reconstruir saldos e sair sem depender do operador.",
      ],
    },
    pontosChave: [
      "Provas de validade verificadas por contrato na L1.",
      "Sem janela de contestação.",
      "Saques mais rápidos que em rollups otimistas.",
      "Gerar provas é caro; verificar é barato.",
    ],
    relacionados: ["layer-2", "optimistic-rollups", "disponibilidade-de-dados", "evm"],
    tags: ["zk", "provas", "rollups"],
  },
  {
    id: "disponibilidade-de-dados",
    titulo: "Disponibilidade de dados",
    categoria: "escalabilidade",
    nivel: "intermediario",
    resumo: "Garantia de que os dados de um bloco ou lote foram publicados e podem ser baixados por qualquer um que precise verificá-los.",
    explicacao: [
      "Não basta provar que um estado é válido: os usuários precisam ter acesso aos dados que levaram a ele. Sem os dados, ninguém consegue montar uma prova de fraude nem reconstruir os próprios saldos para sair de um rollup.",
      "Por isso, rollups publicam os dados das transações no Ethereum. Esse custo de dados costumava ser a maior parte da taxa paga pelo usuário de L2.",
      "Com a EIP-4844, em março de 2024, o Ethereum passou a oferecer espaço de dados dedicado e mais barato (blobs). O passo seguinte é a amostragem de disponibilidade de dados, que permite aumentar o espaço sem exigir que cada nó baixe tudo.",
    ],
    analogia:
      "É como um cartório que registra a escritura completa, não só o resumo: se surgir disputa, qualquer interessado consegue consultar o documento original.",
    tecnico: {
      texto: [
        "Soluções que publicam dados fora do Ethereum (validiums, comitês de disponibilidade) são mais baratas, mas não herdam integralmente a segurança da L1 para esse quesito.",
        "Data Availability Sampling (DAS) usa codificação de apagamento: os dados são expandidos de modo que, se uma amostra aleatória pequena estiver disponível, há altíssima probabilidade de que todos possam ser reconstruídos. A primeira versão disso, PeerDAS (EIP-7594), chegou com o upgrade Fusaka, em dezembro de 2025.",
      ],
    },
    pontosChave: [
      "Sem dados publicados, não há como verificar nem sair.",
      "Rollups publicam dados na L1 para herdar segurança.",
      "Blobs (EIP-4844) baratearam esse espaço.",
      "Amostragem (DAS) permite escalar sem sobrecarregar nós.",
    ],
    eips: [4844, 7594],
    relacionados: ["blobs", "danksharding", "layer-2", "optimistic-rollups"],
    tags: ["dados", "blobs", "escalabilidade"],
  },
  {
    id: "danksharding",
    titulo: "Danksharding",
    categoria: "escalabilidade",
    nivel: "avancado",
    resumo: "Roadmap de escala de dados do Ethereum: blobs temporários hoje (proto-danksharding) e, no futuro, muitos mais via amostragem.",
    explicacao: [
      "Danksharding é o plano do Ethereum para oferecer muito espaço de dados barato aos rollups. Em vez de dividir a execução em várias cadeias, o Ethereum fragmenta apenas os dados.",
      "O primeiro passo foi o proto-danksharding (EIP-4844), ativado em março de 2024 no upgrade Dencun. Ele criou os blobs: pacotes de cerca de 128 KB anexados aos blocos, com mercado de taxas próprio e descartados após ~18 dias.",
      "O danksharding completo prevê muitos blobs por bloco, com cada nó verificando apenas amostras dos dados. Etapas intermediárias, como o PeerDAS (upgrade Fusaka, dez/2025) e aumentos graduais da meta de blobs, levam a rede nessa direção.",
    ],
    analogia:
      "É como trocar um único guichê de protocolo por um grande depósito temporário: os documentos ficam ali tempo suficiente para quem precisar conferir, e depois são liberados para dar espaço a novos.",
    tecnico: {
      texto: [
        "Blobs são comprometidos via compromissos KZG; transações tipo 3 carregam versioned hashes que contratos podem ler com o opcode BLOBHASH, enquanto o conteúdo em si nunca fica acessível à EVM.",
        "O Pectra (mai/2025, EIP-7691) elevou a meta e o máximo de blobs por bloco. A visão final usa erasure coding 2D e amostragem para que validadores verifiquem disponibilidade com pouca banda.",
      ],
    },
    pontosChave: [
      "Fragmenta dados, não execução.",
      "Proto-danksharding (EIP-4844) trouxe os blobs em 2024.",
      "Blobs expiram após ~18 dias.",
      "Fase final depende de amostragem de dados.",
    ],
    eips: [4844, 7691, 7594],
    relacionados: ["blobs", "disponibilidade-de-dados", "layer-2"],
    tags: ["sharding", "blobs", "roadmap"],
  },
  {
    id: "sequenciadores",
    titulo: "Sequenciadores",
    categoria: "escalabilidade",
    nivel: "intermediario",
    resumo: "Operador da L2 que ordena as transações, emite confirmações rápidas e publica os lotes no Ethereum.",
    explicacao: [
      "Em um rollup, alguém precisa decidir a ordem das transações e montar os blocos da L2. Esse papel é do sequenciador. Ele dá ao usuário uma confirmação quase instantânea, antes mesmo de os dados chegarem à L1.",
      "Hoje a maioria das L2s usa um único sequenciador centralizado. Ele não consegue roubar fundos — as regras do rollup e as provas impedem —, mas pode atrasar ou censurar transações e capturar MEV.",
      "Como proteção, rollups bem desenhados oferecem inclusão forçada: o usuário envia a transação diretamente para um contrato na L1, que obriga sua inclusão após um prazo. Sequenciadores compartilhados ou descentralizados e rollups “baseados” (sequenciados pela própria L1) são caminhos em pesquisa.",
    ],
    analogia:
      "É como o atendente que distribui as senhas numa fila: não pode mexer no seu dinheiro, mas, se for desonesto, pode deixar você esperando — e por isso existe um guichê alternativo direto com o gerente.",
    tecnico: {
      texto: [
        "A confirmação do sequenciador é uma promessa (soft confirmation). A finalidade real só vem quando o lote é publicado na L1 e o bloco da L1 é finalizado — e, para saques, após prova ou janela de contestação.",
        "Mecanismos de inclusão forçada usam uma fila na L1 com prazo; se o sequenciador ignorá-la, a transação passa a ser incluída obrigatoriamente no próximo lote válido.",
      ],
    },
    pontosChave: [
      "Ordena transações e publica lotes na L1.",
      "Confirmações rápidas, mas provisórias.",
      "Centralizado na maioria das L2s hoje.",
      "Inclusão forçada protege contra censura.",
    ],
    relacionados: ["layer-2", "mev-e-pbs", "front-running", "finalidade"],
    tags: ["sequenciador", "l2", "censura"],
  },
];
