import type { Conceito } from "./types";

export const fundamentos: Conceito[] = [
  {
    id: "ethereum",
    titulo: "Ethereum",
    categoria: "fundamentos",
    nivel: "iniciante",
    resumo: "Uma rede pública e descentralizada que funciona como um computador global, executando programas e registrando valores sem dono central.",
    explicacao: [
      "O Ethereum é uma blockchain pública: um registro compartilhado, mantido por milhares de computadores no mundo todo, em que ninguém sozinho decide o que entra ou sai. Qualquer pessoa pode ler esse registro e enviar transações para ele.",
      "A grande ideia do Ethereum é ir além de registrar transferências de dinheiro. Ele permite publicar programas, chamados smart contracts, que ficam guardados na própria rede e são executados exatamente como foram escritos, por todos os participantes ao mesmo tempo.",
      "A moeda nativa da rede é o ether (ETH). Ele serve para pagar pelo uso do “computador global” (as taxas de gas) e, desde 2022, também para garantir a segurança da rede por meio do staking.",
      "A rede foi lançada em julho de 2015 e evolui por meio de atualizações coordenadas, propostas abertamente em documentos chamados EIPs (Ethereum Improvement Proposals).",
    ],
    analogia:
      "Pense numa grande planilha pública, copiada em milhares de computadores, em que algumas células contêm fórmulas que ninguém pode alterar depois de escritas. Qualquer pessoa pode pedir para atualizar a planilha, mas todos conferem se a mudança segue as regras antes de aceitá-la.",
    tecnico: {
      texto: [
        "Tecnicamente, o Ethereum é uma máquina de estados replicada: existe um estado global (saldos, códigos e dados de contratos) e cada bloco aplica um conjunto ordenado de transações que leva esse estado de uma versão para a próxima, de forma determinística.",
        "Desde The Merge, o protocolo é dividido em duas camadas: a camada de execução, que roda a EVM e processa transações, e a camada de consenso, baseada em Proof of Stake, que decide quais blocos fazem parte da cadeia oficial.",
      ],
    },
    pontosChave: [
      "É uma blockchain pública e programável.",
      "Executa smart contracts de forma idêntica em todos os nós.",
      "O ether (ETH) paga as taxas e protege a rede via staking.",
      "Evolui por atualizações abertas descritas em EIPs.",
    ],
    relacionados: ["ether-e-unidades", "evm", "smart-contract", "proof-of-stake"],
    tags: ["blockchain", "introdução", "rede"],
  },
  {
    id: "ether-e-unidades",
    titulo: "Ether e suas unidades",
    categoria: "fundamentos",
    nivel: "iniciante",
    resumo: "O ether (ETH) é a moeda nativa do Ethereum e se divide em unidades menores, como gwei e wei, a menor delas.",
    explicacao: [
      "O ether (ETH) é a moeda própria do Ethereum. Ele é usado para pagar taxas de transação, para transferir valor entre pessoas e como garantia dos validadores que protegem a rede.",
      "Assim como o real se divide em centavos, o ether se divide em unidades menores. A menor delas é o wei: 1 ETH equivale a 1.000.000.000.000.000.000 wei (10^18). Outra unidade muito usada é o gwei: 1 gwei = 10^9 wei, ou seja, um bilionésimo de ETH.",
      "Na prática, saldos aparecem em ETH, enquanto preços de gas costumam ser mostrados em gwei, porque são valores muito pequenos. Por baixo dos panos, porém, o protocolo trabalha sempre com números inteiros em wei.",
    ],
    analogia:
      "É como medir distâncias: você fala em quilômetros numa viagem, mas em milímetros ao cortar uma peça. ETH é o “quilômetro”, gwei é uma unidade intermediária prática e wei é o “milímetro” — a menor parte que existe.",
    tecnico: {
      texto: [
        "O protocolo não tem números decimais: todos os valores são inteiros de 256 bits em wei. Por isso, programas e interfaces convertem entre ETH e wei usando 18 casas decimais. Em JavaScript, é importante usar BigInt para não perder precisão, já que o tipo Number só representa inteiros exatos até cerca de 9 × 10^15.",
        "Em Solidity, existem os sufixos literais `wei`, `gwei` e `ether`, que facilitam escrever valores sem erros de contagem de zeros.",
      ],
      codigo: {
        lang: "js",
        src: `const WEI_POR_ETH = 10n ** 18n;
const WEI_POR_GWEI = 10n ** 9n;

// 0,5 ETH em wei
const meioEth = WEI_POR_ETH / 2n; // 500000000000000000n

// preço de gas de 20 gwei em wei
const precoGas = 20n * WEI_POR_GWEI; // 20000000000n`,
        legenda: "Conversões de unidades com BigInt",
      },
    },
    pontosChave: [
      "1 ETH = 10^18 wei.",
      "1 gwei = 10^9 wei, unidade comum para preços de gas.",
      "O protocolo só usa inteiros em wei, nunca decimais.",
      "Em JavaScript, use BigInt para valores em wei.",
    ],
    relacionados: ["ethereum", "gas", "base-fee", "staking"],
    tags: ["eth", "wei", "gwei", "unidades"],
  },
  {
    id: "contas-eoa-e-contrato",
    titulo: "Contas: EOA e contrato",
    categoria: "fundamentos",
    nivel: "iniciante",
    resumo: "O Ethereum tem dois tipos de conta: as controladas por chave privada (EOA) e as controladas por código (contratos).",
    explicacao: [
      "Toda interação no Ethereum envolve contas. Uma conta tem um endereço, um saldo em ETH e um contador de transações (o nonce). Existem dois tipos principais.",
      "A EOA (Externally Owned Account, ou conta de propriedade externa) é controlada por quem possui a chave privada correspondente. Só uma EOA pode iniciar uma transação: é ela quem assina e paga as taxas.",
      "A conta de contrato não tem chave privada. Ela guarda um código (o smart contract) e dados próprios, e só age quando é chamada por uma transação ou por outro contrato, seguindo exatamente as regras do seu código.",
      "Desde a atualização Pectra (maio de 2025), a EIP-7702 permite que uma EOA delegue a execução para um código de contrato, aproximando os dois mundos — tema tratado em detalhes em outros conceitos.",
    ],
    analogia:
      "Uma EOA é como uma conta bancária pessoal: quem tem a senha movimenta o dinheiro. Uma conta de contrato é como uma máquina de vendas automática: ninguém tem a “senha” dela, mas ela reage sempre do mesmo jeito quando alguém insere uma moeda e aperta um botão.",
    tecnico: {
      texto: [
        "No estado global, toda conta é representada pelos mesmos quatro campos: nonce, balance, storageRoot e codeHash. Em uma EOA comum, o código é vazio e o storage também; em um contrato, codeHash aponta para o bytecode e storageRoot para seus dados persistentes.",
        "O endereço de uma EOA é derivado da chave pública; o de um contrato é derivado do endereço de quem o criou e de seu nonce (opcode CREATE) ou de um salt e do código de inicialização (CREATE2).",
      ],
    },
    pontosChave: [
      "EOAs são controladas por chave privada e iniciam transações.",
      "Contratos são controlados por código e só reagem a chamadas.",
      "Ambos têm endereço, saldo e nonce.",
      "A EIP-7702 permite que EOAs deleguem execução a um código.",
    ],
    eips: [7702],
    relacionados: ["chaves-e-enderecos", "smart-contract", "account-abstraction", "eip-7702"],
    tags: ["contas", "eoa", "contratos"],
  },
  {
    id: "chaves-e-enderecos",
    titulo: "Chaves e endereços",
    categoria: "fundamentos",
    nivel: "intermediario",
    resumo: "Uma chave privada gera uma chave pública, e dela deriva o endereço de 20 bytes que identifica a conta na rede.",
    explicacao: [
      "Uma conta EOA começa com uma chave privada: um número aleatório enorme, de 256 bits, que deve ser mantido em segredo absoluto. Quem conhece esse número controla a conta.",
      "A partir da chave privada, a matemática de curvas elípticas calcula a chave pública. Esse cálculo é fácil em um sentido e, na prática, impossível de reverter: ninguém consegue descobrir a chave privada olhando a pública.",
      "O endereço é um resumo da chave pública: os últimos 20 bytes do hash dela, escritos em hexadecimal com o prefixo 0x (por exemplo, 0x52908400098527886E0F7030069857D2E4169EE7). É esse endereço que você compartilha para receber ETH.",
    ],
    analogia:
      "A chave privada é como a chave física de uma caixa de correio; o endereço é o número pintado na caixa. Todo mundo pode ver o número e deixar cartas, mas só quem tem a chave consegue abrir e retirar o conteúdo.",
    tecnico: {
      texto: [
        "O Ethereum usa a curva elíptica secp256k1. A chave pública não comprimida tem 64 bytes (coordenadas x e y); aplica-se Keccak-256 sobre ela e o endereço são os 20 bytes finais do resultado.",
        "A EIP-55 define um checksum por capitalização: algumas letras do endereço em hexadecimal são escritas em maiúsculas conforme o hash do próprio endereço. Assim, carteiras detectam erros de digitação sem mudar o formato.",
      ],
      codigo: {
        lang: "text",
        src: `chave privada (32 bytes, secreta)
        │  multiplicação na curva secp256k1
        ▼
chave pública (64 bytes)
        │  keccak256
        ▼
hash (32 bytes) → últimos 20 bytes → endereço 0x...`,
        legenda: "Derivação de um endereço de EOA",
      },
    },
    pontosChave: [
      "A chave privada é um número secreto de 256 bits.",
      "A chave pública é derivada da privada, mas não o contrário.",
      "O endereço são os últimos 20 bytes do Keccak-256 da chave pública.",
      "A EIP-55 adiciona checksum usando letras maiúsculas e minúsculas.",
    ],
    eips: [55],
    relacionados: ["assinaturas-ecdsa", "seed-phrase", "carteiras", "autocustodia"],
    tags: ["chaves", "endereços", "criptografia"],
  },
  {
    id: "transacao",
    titulo: "Transação",
    categoria: "fundamentos",
    nivel: "iniciante",
    resumo: "Uma mensagem assinada por uma conta que pede para transferir ETH, chamar um contrato ou criar um novo contrato.",
    explicacao: [
      "Uma transação é a única forma de mudar algo no Ethereum. Ela é criada e assinada por uma EOA e enviada para a rede, onde espera até ser incluída em um bloco.",
      "Toda transação diz quem envia, para quem vai (o campo to), quanto ETH acompanha (value), quais dados vão junto (data) e quanto o remetente aceita pagar de taxa. A assinatura prova que o dono da conta autorizou aquele pedido.",
      "Ela pode servir para três coisas: transferir ETH para outro endereço, chamar uma função de um contrato (enviando os dados da chamada no campo data) ou, se o campo to estiver vazio, criar um contrato novo.",
      "Uma transação é atômica: ou tudo o que ela pede acontece, ou nada acontece. Mesmo se falhar, porém, o gas consumido até o ponto da falha é cobrado.",
    ],
    analogia:
      "É como um cheque assinado: tem destinatário, valor, um campo de observação e a sua assinatura. O banco (a rede) só o processa se a assinatura for válida e houver saldo para o valor e para a tarifa.",
    tecnico: {
      texto: [
        "O Ethereum define tipos de transação (EIP-2718): tipo 0 (legado), tipo 1 (lista de acesso, EIP-2930), tipo 2 (taxas da EIP-1559, o mais comum), tipo 3 (transações com blobs, EIP-4844) e tipo 4 (delegação de código, EIP-7702).",
        "Uma transação tipo 2 contém chainId, nonce, maxPriorityFeePerGas, maxFeePerGas, gasLimit, to, value, data, accessList e a assinatura (yParity, r, s). O remetente não aparece explicitamente: ele é recuperado a partir da assinatura.",
      ],
    },
    pontosChave: [
      "Só EOAs iniciam transações, sempre assinadas.",
      "Pode transferir ETH, chamar contrato ou criar contrato.",
      "É atômica: tudo ou nada, mas o gas usado é cobrado.",
      "Existem vários tipos; o tipo 2 (EIP-1559) é o padrão atual.",
    ],
    eips: [2718, 1559, 4844, 7702],
    relacionados: ["nonce", "gas", "assinaturas-ecdsa", "bloco"],
    tags: ["transação", "assinatura", "tx"],
  },
  {
    id: "nonce",
    titulo: "Nonce",
    categoria: "fundamentos",
    nivel: "intermediario",
    resumo: "Contador sequencial de cada conta que garante a ordem das transações e impede que uma mesma transação seja repetida.",
    explicacao: [
      "Cada conta tem um nonce, um número que começa em 0 e aumenta em 1 a cada transação enviada. A transação precisa informar exatamente o próximo nonce esperado para ser válida.",
      "Isso resolve dois problemas. Primeiro, impede que alguém copie uma transação já executada e a envie de novo (ataque de repetição), pois aquele nonce já foi usado. Segundo, define a ordem: a transação de nonce 5 só pode ser incluída depois da de nonce 4.",
      "Uma consequência prática: se uma transação fica presa por pagar pouca taxa, as seguintes também ficam esperando. Para “destravar”, é possível enviar outra transação com o mesmo nonce e taxa maior, que substitui a anterior.",
    ],
    analogia:
      "É como a numeração dos cheques de um talão: o banco só aceita o cheque 42 depois de ter compensado o 41, e nunca aceita dois cheques com o mesmo número.",
    tecnico: {
      texto: [
        "Para EOAs, o nonce conta as transações enviadas. Para contratos, ele conta quantos contratos aquele contrato já criou com CREATE e começa em 1 (EIP-161). Esse nonce entra no cálculo do endereço do novo contrato.",
        "A proteção contra repetição entre redes diferentes vem de outro campo, o chainId (EIP-155), que é incluído na assinatura.",
      ],
    },
    pontosChave: [
      "Cada transação de uma EOA usa o próximo nonce em sequência.",
      "Impede repetir a mesma transação.",
      "Uma transação com nonce faltando bloqueia as seguintes.",
      "Reenviar com o mesmo nonce e taxa maior substitui a pendente.",
    ],
    eips: [155, 161],
    relacionados: ["transacao", "contas-eoa-e-contrato", "priority-fee", "create2"],
    tags: ["nonce", "ordem", "transação"],
  },
  {
    id: "bloco",
    titulo: "Bloco",
    categoria: "fundamentos",
    nivel: "iniciante",
    resumo: "Um pacote ordenado de transações, produzido a cada 12 segundos, que se encadeia ao anterior e atualiza o estado da rede.",
    explicacao: [
      "Um bloco reúne um conjunto de transações em uma ordem definida. Executá-las, uma após a outra, leva o Ethereum de um estado para o seguinte.",
      "Cada bloco aponta para o anterior por meio de um hash, formando uma corrente — daí o nome blockchain. Mudar qualquer detalhe de um bloco antigo mudaria seu hash e quebraria todos os elos seguintes, o que torna a história muito difícil de adulterar.",
      "Desde The Merge, o tempo é dividido em slots de 12 segundos, e em cada slot um validador sorteado tem a vez de propor um bloco. Se ele estiver offline, aquele slot fica vazio.",
      "Cada bloco tem um limite de quanto trabalho computacional pode conter (o gas limit do bloco), o que controla seu tamanho.",
    ],
    analogia:
      "Imagine um livro-caixa em que cada página registra as operações de 12 segundos e traz, no rodapé, uma “impressão digital” da página anterior. Arrancar ou alterar uma página antiga denunciaria a fraude em todas as páginas depois dela.",
    tecnico: {
      texto: [
        "O cabeçalho do bloco de execução inclui, entre outros, parentHash, stateRoot, transactionsRoot, receiptsRoot, logsBloom, number, gasLimit, gasUsed, timestamp, baseFeePerGas, prevRandao e, desde a Dencun, blobGasUsed e excessBlobGas.",
        "Esse bloco de execução viaja dentro de um bloco da camada de consenso (o beacon block), que adiciona informações como atestações, o índice do proponente e a assinatura BLS do validador.",
      ],
    },
    pontosChave: [
      "Agrupa transações em uma ordem definida.",
      "Cada bloco referencia o hash do anterior.",
      "Há um slot a cada 12 segundos para propor um bloco.",
      "O gas limit do bloco limita quanto cabe nele.",
    ],
    relacionados: ["slots-e-epocas", "gas-limit", "estado", "transacao"],
    tags: ["bloco", "blockchain", "cadeia"],
  },
  {
    id: "estado",
    titulo: "Estado",
    categoria: "fundamentos",
    nivel: "intermediario",
    resumo: "A foto completa da rede em um momento: saldos, nonces, códigos e dados de todos os contratos.",
    explicacao: [
      "O estado do Ethereum é o conjunto de todas as informações atuais da rede: quanto ETH cada conta tem, qual o nonce de cada uma, o código de cada contrato e os dados que cada contrato guardou.",
      "Cada bloco funciona como uma função: recebe o estado anterior, aplica as transações em ordem e produz um novo estado. Como todos os nós aplicam as mesmas regras, todos chegam exatamente ao mesmo resultado.",
      "O estado cresce com o tempo, pois novos contratos e dados são criados o tempo todo. Por isso, gravar dados permanentemente é uma das operações mais caras em gas: cada byte guardado precisa ser mantido por todos os nós.",
    ],
    analogia:
      "É como o placar completo de um campeonato num dado momento. Cada rodada (bloco) traz resultados (transações) que atualizam a tabela; quem acompanha as mesmas rodadas com as mesmas regras chega à mesma classificação.",
    tecnico: {
      texto: [
        "O estado é organizado numa Merkle Patricia Trie que mapeia endereços para contas (nonce, balance, storageRoot, codeHash). Cada contrato tem a sua própria trie de storage. A raiz dessa estrutura, o stateRoot, vai no cabeçalho de cada bloco e resume todo o estado em 32 bytes.",
        "Com o stateRoot, é possível provar que um dado faz parte do estado sem baixar tudo, usando provas de Merkle. Há pesquisas para trocar essa estrutura por outras mais eficientes e reduzir o peso do estado para os nós.",
      ],
    },
    pontosChave: [
      "Inclui saldos, nonces, códigos e storage de todas as contas.",
      "Cada bloco transforma o estado anterior em um novo.",
      "O stateRoot resume todo o estado em um único hash.",
      "Gravar no estado é caro porque todos os nós guardam os dados.",
    ],
    relacionados: ["bloco", "evm", "storage-memory-calldata", "contas-eoa-e-contrato"],
    tags: ["estado", "merkle", "dados"],
  },
  {
    id: "evm",
    titulo: "EVM (Ethereum Virtual Machine)",
    categoria: "fundamentos",
    nivel: "intermediario",
    resumo: "A máquina virtual que executa o código dos smart contracts de forma idêntica em todos os nós da rede.",
    explicacao: [
      "A EVM é o “processador” do Ethereum. Quando uma transação chama um contrato, cada nó da rede executa o código daquele contrato dentro da EVM e chega ao mesmo resultado.",
      "Ela é determinística: com as mesmas entradas e o mesmo estado, produz sempre a mesma saída. Por isso, não tem acesso a coisas imprevisíveis, como a internet ou o relógio do computador local.",
      "Os contratos são escritos em linguagens de alto nível, como Solidity ou Vyper, e compilados para bytecode, a linguagem que a EVM entende. Cada instrução desse bytecode tem um custo em gas, o que impede programas de rodarem para sempre.",
    ],
    analogia:
      "É como uma calculadora padronizada distribuída para milhares de pessoas: se todas digitarem a mesma sequência de teclas, todas verão o mesmo número no visor, sem exceção.",
    tecnico: {
      texto: [
        "A EVM é uma máquina de pilha com palavras de 256 bits e profundidade máxima de 1024 itens. Durante a execução, ela usa áreas distintas: a pilha, a memória (temporária, apagada ao fim da chamada), o storage (persistente, parte do estado), o calldata (dados de entrada, somente leitura) e, desde a Dencun, o transient storage (dura apenas a transação, EIP-1153).",
        "Contratos podem chamar outros contratos (CALL, STATICCALL, DELEGATECALL), criando um contexto de execução novo a cada chamada. Se o gas acabar ou ocorrer um REVERT, as mudanças daquele contexto são desfeitas.",
      ],
    },
    pontosChave: [
      "Executa bytecode de contratos de forma determinística.",
      "É uma máquina de pilha com palavras de 256 bits.",
      "Cada instrução custa gas, o que limita a execução.",
      "Erros e REVERT desfazem as mudanças da chamada.",
    ],
    eips: [1153],
    relacionados: ["opcodes", "smart-contract", "solidity", "storage-memory-calldata"],
    tags: ["evm", "execução", "bytecode"],
  },
  {
    id: "opcodes",
    titulo: "Opcodes",
    categoria: "fundamentos",
    nivel: "avancado",
    resumo: "As instruções elementares da EVM, como ADD, SLOAD e CALL, cada uma com um custo de gas definido.",
    explicacao: [
      "Opcodes são os comandos mais básicos que a EVM sabe executar. Cada um ocupa um byte no bytecode e faz uma tarefa simples: somar dois números, ler um dado guardado, chamar outro contrato, emitir um log e assim por diante.",
      "Todo contrato, por mais sofisticado que seja, vira no fim uma sequência de opcodes. Entender os opcodes ajuda a perceber por que certas operações são baratas e outras caras.",
      "O custo em gas de cada opcode reflete o esforço que ele exige dos nós: uma soma custa 3 de gas, enquanto gravar um valor novo no storage pode custar 20.000, porque esse dado precisará ser guardado para sempre por toda a rede.",
    ],
    analogia:
      "São como as teclas de uma calculadora: “+”, “×”, “memória”. Qualquer conta complexa é só uma sequência dessas teclas, e algumas teclas (como gravar na memória permanente) custam mais caro para apertar.",
    tecnico: {
      texto: [
        "Existem pouco mais de 140 opcodes, agrupados em aritmética (ADD, MUL), comparação e bits (LT, AND), ambiente (CALLER, CALLVALUE), memória e storage (MLOAD, SSTORE), fluxo (JUMP, JUMPI), logs (LOG0 a LOG4) e chamadas (CALL, CREATE, CREATE2). Atualizações recentes adicionaram PUSH0 (EIP-3855), TLOAD/TSTORE (EIP-1153), MCOPY (EIP-5656) e BLOBHASH (EIP-4844).",
        "Desde a EIP-2929, o primeiro acesso a um endereço ou slot de storage em uma transação (acesso “frio”) custa mais do que os acessos seguintes (“quentes”), refletindo o custo real de leitura em disco.",
      ],
      codigo: {
        lang: "text",
        src: `bytecode: 60 02 60 03 01

60 02   PUSH1 0x02   pilha: [2]         gas: 3
60 03   PUSH1 0x03   pilha: [2, 3]      gas: 3
01      ADD          pilha: [5]         gas: 3`,
        legenda: "Bytecode que soma 2 + 3",
      },
    },
    pontosChave: [
      "Cada opcode é uma instrução de 1 byte da EVM.",
      "Todo contrato compila para uma sequência de opcodes.",
      "Cada opcode tem custo de gas fixo ou dinâmico.",
      "Acessos frios ao storage custam mais que os quentes (EIP-2929).",
    ],
    eips: [2929, 3855, 1153, 5656],
    relacionados: ["evm", "gas", "storage-memory-calldata", "create2"],
    tags: ["opcodes", "evm", "bytecode"],
  },
];
