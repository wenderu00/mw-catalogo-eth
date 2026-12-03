import type { Conceito } from "./types";

export const seguranca: Conceito[] = [
  {
    id: "reentrancia",
    titulo: "Reentrância",
    categoria: "seguranca",
    nivel: "intermediario",
    resumo: "Ataque em que um contrato externo chama de volta a função vulnerável antes que ela termine de atualizar o estado.",
    explicacao: [
      "Quando um contrato envia ETH ou chama outro contrato, ele entrega o controle da execução. Se o destinatário for malicioso, pode chamar de novo a função original enquanto ela ainda está no meio — antes de o saldo ser zerado, por exemplo.",
      "Foi assim que o contrato “The DAO” foi drenado em 2016: a função de saque enviava os fundos antes de atualizar o saldo, e o atacante sacou repetidamente dentro da mesma transação.",
      "A defesa clássica é o padrão checks-effects-interactions: primeiro validar, depois atualizar o estado e só então interagir com contratos externos. Travas de reentrância (mutex) complementam a proteção, inclusive contra variações entre funções e contratos.",
    ],
    analogia:
      "É como um caixa que entrega o dinheiro antes de debitar a conta: se o cliente consegue pedir de novo antes do débito, saca várias vezes o mesmo saldo.",
    tecnico: {
      texto: [
        "Variantes incluem reentrância entre funções (cross-function), entre contratos e read-only (uma função view lê estado inconsistente durante o callback). Hooks de tokens, como onERC721Received, também abrem portas de reentrada.",
        "Travas podem usar transient storage (EIP-1153), que é mais barata e é limpa automaticamente ao fim da transação.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Saque seguro: checks → effects → interactions.",
        src: `pragma solidity ^0.8.24;

contract Banco {
    mapping(address => uint256) public saldo;

    function depositar() external payable { saldo[msg.sender] += msg.value; }

    function sacar() external {
        uint256 valor = saldo[msg.sender];
        require(valor > 0, "sem saldo");             // checks
        saldo[msg.sender] = 0;                       // effects
        (bool ok, ) = msg.sender.call{value: valor}(""); // interactions
        require(ok, "falha no envio");
    }
}`,
      },
    },
    pontosChave: [
      "Chamadas externas entregam o controle da execução.",
      "Atualize o estado antes de interagir.",
      "Use travas de reentrância como camada extra.",
      "Causa do ataque ao “The DAO” em 2016.",
    ],
    eips: [1153],
    relacionados: ["daos", "smart-contract", "auditoria", "solidity"],
    tags: ["reentrancia", "vulnerabilidade", "contratos"],
  },
  {
    id: "approvals-e-phishing",
    titulo: "Aprovações e phishing",
    categoria: "seguranca",
    nivel: "iniciante",
    resumo: "Golpes que induzem você a aprovar gastos ou assinar mensagens que dão a um atacante acesso aos seus tokens.",
    explicacao: [
      "Para usar tokens em um app, você aprova um contrato a gastá-los (approve). Muitas interfaces pedem aprovação ilimitada por conveniência, e essa permissão continua ativa até ser revogada.",
      "Golpistas exploram isso com sites falsos, anúncios patrocinados e mensagens urgentes. A vítima acha que está fazendo um login ou resgatando um prêmio, mas assina um approve, um setApprovalForAll, um permit off-chain ou até uma delegação EIP-7702 para o atacante.",
      "Assinaturas off-chain são especialmente traiçoeiras porque não custam gas e parecem inofensivas. A regra é simples: leia o que a carteira mostra, desconfie de pressa e revogue aprovações que não usa.",
    ],
    analogia:
      "É como assinar uma procuração em branco achando que é uma lista de presença: o papel parece inofensivo, mas dá a outra pessoa poder para mexer nos seus bens.",
    tecnico: {
      texto: [
        "allowance(dono, gastador) permanece até ser alterada; approve(gastador, 0) revoga. setApprovalForAll dá acesso a todos os NFTs de uma coleção. Assinaturas EIP-712 de permit permitem que o atacante envie a transação depois, pagando ele mesmo o gas.",
        "Boas práticas: aprovar só o valor necessário, usar carteiras que simulam a transação e decodificam assinaturas, separar uma carteira “quente” de uso diário da carteira com reservas e revisar aprovações periodicamente.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Aprovar só o necessário e revogar depois.",
        src: `pragma solidity ^0.8.24;

interface IERC20 {
    function approve(address spender, uint256 value) external returns (bool);
}

// Em vez de approve(app, type(uint256).max):
// token.approve(app, 100e18); // apenas o valor da operação
// ...após o uso, revogue:
// token.approve(app, 0);`,
      },
    },
    pontosChave: [
      "Aprovações ilimitadas ficam ativas até revogadas.",
      "Assinaturas off-chain também podem drenar tokens.",
      "Desconfie de urgência e links patrocinados.",
      "Revise e revogue aprovações periodicamente.",
    ],
    eips: [20, 2612, 712],
    relacionados: ["erc-20", "eip-712", "eip-7702", "autocustodia"],
    tags: ["phishing", "aprovacoes", "golpes"],
  },
  {
    id: "front-running",
    titulo: "Front-running e sanduíches",
    categoria: "seguranca",
    nivel: "intermediario",
    resumo: "Ataques em que alguém vê sua transação pendente e insere transações antes (e depois) dela para lucrar às suas custas.",
    explicacao: [
      "Transações enviadas à mempool pública ficam visíveis antes de serem incluídas em um bloco. Bots monitoram essas transações em busca de oportunidades de lucro.",
      "No front-running, o bot copia ou antecipa sua operação pagando mais taxa de prioridade. No ataque sanduíche, ele compra antes da sua troca num AMM (subindo o preço), deixa sua troca executar a um preço pior e vende logo em seguida.",
      "Defesas para o usuário: definir uma tolerância de slippage baixa, usar canais de envio privados que não expõem a transação à mempool pública e preferir mecanismos de leilão ou de lote que neutralizam a ordem das transações.",
    ],
    analogia:
      "É como alguém que ouve você dizendo ao corretor “vou comprar aquele apartamento a qualquer preço”, corre, compra antes e revende para você mais caro.",
    tecnico: {
      texto: [
        "Esses ataques são uma forma de MEV: valor extraído pela capacidade de ordenar, incluir ou excluir transações. Com a separação proponente-construtor, construtores especializados disputam a montagem de blocos e capturam boa parte desse valor.",
        "Para desenvolvedores: esquemas commit-reveal escondem a intenção até que ela não possa mais ser explorada, e parâmetros como amountOutMin e deadline limitam o prejuízo do usuário.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Proteções mínimas em uma função de troca.",
        src: `pragma solidity ^0.8.24;

abstract contract Troca {
    function _executar(uint256 amountIn) internal virtual returns (uint256);

    function trocar(uint256 amountIn, uint256 amountOutMin, uint256 deadline)
        external returns (uint256 out)
    {
        require(block.timestamp <= deadline, "expirada");
        out = _executar(amountIn);
        require(out >= amountOutMin, "slippage excedido");
    }
}`,
      },
    },
    pontosChave: [
      "Mempool pública expõe suas intenções.",
      "Sanduíche: compra antes, vende depois da vítima.",
      "Limite o slippage e use envio privado.",
      "É uma forma de MEV.",
    ],
    relacionados: ["mev-e-pbs", "amm", "priority-fee", "sequenciadores"],
    tags: ["mev", "mempool", "ataques"],
  },
  {
    id: "auditoria",
    titulo: "Auditoria de contratos",
    categoria: "seguranca",
    nivel: "intermediario",
    resumo: "Revisão especializada do código e do desenho de um contrato para encontrar vulnerabilidades antes do deploy.",
    explicacao: [
      "Como contratos são públicos, imutáveis e frequentemente guardam muito valor, um bug pode ser explorado em minutos e sem volta. Auditorias buscam encontrar esses problemas antes que um atacante encontre.",
      "Uma auditoria combina revisão manual linha a linha, análise do modelo econômico e uso de ferramentas: análise estática, fuzzing, testes de invariantes e, em casos críticos, verificação formal.",
      "Auditoria não é garantia de segurança. Boas práticas incluem várias revisões independentes, programas de recompensa por bugs (bug bounty), lançamento gradual com limites de valor, monitoramento e planos de resposta a incidentes.",
    ],
    analogia:
      "É como a vistoria de um prédio antes da inauguração: engenheiros independentes procuram falhas estruturais, mas manutenção e vigilância continuam necessárias depois.",
    tecnico: {
      texto: [
        "Achados típicos: falhas de controle de acesso, reentrância, manipulação de oráculo, erros de arredondamento, inicializadores desprotegidos em proxies e suposições erradas sobre tokens (taxas na transferência, retornos não padronizados).",
        "Testes de invariantes descrevem propriedades que devem valer sempre (por exemplo, soma dos saldos = suprimento total) e deixam o fuzzer gerar sequências aleatórias de chamadas tentando quebrá-las.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Exemplo de invariante a ser verificada por fuzzing.",
        src: `pragma solidity ^0.8.24;

interface IToken {
    function totalSupply() external view returns (uint256);
    function balanceOf(address) external view returns (uint256);
}

contract InvarianteToken {
    IToken token; address[] atores;

    // o fuzzer chama funções aleatórias e checa isto após cada sequência
    function invariante_somaDosSaldos() external view returns (bool) {
        uint256 soma;
        for (uint256 i; i < atores.length; ++i) soma += token.balanceOf(atores[i]);
        return soma == token.totalSupply();
    }
}`,
      },
    },
    pontosChave: [
      "Bugs em contratos são públicos e irreversíveis.",
      "Revisão manual + análise estática + fuzzing.",
      "Auditoria reduz risco, não o elimina.",
      "Bug bounty e monitoramento complementam.",
    ],
    relacionados: ["reentrancia", "proxies", "smart-contract", "vyper"],
    tags: ["auditoria", "testes", "boas-praticas"],
  },
  {
    id: "autocustodia",
    titulo: "Autocustódia",
    categoria: "seguranca",
    nivel: "iniciante",
    resumo: "Guardar você mesmo as chaves dos seus ativos, sem depender de terceiros — com a responsabilidade total pela segurança.",
    explicacao: [
      "Na autocustódia, só você controla as chaves privadas que movimentam seus fundos. Ninguém pode congelar, bloquear ou gastar seus ativos sem sua assinatura — mas também ninguém pode recuperá-los se você perder o acesso.",
      "Os principais riscos são perder a frase-semente, tê-la roubada ou assinar algo malicioso. Uma estratégia comum é separar carteiras: uma carteira de hardware para reservas e outra “quente” para o dia a dia.",
      "Carteiras de contrato inteligente ampliam as opções: multisig (várias chaves precisam aprovar), recuperação social com guardiões e limites diários reduzem o risco de um único ponto de falha.",
    ],
    analogia:
      "É como guardar seu dinheiro num cofre em casa em vez de no banco: ninguém bloqueia sua conta, mas se você esquecer o segredo ou alguém o descobrir, não há gerente para chamar.",
    tecnico: {
      texto: [
        "Boas práticas: gerar a seed em dispositivo confiável e offline, guardar o backup em meio físico (papel ou metal) em locais separados, considerar uma passphrase BIP-39 adicional e testar a restauração antes de depositar valores altos.",
        "Para quantias relevantes, multisig com chaves em dispositivos e locais diferentes elimina o ponto único de falha. Planeje também a herança: como alguém de confiança acessaria os fundos se você não puder.",
      ],
    },
    pontosChave: [
      "Você controla as chaves, você é o responsável.",
      "Sem recuperação por terceiros.",
      "Separe carteira de reserva e de uso diário.",
      "Multisig e recuperação social reduzem riscos.",
    ],
    relacionados: ["seed-phrase", "carteiras", "account-abstraction", "approvals-e-phishing"],
    tags: ["custodia", "chaves", "seguranca"],
  },
];
