import type { Conceito } from "./types";

export const ecossistema: Conceito[] = [
  {
    id: "defi",
    titulo: "DeFi (finanças descentralizadas)",
    categoria: "ecossistema",
    nivel: "iniciante",
    resumo: "Serviços financeiros — trocas, empréstimos, derivativos — implementados como contratos abertos, sem intermediário central.",
    explicacao: [
      "DeFi é o conjunto de aplicações financeiras construídas com smart contracts no Ethereum. Trocar tokens, emprestar, tomar emprestado ou obter rendimento passa a ser feito diretamente com um contrato, não com uma instituição.",
      "Esses serviços são abertos: qualquer pessoa com uma carteira pode usar, sem cadastro, e qualquer desenvolvedor pode combinar contratos existentes para criar algo novo. Essa característica é chamada de composabilidade, ou “legos de dinheiro”.",
      "Os riscos também são novos: bugs em contratos, manipulação de preços, falhas em oráculos e decisões de governança podem causar perdas. Transparência total não significa ausência de risco.",
    ],
    analogia:
      "É como um shopping de serviços financeiros com máquinas automáticas em vez de atendentes: funciona 24 horas, aceita qualquer pessoa e todas as máquinas conseguem conversar entre si.",
    tecnico: {
      texto: [
        "A composabilidade é atômica: uma única transação pode tomar emprestado, trocar e devolver em sequência; se qualquer passo falhar, tudo reverte. Isso viabiliza flash loans — empréstimos sem garantia que precisam ser quitados na mesma transação.",
        "Ativos são representados majoritariamente como tokens ERC-20, o que permite que qualquer protocolo aceite qualquer ativo sem integração específica.",
      ],
    },
    pontosChave: [
      "Serviços financeiros em contratos abertos.",
      "Sem permissão: basta uma carteira.",
      "Composabilidade permite combinar protocolos.",
      "Riscos de contrato, oráculo e governança.",
    ],
    relacionados: ["amm", "emprestimos", "stablecoins", "oraculos"],
    tags: ["defi", "financas", "composabilidade"],
  },
  {
    id: "amm",
    titulo: "AMM (formador de mercado automatizado)",
    categoria: "ecossistema",
    nivel: "intermediario",
    resumo: "Exchange descentralizada em que uma fórmula e um pool de liquidez definem o preço, sem livro de ofertas.",
    explicacao: [
      "Em vez de casar ordens de compradores e vendedores, um AMM mantém um pool com dois (ou mais) tokens e usa uma fórmula matemática para definir o preço de cada troca.",
      "Quem deposita tokens no pool é um provedor de liquidez (LP) e recebe uma parte das taxas cobradas nas trocas. Quem troca paga a taxa e aceita o preço da fórmula, que piora quanto maior for a operação em relação ao pool (slippage).",
      "Provedores de liquidez correm o risco de perda impermanente: quando o preço relativo dos tokens muda, o pool rebalanceia contra eles, e o resultado pode ser pior do que simplesmente ter segurado os tokens.",
    ],
    analogia:
      "É como uma casa de câmbio automática com duas gavetas de moedas: quanto mais uma gaveta esvazia, mais cara fica aquela moeda, até que alguém traga mais dela.",
    tecnico: {
      texto: [
        "A fórmula clássica é o produto constante x · y = k. Uma troca que adiciona Δx ao pool retira Δy de modo que (x + Δx)(y − Δy) = k, descontada a taxa. Arbitradores mantêm o preço do pool alinhado ao mercado.",
        "Variações incluem liquidez concentrada (LPs escolhem faixas de preço) e curvas para ativos de preço semelhante. Usar o preço instantâneo de um pool como oráculo é perigoso, pois pode ser manipulado na mesma transação.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Cálculo de saída em um pool x·y=k com taxa de 0,3%.",
        src: `pragma solidity ^0.8.24;

library ProdutoConstante {
    function saida(uint256 entrada, uint256 reservaIn, uint256 reservaOut)
        internal pure returns (uint256)
    {
        uint256 entradaComTaxa = entrada * 997;
        return (entradaComTaxa * reservaOut) / (reservaIn * 1000 + entradaComTaxa);
    }
}`,
      },
    },
    pontosChave: [
      "Preço definido por fórmula e reservas do pool.",
      "LPs fornecem liquidez e ganham taxas.",
      "Slippage cresce com o tamanho da troca.",
      "Perda impermanente é o risco principal do LP.",
    ],
    relacionados: ["defi", "front-running", "oraculos", "erc-20"],
    tags: ["amm", "liquidez", "trocas"],
  },
  {
    id: "emprestimos",
    titulo: "Empréstimos sobrecolateralizados",
    categoria: "ecossistema",
    nivel: "intermediario",
    resumo: "Protocolos em que você deposita garantia acima do valor emprestado e pode ser liquidado se ela se desvalorizar.",
    explicacao: [
      "Protocolos de empréstimo reúnem depositantes, que recebem juros, e tomadores, que pagam juros. Como não há análise de crédito nem identidade, a garantia é tudo: o tomador precisa depositar mais valor do que pega emprestado.",
      "Cada posição tem um fator de saúde, que compara o valor da garantia (com desconto) ao da dívida. Se a garantia cai de preço e esse fator fica abaixo de 1, qualquer pessoa pode liquidar parte da posição, quitando dívida e recebendo garantia com desconto.",
      "As taxas de juros costumam ser algorítmicas: sobem quando a utilização do pool é alta, incentivando novos depósitos e devoluções.",
    ],
    analogia:
      "É como uma casa de penhores automática: você deixa uma joia valendo R$ 1.500 para pegar R$ 1.000; se o valor da joia despencar, ela é vendida para cobrir a dívida.",
    tecnico: {
      texto: [
        "Fator de saúde = Σ(garantia × preço × limiar de liquidação) / dívida. O bônus de liquidação remunera os liquidantes, normalmente bots que monitoram posições.",
        "A segurança depende de oráculos de preço confiáveis e de liquidez suficiente para vender a garantia em quedas bruscas. Flash loans permitem que liquidantes atuem sem capital próprio.",
      ],
    },
    pontosChave: [
      "Garantia maior que o valor emprestado.",
      "Fator de saúde abaixo de 1 permite liquidação.",
      "Juros variam com a utilização do pool.",
      "Dependem de oráculos de preço.",
    ],
    relacionados: ["defi", "oraculos", "stablecoins", "mev-e-pbs"],
    tags: ["emprestimos", "colateral", "liquidacao"],
  },
  {
    id: "stablecoins",
    titulo: "Stablecoins",
    categoria: "ecossistema",
    nivel: "iniciante",
    resumo: "Tokens desenhados para manter preço estável, normalmente pareado a uma moeda fiduciária como o dólar.",
    explicacao: [
      "Stablecoins são tokens, geralmente ERC-20, que buscam valer sempre o mesmo — por exemplo, 1 dólar. Elas permitem usar a rede Ethereum para pagamentos e poupança sem a volatilidade do ether.",
      "Há três grandes modelos. Lastreadas em moeda fiduciária: uma empresa guarda reservas em banco e emite tokens 1:1. Cripto-colateralizadas: contratos aceitam garantias como ETH acima do valor emitido. Algorítmicas: tentam manter o preço com incentivos de mercado, historicamente o modelo mais frágil.",
      "Cada modelo troca riscos: o fiduciário depende da confiança no emissor e pode congelar endereços; o cripto-colateralizado depende de liquidações funcionarem em quedas fortes.",
    ],
    analogia:
      "Uma stablecoin lastreada em fiat é como uma ficha de cassino: vale exatamente um real porque o caixa promete trocar de volta — e você confia que o caixa tem o dinheiro.",
    tecnico: {
      texto: [
        "Emissores fiduciários costumam incluir no contrato funções de mint/burn controladas e listas de bloqueio. Modelos cripto-colateralizados usam cofres (vaults) com razão mínima de colateral, taxa de estabilidade e leilões de liquidação.",
        "O “peg” é mantido por arbitragem: se o token cai abaixo de 1, compensa comprá-lo e resgatá-lo (ou quitar dívida com ele); se sobe, compensa emitir e vender.",
      ],
    },
    pontosChave: [
      "Buscam preço estável, geralmente em dólar.",
      "Modelos: fiduciário, cripto-colateralizado, algorítmico.",
      "Arbitragem sustenta a paridade.",
      "Cada modelo tem riscos de confiança diferentes.",
    ],
    relacionados: ["erc-20", "defi", "emprestimos", "oraculos"],
    tags: ["stablecoins", "tokens", "pagamentos"],
  },
  {
    id: "nfts",
    titulo: "NFTs",
    categoria: "ecossistema",
    nivel: "iniciante",
    resumo: "Tokens não fungíveis que representam itens únicos: arte digital, ingressos, itens de jogo, domínios e certificados.",
    explicacao: [
      "Um NFT é um token único registrado no Ethereum, geralmente seguindo o padrão ERC-721 ou ERC-1155. Ele prova quem é o dono de um item específico, e a história de todas as transferências é pública.",
      "Os usos vão além da arte digital: ingressos de eventos, itens de jogo, nomes ENS, certificados, posições de liquidez em DeFi e credenciais de membro.",
      "É importante entender o que se compra: normalmente o token aponta para metadados e uma imagem que podem estar armazenados fora da cadeia. Direitos autorais sobre a obra dependem da licença, não do token em si.",
    ],
    analogia:
      "É como um certificado de autenticidade numerado de uma gravura: qualquer um pode ver uma foto da obra, mas o registro diz quem é o dono daquele exemplar.",
    tecnico: {
      texto: [
        "Metadados via tokenURI podem ser on-chain (SVG gerado por contrato), em armazenamento endereçado por conteúdo ou em servidor comum — este último pode sumir ou mudar.",
        "Royalties são sinalizados pela EIP-2981, mas seu pagamento depende de os mercados respeitarem o padrão; o contrato não consegue forçá-los em transferências diretas.",
      ],
    },
    pontosChave: [
      "Tokens únicos com dono e histórico públicos.",
      "Padrões ERC-721 e ERC-1155.",
      "Usos: arte, ingressos, jogos, identidade.",
      "Metadados podem estar fora da cadeia.",
    ],
    eips: [721, 1155, 2981],
    relacionados: ["erc-721", "erc-1155", "ens"],
    tags: ["nft", "colecionaveis", "propriedade"],
  },
  {
    id: "daos",
    titulo: "DAOs",
    categoria: "ecossistema",
    nivel: "intermediario",
    resumo: "Organizações coordenadas por contratos inteligentes, em que membros votam propostas e o tesouro segue o resultado.",
    explicacao: [
      "Uma DAO (organização autônoma descentralizada) usa smart contracts para registrar regras de decisão e controlar um tesouro. Membros, geralmente detentores de um token de governança, propõem e votam mudanças.",
      "Quando uma proposta é aprovada, o contrato executa as ações combinadas — transferir fundos, mudar parâmetros de um protocolo, atualizar contratos — normalmente após um timelock que dá tempo para quem discordar reagir.",
      "O nome tem história no Ethereum: em 2016, o contrato “The DAO” foi explorado por reentrância, e a comunidade aprovou um hard fork para devolver os fundos — uma decisão marcante e controversa na história da rede.",
    ],
    analogia:
      "É como uma associação de moradores com estatuto escrito em código: as assembleias votam e o cofre só abre se a votação passar, sem depender de um síndico.",
    tecnico: {
      texto: [
        "Um sistema típico combina um token com poder de voto (com delegação e snapshots por bloco), um contrato Governor (quórum, período de votação, limiar de proposta) e um Timelock que executa as ações aprovadas.",
        "Votação off-chain com assinaturas é comum para reduzir custo, mas exige alguém (como um multisig) que execute o resultado. Ataques de governança — compra ou empréstimo de votos — são um risco real.",
      ],
    },
    pontosChave: [
      "Regras e tesouro controlados por contratos.",
      "Propostas, votação e execução com timelock.",
      "“The DAO” (2016) levou ao hard fork do Ethereum.",
      "Concentração de votos é um risco.",
    ],
    relacionados: ["reentrancia", "proxies", "erc-20", "defi"],
    tags: ["dao", "governanca", "organizacao"],
  },
  {
    id: "oraculos",
    titulo: "Oráculos",
    categoria: "ecossistema",
    nivel: "intermediario",
    resumo: "Serviços que trazem dados do mundo externo, como preços, para contratos, que sozinhos não conseguem acessar a internet.",
    explicacao: [
      "Contratos só enxergam o que está na própria rede Ethereum. Para saber o preço do ETH em dólar, o resultado de um jogo ou o clima, eles dependem de um oráculo, que publica essa informação on-chain.",
      "Oráculos descentralizados agregam dados de várias fontes e vários operadores independentes, reduzindo o risco de um único ponto de falha ou manipulação.",
      "O oráculo é frequentemente o elo mais frágil de um protocolo DeFi: se o preço informado estiver errado, empréstimos podem ser liquidados injustamente ou drenados.",
    ],
    analogia:
      "É como um juiz de linha em uma partida: o árbitro (o contrato) não vê a bola sozinho e decide com base no que o bandeirinha informa — então é bom ter mais de um bandeirinha.",
    tecnico: {
      texto: [
        "Modelos: push (operadores atualizam o preço on-chain quando ele varia além de um limite ou após um intervalo) e pull (o usuário traz um dado assinado e o contrato verifica a assinatura).",
        "Boas práticas: checar se o dado não está velho (timestamp), usar médias ponderadas no tempo (TWAP) em vez de preço instantâneo de um pool e ter limites de sanidade.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Rejeitando preços desatualizados.",
        src: `pragma solidity ^0.8.24;

interface IOraculo {
    function ultimoPreco() external view returns (int256 preco, uint256 atualizadoEm);
}

contract Consumidor {
    IOraculo public immutable oraculo;
    constructor(IOraculo o) { oraculo = o; }

    function preco() public view returns (uint256) {
        (int256 p, uint256 t) = oraculo.ultimoPreco();
        require(p > 0 && block.timestamp - t < 1 hours, "preco invalido");
        return uint256(p);
    }
}`,
      },
    },
    pontosChave: [
      "Trazem dados externos para a cadeia.",
      "Descentralização reduz ponto único de falha.",
      "Modelos push e pull.",
      "Valide atualidade e sanidade dos dados.",
    ],
    relacionados: ["defi", "emprestimos", "amm", "smart-contract"],
    tags: ["oraculos", "dados", "precos"],
  },
  {
    id: "beacon-chain",
    titulo: "Beacon Chain",
    categoria: "ecossistema",
    nivel: "intermediario",
    resumo: "Cadeia de consenso proof-of-stake lançada em dez/2020 que, desde o Merge, coordena validadores e blocos do Ethereum.",
    explicacao: [
      "A Beacon Chain foi lançada em 1º de dezembro de 2020 como uma cadeia paralela, rodando proof-of-stake sem processar transações de usuários. Ela serviu para reunir validadores e testar o novo consenso com valor real em jogo.",
      "Em setembro de 2022, no Merge, a cadeia de execução original foi acoplada a ela. Desde então, a Beacon Chain é a camada de consenso do Ethereum: decide quem propõe cada bloco, coleta atestações e finaliza o histórico.",
      "Hoje, todo bloco do Ethereum tem duas partes: o bloco da Beacon Chain (consenso) que carrega dentro de si o payload de execução (transações e estado).",
    ],
    analogia:
      "É como construir uma nova torre de controle ao lado do aeroporto, operá-la em paralelo por um tempo e, num dia marcado, transferir todo o tráfego aéreo para ela sem parar os voos.",
    tecnico: {
      texto: [
        "Nós completos rodam dois softwares: um cliente de consenso (Beacon Chain) e um cliente de execução, conectados pela Engine API. A Beacon Chain mantém o registro de validadores, saldos de stake, aleatoriedade (RANDAO) e comitês.",
        "Saques de stake foram habilitados no upgrade Shapella (abr/2023); o Pectra (mai/2025) elevou o saldo efetivo máximo por validador para 2.048 ETH (EIP-7251).",
      ],
    },
    pontosChave: [
      "Lançada em dezembro de 2020.",
      "Tornou-se a camada de consenso no Merge (2022).",
      "Gerencia validadores, atestações e finalidade.",
      "Conecta-se ao cliente de execução via Engine API.",
    ],
    eips: [7251],
    relacionados: ["the-merge", "proof-of-stake", "validadores", "clientes"],
    tags: ["consenso", "beacon", "historia"],
  },
];
