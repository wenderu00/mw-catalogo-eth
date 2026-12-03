export interface TermoGlossario {
  /** kebab-case, único */
  id: string;
  termo: string;
  /** 1–2 frases */
  definicao: string;
}

const termos: TermoGlossario[] = [
  { id: "abi", termo: "ABI", definicao: "Application Binary Interface: descrição das funções e eventos de um contrato, usada para codificar chamadas e decodificar respostas." },
  { id: "atestacao", termo: "Atestação", definicao: "Voto assinado de um validador sobre qual bloco é a cabeça da cadeia e quais checkpoints são válidos. É emitida uma vez por época por validador." },
  { id: "base-fee", termo: "Base fee", definicao: "Taxa mínima por unidade de gas, ajustada a cada bloco conforme a demanda e queimada (EIP-1559)." },
  { id: "beacon-chain", termo: "Beacon Chain", definicao: "Cadeia de prova de participação que coordena os validadores e fornece o consenso do Ethereum desde o The Merge." },
  { id: "blob", termo: "Blob", definicao: "Bloco de dados de cerca de 128 KB anexado a uma transação e guardado pela rede por cerca de 18 dias. Criado pela EIP-4844 para baratear os dados dos rollups." },
  { id: "bloco", termo: "Bloco", definicao: "Lote ordenado de transações com um cabeçalho que referencia o bloco anterior. No Ethereum, um bloco pode ser proposto a cada slot de 12 segundos." },
  { id: "calldata", termo: "Calldata", definicao: "Dados de entrada enviados em uma transação ou chamada, somente leitura para o contrato chamado. Ficam gravados permanentemente no histórico." },
  { id: "camada-de-consenso", termo: "Camada de consenso", definicao: "Parte do nó que segue a Beacon Chain, gerencia validadores e decide qual bloco é canônico." },
  { id: "camada-de-execucao", termo: "Camada de execução", definicao: "Parte do nó que executa as transações na EVM e mantém o estado das contas." },
  { id: "chain-id", termo: "Chain ID", definicao: "Número que identifica uma rede Ethereum e entra na assinatura das transações para evitar que sejam repetidas em outra rede." },
  { id: "contrato-inteligente", termo: "Contrato inteligente", definicao: "Programa implantado em um endereço da rede, executado pela EVM de forma determinística quando recebe uma chamada." },
  { id: "eip", termo: "EIP", definicao: "Ethereum Improvement Proposal: documento que propõe uma mudança no protocolo ou um padrão. As de padrões de aplicação são chamadas de ERC." },
  { id: "eoa", termo: "EOA", definicao: "Externally Owned Account: conta controlada por uma chave privada, sem código próprio. Só ela pode iniciar transações." },
  { id: "epoca", termo: "Época", definicao: "Intervalo de 32 slots (cerca de 6,4 minutos). É a unidade em que validadores atestam e checkpoints são finalizados." },
  { id: "erc", termo: "ERC", definicao: "Ethereum Request for Comments: categoria de EIP que define padrões de aplicação, como ERC-20 e ERC-721." },
  { id: "estado", termo: "Estado", definicao: "Conjunto de todas as contas com seus saldos, nonces, códigos e armazenamento em um dado momento." },
  { id: "evm", termo: "EVM", definicao: "Ethereum Virtual Machine: máquina virtual de pilha que executa o bytecode dos contratos da mesma forma em todos os nós." },
  { id: "finalidade", termo: "Finalidade", definicao: "Garantia de que um bloco não pode mais ser revertido sem que uma grande parte do ETH em staking seja destruída. Normalmente ocorre após duas épocas." },
  { id: "gas", termo: "Gas", definicao: "Unidade que mede o trabalho computacional de uma operação. A taxa paga é o gas usado multiplicado pelo preço por unidade." },
  { id: "gas-limit", termo: "Gas limit", definicao: "Quantidade máxima de gas que uma transação pode consumir, ou que cabe em um bloco inteiro." },
  { id: "gwei", termo: "Gwei", definicao: "Unidade de ETH igual a 10⁹ wei (um bilionésimo de ETH), usada para expressar preços de gas." },
  { id: "hard-fork", termo: "Hard fork", definicao: "Mudança nas regras do protocolo que exige que todos os nós atualizem o software. É como os upgrades da rede são ativados." },
  { id: "hash", termo: "Hash", definicao: "Resumo de tamanho fixo de um dado qualquer. O Ethereum usa Keccak-256 para identificar blocos, transações e endereços." },
  { id: "l2", termo: "Camada 2 (L2)", definicao: "Rede que executa transações fora da rede principal e publica dados ou provas nela, herdando sua segurança." },
  { id: "mempool", termo: "Mempool", definicao: "Conjunto de transações pendentes que cada nó conhece e que ainda não entraram em um bloco." },
  { id: "mev", termo: "MEV", definicao: "Maximal Extractable Value: valor que quem produz o bloco pode obter ao incluir, excluir ou reordenar transações." },
  { id: "no", termo: "Nó", definicao: "Computador que roda os clientes de execução e de consenso, valida blocos e mantém uma cópia da cadeia." },
  { id: "nonce", termo: "Nonce", definicao: "Contador de transações enviadas por uma conta. Garante a ordem e impede que a mesma transação seja executada duas vezes." },
  { id: "opcode", termo: "Opcode", definicao: "Instrução elementar da EVM, como ADD, SSTORE ou CALL, cada uma com um custo de gas definido." },
  { id: "priority-fee", termo: "Priority fee", definicao: "Gorjeta por unidade de gas paga ao proponente do bloco para incentivar a inclusão da transação." },
  { id: "proponente", termo: "Proponente", definicao: "Validador sorteado para propor o bloco de um slot específico." },
  { id: "prova-de-participacao", termo: "Prova de participação", definicao: "Mecanismo de consenso em que validadores bloqueiam ETH como garantia e podem perdê-lo se agirem de forma desonesta." },
  { id: "queima", termo: "Queima", definicao: "Destruição definitiva de ETH. Toda a base fee das transações é queimada, o que reduz a oferta." },
  { id: "rollup", termo: "Rollup", definicao: "Tipo de camada 2 que agrupa muitas transações e publica seus dados na rede principal, junto com provas de validade ou um período de contestação." },
  { id: "slashing", termo: "Slashing", definicao: "Punição que destrói parte do stake e expulsa um validador que assinou mensagens contraditórias." },
  { id: "slot", termo: "Slot", definicao: "Janela de 12 segundos em que um validador pode propor um bloco. Um slot pode ficar vazio." },
  { id: "staking", termo: "Staking", definicao: "Depósito de ETH para participar do consenso como validador e receber recompensas." },
  { id: "transacao", termo: "Transação", definicao: "Instrução assinada por uma EOA para transferir ETH, implantar ou chamar um contrato." },
  { id: "validador", termo: "Validador", definicao: "Participante do consenso, com ETH em staking, que propõe blocos e emite atestações." },
  { id: "wei", termo: "Wei", definicao: "Menor unidade do ETH: 1 ETH equivale a 10¹⁸ wei." },
];

const collator = new Intl.Collator("pt-BR", { sensitivity: "base" });

/** Termos em ordem alfabética (pt-BR). */
export const glossario: TermoGlossario[] = [...termos].sort((a, b) => collator.compare(a.termo, b.termo));
