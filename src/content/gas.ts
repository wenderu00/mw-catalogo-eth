import type { Conceito } from "./types";

export const gas: Conceito[] = [
  {
    id: "gas",
    titulo: "Gas",
    categoria: "gas",
    nivel: "iniciante",
    resumo: "A unidade que mede o trabalho computacional de uma transação; você paga em ETH por cada unidade de gas consumida.",
    explicacao: [
      "Toda operação no Ethereum consome recursos dos computadores da rede: processar, ler e gravar dados. O gas é a unidade que mede esse esforço. Uma transferência simples de ETH custa 21.000 de gas; interagir com um contrato custa mais, conforme a complexidade.",
      "Gas não é uma moeda: é uma quantidade de trabalho. O que você paga em ETH é a quantidade de gas usada multiplicada pelo preço por unidade de gas, que varia conforme a demanda da rede.",
      "O gas tem duas funções importantes: remunerar e compensar quem mantém a rede e impedir abusos. Como cada passo custa algo, ninguém consegue travar a rede com um programa que roda para sempre — ele simplesmente fica sem gas e para.",
    ],
    analogia:
      "Pense numa corrida de táxi: a distância percorrida (gas usado) é uma coisa, o preço por quilômetro (preço do gas) é outra. A conta final é distância × preço, e o preço por quilômetro sobe em horários de pico.",
    tecnico: {
      texto: [
        "Desde a EIP-1559, a taxa paga é gasUsed × (baseFee + priorityFee efetiva). A base fee é queimada e a priority fee vai para o proponente do bloco.",
        "Se a execução fica sem gas, ocorre um erro de “out of gas”: todas as mudanças são revertidas, mas o gas consumido é cobrado. Algumas operações que liberam storage geram reembolso parcial, limitado a 1/5 do gas usado desde a EIP-3529.",
      ],
      codigo: {
        lang: "text",
        src: `taxa = gasUsado × (baseFee + priorityFee)

exemplo: transferência simples
gasUsado    = 21.000
baseFee     = 10 gwei
priorityFee =  1 gwei
taxa        = 21.000 × 11 gwei = 231.000 gwei = 0,000231 ETH`,
        legenda: "Cálculo da taxa de uma transação",
      },
    },
    pontosChave: [
      "Gas mede trabalho computacional, não é moeda.",
      "Uma transferência simples de ETH usa 21.000 de gas.",
      "Taxa = gas usado × preço por unidade de gas.",
      "Ficar sem gas reverte a transação, mas o gas é cobrado.",
    ],
    eips: [1559, 3529],
    relacionados: ["gas-limit", "base-fee", "opcodes", "ether-e-unidades"],
    tags: ["gas", "taxas", "custo"],
  },
  {
    id: "gas-limit",
    titulo: "Gas limit",
    categoria: "gas",
    nivel: "iniciante",
    resumo: "O teto de gas: por transação, define o máximo que você aceita gastar; por bloco, define quanto trabalho cabe nele.",
    explicacao: [
      "A expressão “gas limit” aparece em dois lugares. No primeiro, é o limite da sua transação: quanto gas, no máximo, você permite que ela consuma. Se a execução precisar de mais, ela para e é revertida.",
      "Definir um limite generoso não faz você pagar mais: você paga apenas o gas realmente usado. Por isso, carteiras estimam o gas necessário e somam uma margem de segurança.",
      "No segundo lugar, é o limite do bloco: a soma do gas de todas as transações de um bloco não pode passar desse teto. Isso controla o tamanho dos blocos e, portanto, o esforço exigido de quem roda um nó.",
      "O limite do bloco não é fixo: os validadores podem ajustá-lo aos poucos, sinalizando um novo valor desejado. Ao longo de 2025, esse mecanismo foi usado várias vezes para aumentar a capacidade da rede.",
    ],
    analogia:
      "O gas limit da transação é como o valor máximo que você autoriza num cartão pré-pago para uma compra; o gas limit do bloco é como a capacidade máxima de um elevador — não importa quantas pessoas estejam esperando, só cabe um certo peso por viagem.",
    tecnico: {
      texto: [
        "A cada bloco, o proponente pode mover o gas limit do bloco em no máximo 1/1024 do valor do bloco anterior, para cima ou para baixo, conforme a configuração dos clientes. O alvo de uso (gas target) é metade do gas limit, base do ajuste da base fee.",
        "A atualização Fusaka (dezembro de 2025) introduziu, pela EIP-7825, um teto de 2^24 (cerca de 16,7 milhões) de gas por transação, independentemente do limite do bloco, para facilitar paralelização e conter transações gigantes.",
      ],
    },
    pontosChave: [
      "Gas limit da transação: máximo que ela pode consumir.",
      "Você paga só o gas usado, não o limite definido.",
      "Gas limit do bloco: capacidade total de cada bloco.",
      "Validadores ajustam o limite do bloco em até 1/1024 por bloco.",
    ],
    eips: [1559, 7825],
    relacionados: ["gas", "base-fee", "bloco", "validadores"],
    tags: ["gas", "limite", "capacidade"],
  },
  {
    id: "base-fee",
    titulo: "Base fee",
    categoria: "gas",
    nivel: "intermediario",
    resumo: "O preço mínimo por gas definido pelo protocolo, que sobe ou desce até 12,5% por bloco conforme a lotação da rede.",
    explicacao: [
      "A base fee é o preço mínimo por unidade de gas que toda transação precisa pagar para entrar em um bloco. Ela não é escolhida por ninguém: o próprio protocolo calcula esse valor a cada bloco.",
      "A regra é simples. O alvo é que cada bloco use 50% do seu gas limit. Se o bloco anterior ficou mais cheio que isso, a base fee sobe; se ficou mais vazio, ela desce. A variação máxima é de 12,5% por bloco.",
      "Isso torna as taxas mais previsíveis: em vez de adivinhar quanto oferecer, a carteira olha a base fee atual e sabe aproximadamente quanto custará. Em picos de demanda, a base fee sobe rapidamente até que parte das pessoas desista de enviar transações e o uso volte ao alvo.",
    ],
    analogia:
      "É como a tarifa dinâmica de um estacionamento que quer ficar sempre meio cheio: se lotou hoje, o preço de amanhã sobe um pouco; se ficou vazio, desce. Ninguém negocia o preço — ele segue uma regra pública.",
    tecnico: {
      texto: [
        "A fórmula da EIP-1559 ajusta a base fee proporcionalmente ao desvio em relação ao alvo. Um bloco 100% cheio (o dobro do alvo) eleva a base fee em 12,5%; um bloco vazio a reduz em 12,5%.",
        "A base fee é queimada, e não paga ao proponente. Isso impede que proponentes inflem artificialmente as taxas enchendo blocos com transações próprias.",
      ],
      codigo: {
        lang: "js",
        src: `function proximaBaseFee(baseFee, gasUsado, gasLimit) {
  const alvo = gasLimit / 2n;
  if (gasUsado === alvo) return baseFee;
  const delta = gasUsado > alvo ? gasUsado - alvo : alvo - gasUsado;
  const ajuste = (baseFee * delta) / alvo / 8n; // máx. 12,5%
  return gasUsado > alvo
    ? baseFee + (ajuste > 0n ? ajuste : 1n)
    : baseFee - ajuste;
}`,
        legenda: "Ajuste simplificado da base fee (valores BigInt em wei)",
      },
    },
    pontosChave: [
      "Calculada pelo protocolo a cada bloco.",
      "Alvo: blocos 50% cheios.",
      "Varia no máximo 12,5% por bloco.",
      "É queimada, não vai para o proponente.",
    ],
    eips: [1559],
    relacionados: ["priority-fee", "eip-1559-burn", "gas-limit", "gas"],
    tags: ["base fee", "taxas", "eip-1559"],
  },
  {
    id: "priority-fee",
    titulo: "Priority fee (gorjeta)",
    categoria: "gas",
    nivel: "intermediario",
    resumo: "A gorjeta por gas paga ao proponente do bloco para incentivar a inclusão da sua transação, somada à base fee.",
    explicacao: [
      "Além da base fee, cada transação pode oferecer uma priority fee, também chamada de gorjeta. Ao contrário da base fee, ela não é queimada: vai para o validador que propõe o bloco.",
      "Em momentos tranquilos, uma gorjeta pequena basta, pois há espaço sobrando nos blocos. Quando a rede está congestionada, quem oferece gorjetas maiores tende a ser incluído primeiro.",
      "Na transação, você informa dois valores: o máximo que aceita pagar por gas no total (maxFeePerGas) e a gorjeta máxima (maxPriorityFeePerGas). Se a base fee for menor que o previsto, a diferença não é cobrada.",
    ],
    analogia:
      "É como a taxa de entrega expressa num aplicativo: o preço do produto (base fee) é o mesmo para todos, mas quem paga um extra ao entregador (gorjeta) costuma ser atendido antes nos horários de muito movimento.",
    tecnico: {
      texto: [
        "A gorjeta efetiva por gas é min(maxPriorityFeePerGas, maxFeePerGas − baseFee). O usuário paga baseFee + gorjeta efetiva por unidade de gas; o que sobra até o maxFeePerGas fica na conta dele.",
        "Uma transação só é válida se maxFeePerGas ≥ baseFee do bloco. Por isso, carteiras costumam definir maxFeePerGas com folga (por exemplo, 2 × baseFee + gorjeta), cobrindo várias altas seguidas da base fee sem custo extra.",
      ],
      codigo: {
        lang: "js",
        src: `function custoPorGas(baseFee, maxFee, maxPriority) {
  if (maxFee < baseFee) throw new Error("não entra neste bloco");
  const gorjeta = maxPriority < maxFee - baseFee
    ? maxPriority
    : maxFee - baseFee;
  return { pago: baseFee + gorjeta, gorjeta };
}`,
        legenda: "Quanto se paga por unidade de gas (EIP-1559)",
      },
    },
    pontosChave: [
      "É paga ao proponente do bloco, não queimada.",
      "Gorjetas maiores ajudam em momentos de congestionamento.",
      "maxFeePerGas limita o total; a sobra não é cobrada.",
      "Gorjeta efetiva = min(maxPriority, maxFee − baseFee).",
    ],
    eips: [1559],
    relacionados: ["base-fee", "mev-e-pbs", "nonce", "front-running"],
    tags: ["gorjeta", "taxas", "prioridade"],
  },
  {
    id: "eip-1559-burn",
    titulo: "Queima de taxas (EIP-1559)",
    categoria: "gas",
    nivel: "intermediario",
    resumo: "Desde agosto de 2021, a base fee de cada transação é destruída, retirando ETH de circulação permanentemente.",
    explicacao: [
      "A EIP-1559, ativada na atualização London em agosto de 2021, mudou como as taxas funcionam e trouxe uma novidade: a parte principal da taxa, a base fee, é queimada. Esse ETH simplesmente deixa de existir.",
      "Isso cria uma força oposta à emissão de novos ETH, que são criados como recompensa para os validadores. Quanto mais a rede é usada, mais ETH é queimado.",
      "Por isso, a oferta total de ETH pode diminuir em períodos de uso intenso e aumentar levemente em períodos calmos. O efeito líquido depende do equilíbrio entre emissão e queima em cada momento.",
      "A queima também alinha incentivos: como o proponente não recebe a base fee, ele não ganha nada manipulando-a, e o valor gerado pelo uso da rede beneficia todos os detentores de ETH de forma indireta.",
    ],
    analogia:
      "Imagine um pedágio em que a tarifa básica é recolhida e incinerada, e só a gorjeta opcional vai para o funcionário da cabine. Quanto mais carros passam, mais dinheiro sai de circulação.",
    tecnico: {
      texto: [
        "O valor queimado em cada bloco é baseFeePerGas × gasUsed. Ele não é transferido para nenhum endereço: o saldo é debitado do remetente e nunca creditado a ninguém.",
        "Desde a Dencun, as transações com blobs também queimam sua taxa própria (blob base fee × blob gas usado), seguindo a mesma lógica em um mercado de taxas separado.",
      ],
    },
    pontosChave: [
      "A base fee é destruída, não paga a ninguém.",
      "Ativada na atualização London, em agosto de 2021.",
      "A oferta de ETH depende do saldo entre emissão e queima.",
      "Blobs também queimam sua própria taxa.",
    ],
    eips: [1559],
    relacionados: ["base-fee", "priority-fee", "blobs", "staking"],
    tags: ["queima", "oferta", "eip-1559"],
  },
  {
    id: "blobs",
    titulo: "Blobs (EIP-4844)",
    categoria: "gas",
    nivel: "avancado",
    resumo: "Pacotes de dados temporários e baratos anexados a blocos, criados para rollups publicarem seus dados com custo menor.",
    explicacao: [
      "Blobs são grandes pacotes de dados, de cerca de 128 KB cada, que podem ser anexados a uma transação. Eles chegaram com a atualização Dencun, em março de 2024, por meio da EIP-4844 (também chamada de proto-danksharding).",
      "A principal diferença é que blobs não ficam guardados para sempre: os nós os mantêm por cerca de 18 dias e depois os descartam. Também não podem ser lidos por contratos, que só enxergam um “resumo” criptográfico deles. Isso os torna muito mais baratos que gravar dados normais.",
      "O público-alvo são as redes de camada 2 (rollups), que precisam publicar seus dados no Ethereum para que qualquer um possa verificá-los. Com blobs, o custo de usar essas redes caiu drasticamente.",
      "Os blobs têm seu próprio mercado de taxas, com uma blob base fee que sobe e desce conforme a demanda, de forma independente do gas comum.",
    ],
    analogia:
      "É como um mural de avisos na praça: em vez de registrar o recado em cartório (caro e permanente), você o prende no mural por algumas semanas. Todo mundo tem tempo de ver e copiar, e o custo é muito menor.",
    tecnico: {
      texto: [
        "Cada blob tem 4096 elementos de 32 bytes (128 KiB) e é referenciado na transação tipo 3 por um versioned hash derivado de um compromisso KZG. O opcode BLOBHASH e o precompile de verificação de ponto permitem provar trechos do blob sem acessá-lo por inteiro.",
        "Na Dencun, o alvo era de 3 blobs por bloco (máximo 6). A Pectra (maio de 2025), via EIP-7691, elevou para alvo 6 e máximo 9. A Fusaka (dezembro de 2025) trouxe o PeerDAS (EIP-7594), em que cada nó baixa apenas uma amostra dos dados, e um mecanismo de forks só de parâmetros de blobs (EIP-7892) para aumentar a capacidade gradualmente.",
      ],
    },
    pontosChave: [
      "Introduzidos na Dencun (março de 2024) pela EIP-4844.",
      "Cada blob tem cerca de 128 KB e é guardado por ~18 dias.",
      "Têm mercado de taxas próprio, separado do gas comum.",
      "Pectra e Fusaka aumentaram a quantidade de blobs por bloco.",
    ],
    eips: [4844, 7691, 7594, 7892],
    relacionados: ["disponibilidade-de-dados", "danksharding", "layer-2", "eip-1559-burn"],
    tags: ["blobs", "rollups", "dados", "dencun"],
  },
];
