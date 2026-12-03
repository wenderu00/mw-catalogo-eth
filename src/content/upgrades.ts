export interface Upgrade {
  /** kebab-case, único */
  id: string;
  nome: string;
  /** data legível, ex. "jul 2015" */
  data: string;
  ano: number;
  /** 1 frase */
  resumo: string;
  /** 2–3 itens */
  detalhes: string[];
  /** EIPs principais do upgrade (não necessariamente todas) */
  eips: number[];
}

export const upgrades: Upgrade[] = [
  {
    id: "frontier",
    nome: "Frontier",
    data: "jul 2015",
    ano: 2015,
    resumo: "Lançamento da rede principal do Ethereum, ainda em fase experimental e com prova de trabalho.",
    detalhes: [
      "Bloco gênese minerado em 30 de julho de 2015.",
      "Primeira versão da EVM em produção: já era possível implantar e chamar contratos inteligentes.",
      "Ferramentas voltadas a desenvolvedores, sem interface amigável para usuários comuns.",
    ],
    eips: [],
  },
  {
    id: "homestead",
    nome: "Homestead",
    data: "mar 2016",
    ano: 2016,
    resumo: "Primeiro hard fork planejado, que marcou o fim da fase experimental da rede.",
    detalhes: [
      "Ajustou custos de gas e regras de criação de contratos.",
      "Restringiu o valor de s nas assinaturas para evitar maleabilidade de transações (EIP-2).",
      "Introduziu o opcode DELEGATECALL (EIP-7).",
    ],
    eips: [2, 7, 8],
  },
  {
    id: "dao-fork",
    nome: "DAO fork",
    data: "jul 2016",
    ano: 2016,
    resumo: "Hard fork que devolveu os fundos drenados do contrato The DAO por meio de uma alteração irregular de estado.",
    detalhes: [
      "Ativado no bloco 1.920.000, em 20 de julho de 2016.",
      "Moveu o saldo do contrato atacado para um contrato de reembolso controlado por código.",
      "Decisão polêmica que levou parte da comunidade a manter a cadeia original sem a alteração.",
    ],
    eips: [779],
  },
  {
    id: "byzantium",
    nome: "Byzantium",
    data: "out 2017",
    ano: 2017,
    resumo: "Primeira parte do pacote Metropolis, com novos opcodes e pré-compilados criptográficos.",
    detalhes: [
      "Adicionou REVERT, RETURNDATACOPY e STATICCALL à EVM.",
      "Pré-compilados para curvas elípticas e exponenciação modular, base para provas de conhecimento zero.",
      "Reduziu a recompensa de bloco de 5 para 3 ETH e adiou a bomba de dificuldade.",
    ],
    eips: [140, 196, 197, 198, 211, 214, 649, 658],
  },
  {
    id: "constantinople-petersburg",
    nome: "Constantinople / Petersburg",
    data: "fev 2019",
    ano: 2019,
    resumo: "Segunda parte do Metropolis, ativada junto com Petersburg, que removeu uma mudança com risco de reentrância.",
    detalhes: [
      "Novos opcodes de deslocamento de bits (SHL, SHR, SAR) e CREATE2 para endereços previsíveis.",
      "Opcode EXTCODEHASH para obter o hash do código de um contrato.",
      "Recompensa de bloco reduzida de 3 para 2 ETH; a EIP-1283 foi retirada pelo Petersburg.",
    ],
    eips: [145, 1014, 1052, 1234],
  },
  {
    id: "istanbul",
    nome: "Istanbul",
    data: "dez 2019",
    ano: 2019,
    resumo: "Reajustou custos de gas e adicionou recursos que favorecem criptografia e escalabilidade.",
    detalhes: [
      "Opcode CHAINID para proteger assinaturas contra repetição em outras redes.",
      "Reduziu o custo de calldata, beneficiando soluções que publicam dados na camada 1.",
      "Repreçou opcodes de leitura de estado que estavam baratos demais.",
    ],
    eips: [152, 1108, 1344, 1884, 2028, 2200],
  },
  {
    id: "beacon-chain",
    nome: "Beacon Chain",
    data: "dez 2020",
    ano: 2020,
    resumo: "Gênese da cadeia de prova de participação, que rodou em paralelo à rede principal até o The Merge.",
    detalhes: [
      "Iniciada em 1º de dezembro de 2020 com validadores que depositaram 32 ETH cada.",
      "Introduziu slots de 12 segundos, épocas de 32 slots e atestações.",
      "Ainda não processava transações de usuários: apenas coordenava o consenso entre validadores.",
    ],
    eips: [],
  },
  {
    id: "berlin",
    nome: "Berlin",
    data: "abr 2021",
    ano: 2021,
    resumo: "Criou o envelope de tipos de transação e reajustou custos de acesso ao estado.",
    detalhes: [
      "EIP-2718 definiu transações tipadas, base para todos os novos formatos seguintes.",
      "Listas de acesso opcionais (EIP-2930) e custo maior para o primeiro acesso a contas e slots (EIP-2929).",
    ],
    eips: [2565, 2718, 2929, 2930],
  },
  {
    id: "london",
    nome: "London",
    data: "ago 2021",
    ano: 2021,
    resumo: "Trouxe a EIP-1559, que mudou o mercado de taxas com uma base fee queimada a cada bloco.",
    detalhes: [
      "Base fee ajustada automaticamente conforme a ocupação do bloco anterior, e queimada.",
      "Gorjeta (priority fee) separada, paga ao produtor do bloco.",
      "Blocos de tamanho variável, com alvo de metade do limite de gas.",
    ],
    eips: [1559, 3198, 3529, 3541, 3554],
  },
  {
    id: "the-merge",
    nome: "The Merge",
    data: "set 2022",
    ano: 2022,
    resumo: "A camada de execução passou a usar o consenso da Beacon Chain, encerrando a prova de trabalho.",
    detalhes: [
      "Reduziu o consumo de energia da rede em cerca de 99,9%.",
      "A emissão de novos ETH caiu cerca de 90%, pois deixou de existir recompensa de mineração.",
      "O opcode DIFFICULTY virou PREVRANDAO, que expõe a aleatoriedade da Beacon Chain.",
    ],
    eips: [3675, 4399],
  },
  {
    id: "shapella",
    nome: "Shapella",
    data: "abr 2023",
    ano: 2023,
    resumo: "Habilitou os saques de ETH em staking, fechando o ciclo de entrada e saída dos validadores.",
    detalhes: [
      "Saques parciais automáticos de recompensas acima de 32 ETH e saques totais para validadores que saem.",
      "Novo opcode PUSH0 e endereço de coinbase aquecido, reduzindo custos de gas.",
    ],
    eips: [3651, 3855, 3860, 4895, 6049],
  },
  {
    id: "dencun",
    nome: "Dencun",
    data: "mar 2024",
    ano: 2024,
    resumo: "Introduziu os blobs (EIP-4844), espaço de dados barato e temporário para as camadas 2.",
    detalhes: [
      "Blobs com mercado de taxas próprio, mantidos pela rede por cerca de 18 dias.",
      "Armazenamento transitório (TSTORE/TLOAD) e cópia de memória com MCOPY.",
      "SELFDESTRUCT passou a apagar a conta apenas na mesma transação de criação.",
    ],
    eips: [1153, 4788, 4844, 5656, 6780, 7516],
  },
  {
    id: "pectra",
    nome: "Pectra",
    data: "mai 2025",
    ano: 2025,
    resumo: "Melhorou contas de usuário e staking, e dobrou o alvo de blobs por bloco.",
    detalhes: [
      "EIP-7702: contas EOA podem delegar sua execução a um código de contrato.",
      "EIP-7251: saldo efetivo máximo do validador subiu de 32 para 2.048 ETH.",
      "EIP-7691: alvo de blobs passou de 3 para 6 por bloco (máximo de 6 para 9).",
    ],
    eips: [2537, 2935, 6110, 7002, 7251, 7691, 7702],
  },
  {
    id: "fusaka",
    nome: "Fusaka",
    data: "dez 2025",
    ano: 2025,
    resumo: "Trouxe o PeerDAS, que permite verificar a disponibilidade dos blobs por amostragem.",
    detalhes: [
      "Nós guardam e verificam só uma parte dos dados de cada blob, em vez de baixar tudo.",
      "Abre caminho para aumentar a capacidade de blobs em forks menores e sucessivos (BPO).",
      "Define um limite de gas por transação e ajusta custos de operações da EVM.",
    ],
    eips: [7594, 7825, 7883, 7892, 7918, 7951],
  },
];
