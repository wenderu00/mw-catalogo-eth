export interface PerguntaQuiz {
  id: string;
  pergunta: string;
  /** sempre 4 opções */
  opcoes: [string, string, string, string];
  /** índice (0–3) da opção correta */
  correta: number;
  explicacao: string;
}

export const quiz: PerguntaQuiz[] = [
  {
    id: "merge-consenso",
    pergunta: "O que mudou no Ethereum com o The Merge, em setembro de 2022?",
    opcoes: [
      "A rede passou a usar prova de participação",
      "Os saques de staking foram liberados",
      "Os blobs foram introduzidos",
      "A base fee passou a ser queimada",
    ],
    correta: 0,
    explicacao: "O The Merge ligou a camada de execução ao consenso da Beacon Chain, encerrando a prova de trabalho. Saques vieram no Shapella, blobs no Dencun e a queima no London.",
  },
  {
    id: "eip-1559",
    pergunta: "Pela EIP-1559, o que acontece com a base fee paga em cada transação?",
    opcoes: ["Vai para o proponente do bloco", "É queimada", "Vai para um fundo de desenvolvimento", "É devolvida ao remetente"],
    correta: 1,
    explicacao: "A base fee é destruída (queimada). Quem propõe o bloco recebe apenas a priority fee, a gorjeta.",
  },
  {
    id: "slot",
    pergunta: "Quanto dura um slot no Ethereum?",
    opcoes: ["1 segundo", "6 segundos", "12 segundos", "6,4 minutos"],
    correta: 2,
    explicacao: "Cada slot dura 12 segundos. Uma época tem 32 slots, ou cerca de 6,4 minutos.",
  },
  {
    id: "gwei",
    pergunta: "Quantos wei existem em 1 gwei?",
    opcoes: ["10³", "10⁶", "10⁹", "10¹⁸"],
    correta: 2,
    explicacao: "1 gwei = 10⁹ wei. Já 1 ETH = 10¹⁸ wei.",
  },
  {
    id: "eoa",
    pergunta: "Qual tipo de conta pode iniciar uma transação por conta própria?",
    opcoes: ["Contrato inteligente", "EOA, controlada por chave privada", "Contrato pré-compilado", "Nenhuma: só validadores iniciam transações"],
    correta: 1,
    explicacao: "Somente EOAs assinam e iniciam transações. Contratos agem apenas quando são chamados.",
  },
  {
    id: "blobs",
    pergunta: "Para que servem os blobs introduzidos pela EIP-4844?",
    opcoes: [
      "Guardar o código dos contratos",
      "Oferecer espaço de dados barato e temporário, usado principalmente por rollups",
      "Substituir o calldata em todas as transações",
      "Armazenar saldos de validadores",
    ],
    correta: 1,
    explicacao: "Blobs ficam disponíveis por cerca de 18 dias e têm mercado de taxas próprio, o que barateia a publicação de dados pelas camadas 2.",
  },
  {
    id: "nonce",
    pergunta: "Qual é a função do nonce de uma conta?",
    opcoes: [
      "Definir o preço do gas",
      "Contar as transações enviadas e impedir que uma seja repetida",
      "Identificar a rede em que a transação vale",
      "Guardar o saldo em wei",
    ],
    correta: 1,
    explicacao: "O nonce aumenta a cada transação enviada. Assim, a mesma transação assinada não pode ser executada duas vezes, e a ordem é preservada.",
  },
  {
    id: "shapella",
    pergunta: "Qual upgrade habilitou os saques de ETH em staking?",
    opcoes: ["London", "The Merge", "Shapella", "Dencun"],
    correta: 2,
    explicacao: "O Shapella, de abril de 2023, ativou os saques parciais e totais de validadores (EIP-4895).",
  },
  {
    id: "eip-7702",
    pergunta: "O que a EIP-7702, ativada no Pectra, permite?",
    opcoes: [
      "Que uma EOA delegue sua execução ao código de um contrato",
      "Que validadores tenham até 2.048 ETH de saldo efetivo",
      "Que nós verifiquem blobs por amostragem",
      "Que contratos se autodestruam",
    ],
    correta: 0,
    explicacao: "Com a EIP-7702, uma EOA aponta para um código de contrato e ganha recursos como transações em lote e pagamento de gas por terceiros. O saldo de 2.048 ETH é a EIP-7251, e a amostragem é o PeerDAS.",
  },
  {
    id: "finalidade",
    pergunta: "O que significa um bloco estar finalizado?",
    opcoes: [
      "Ele foi minerado com sucesso",
      "Ele está na mempool aguardando inclusão",
      "Revertê-lo exigiria destruir uma grande parte do ETH em staking",
      "Todas as suas transações foram reembolsadas",
    ],
    correta: 2,
    explicacao: "A finalidade vem dos votos de pelo menos 2/3 do stake. Para reverter um bloco finalizado, validadores com ao menos 1/3 do stake teriam de ser punidos com slashing.",
  },
];
