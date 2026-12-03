import type { Conceito } from "./types";

export const contratos: Conceito[] = [
  {
    id: "smart-contract",
    titulo: "Smart contract",
    categoria: "contratos",
    nivel: "iniciante",
    resumo: "Programa que vive em um endereço da rede Ethereum e executa regras de forma determinística quando alguém o chama.",
    explicacao: [
      "Um smart contract (contrato inteligente) é um programa publicado na rede Ethereum. Depois de implantado, ele ganha um endereço próprio, guarda dados no estado global e pode receber e enviar ether.",
      "Ninguém “roda” o contrato manualmente: ele só executa quando uma transação ou outro contrato o chama. Todos os nós da rede executam o mesmo código com as mesmas entradas e chegam ao mesmo resultado, por isso o comportamento é previsível e verificável.",
      "Por padrão, o código de um contrato é imutável. Isso dá garantias fortes a quem o usa, mas também significa que bugs não podem ser simplesmente corrigidos — é preciso planejar atualizações (por exemplo, com proxies) e testar muito antes do deploy.",
    ],
    analogia:
      "É como uma máquina de vender refrigerante: você insere a moeda certa, aperta o botão e a máquina entrega o produto seguindo regras fixas, sem precisar de um atendente.",
    tecnico: {
      texto: [
        "O contrato é compilado para bytecode da EVM. O deploy é uma transação sem destinatário cujo campo de dados contém o código de inicialização; o que esse código retorna vira o código de execução (runtime) armazenado no novo endereço.",
        "Chamadas que só leem dados (funções view/pure) podem ser feitas localmente via eth_call, sem custo. Chamadas que alteram o estado exigem uma transação assinada e pagamento de gas.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Um contador mínimo: estado, função de escrita e leitura pública.",
        src: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Contador {
    uint256 public valor; // getter gerado automaticamente

    function incrementar() external {
        valor += 1; // overflow reverte desde a 0.8
    }
}`,
      },
    },
    pontosChave: [
      "Tem endereço próprio, saldo e armazenamento persistente.",
      "Só executa quando chamado por uma transação ou outro contrato.",
      "Execução determinística, replicada por todos os nós.",
      "Código imutável por padrão: bugs custam caro.",
    ],
    relacionados: ["evm", "solidity", "contas-eoa-e-contrato", "proxies"],
    tags: ["contratos", "evm", "deploy"],
  },
  {
    id: "solidity",
    titulo: "Solidity",
    categoria: "contratos",
    nivel: "iniciante",
    resumo: "Linguagem de alto nível, tipada estaticamente e inspirada em C++/JavaScript, mais usada para escrever contratos na EVM.",
    explicacao: [
      "Solidity é a linguagem mais popular para escrever smart contracts no Ethereum. Ela tem sintaxe parecida com JavaScript e C++, mas é tipada estaticamente e foi desenhada especificamente para a EVM.",
      "Um arquivo Solidity declara contratos com variáveis de estado, funções, eventos, modificadores e erros customizados. Recursos como herança, bibliotecas e interfaces ajudam a organizar o código.",
      "Desde a versão 0.8, operações aritméticas verificam overflow e underflow automaticamente e revertem em caso de erro, eliminando uma classe inteira de bugs comuns em versões antigas.",
    ],
    analogia:
      "Solidity está para a EVM assim como uma receita escrita em português está para o cozinheiro: é a forma legível de descrever o que a máquina vai executar passo a passo.",
    tecnico: {
      texto: [
        "O compilador solc gera o bytecode e a ABI. Visibilidade (public, external, internal, private) e mutabilidade (view, pure, payable) são parte da assinatura da função e afetam segurança e custo.",
        "Erros customizados (error Nome(...)) com revert são mais baratos que mensagens de texto em require, pois codificam apenas um seletor de 4 bytes e os argumentos.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Modificador, erro customizado e evento em um cofre simples.",
        src: `pragma solidity ^0.8.24;

contract Cofre {
    address public immutable dono = msg.sender;
    error NaoAutorizado();
    event Saque(address para, uint256 valor);

    modifier somenteDono() {
        if (msg.sender != dono) revert NaoAutorizado();
        _;
    }

    receive() external payable {}

    function sacar(uint256 v) external somenteDono {
        emit Saque(dono, v);
        payable(dono).transfer(v);
    }
}`,
      },
    },
    pontosChave: [
      "Linguagem dominante para contratos na EVM.",
      "Tipagem estática, herança, interfaces e bibliotecas.",
      "Checagem automática de overflow desde a 0.8.",
      "Compila para bytecode da EVM e gera a ABI.",
    ],
    relacionados: ["smart-contract", "vyper", "abi", "storage-memory-calldata"],
    tags: ["linguagem", "solidity", "desenvolvimento"],
  },
  {
    id: "vyper",
    titulo: "Vyper",
    categoria: "contratos",
    nivel: "intermediario",
    resumo: "Linguagem pythônica para a EVM que troca recursos avançados por simplicidade, legibilidade e facilidade de auditoria.",
    explicacao: [
      "Vyper é uma alternativa ao Solidity com sintaxe inspirada em Python. Sua filosofia é deixar o código o mais óbvio possível para quem audita, mesmo que isso custe flexibilidade.",
      "Por isso, Vyper omite deliberadamente recursos como herança de contratos, sobrecarga de funções, modificadores e laços de tamanho ilimitado. Tudo o que um contrato faz tende a estar visível em um só lugar.",
      "O resultado é bytecode para a mesma EVM: contratos em Vyper e Solidity conversam entre si normalmente, pois ambos seguem a mesma ABI.",
    ],
    analogia:
      "Se Solidity é uma caixa de ferramentas completa, Vyper é um kit enxuto com poucas ferramentas bem escolhidas — mais difícil de fazer algo sofisticado, mais difícil também de se machucar.",
    tecnico: {
      texto: [
        "Vyper usa decorators como @external, @view e @payable, e tipos com tamanho fixo (por exemplo, DynArray[uint256, 100]) para que o custo máximo de gas seja previsível.",
        "Proteção contra reentrância pode ser declarada com o decorator @nonreentrant. Assim como em Solidity, a aritmética verifica overflow por padrão.",
      ],
      codigo: {
        lang: "text",
        legenda: "Contador em Vyper (sintaxe pythônica).",
        src: `# pragma version ^0.4.0
valor: public(uint256)

@external
def incrementar():
    self.valor += 1`,
      },
    },
    pontosChave: [
      "Sintaxe inspirada em Python.",
      "Sem herança, modificadores nem sobrecarga, por escolha.",
      "Foco em auditabilidade e custo de gas previsível.",
      "Interopera com Solidity via ABI comum.",
    ],
    relacionados: ["solidity", "evm", "auditoria"],
    tags: ["linguagem", "vyper", "desenvolvimento"],
  },
  {
    id: "abi",
    titulo: "ABI (Application Binary Interface)",
    categoria: "contratos",
    nivel: "intermediario",
    resumo: "Especificação que define como codificar chamadas de função e decodificar retornos e eventos de um contrato.",
    explicacao: [
      "A EVM só entende bytes. A ABI é o “contrato de comunicação” que diz como transformar uma chamada como transfer(destino, 100) em uma sequência de bytes no campo de dados da transação, e como interpretar os bytes de volta.",
      "Ao compilar um contrato, o compilador gera um arquivo JSON de ABI que lista funções, parâmetros, tipos de retorno, eventos e erros. Bibliotecas de front-end usam esse JSON para montar chamadas automaticamente.",
      "Sem a ABI, interagir com um contrato seria como tentar usar uma API sem documentação: possível, mas trabalhoso e propenso a erro.",
    ],
    analogia:
      "É como o formulário padronizado de um banco: cada campo tem posição e formato definidos, então qualquer agência sabe ler o pedido e preencher a resposta.",
    tecnico: {
      texto: [
        "O seletor de função são os 4 primeiros bytes do keccak256 da assinatura canônica (por exemplo, transfer(address,uint256) → 0xa9059cbb). Em seguida vêm os argumentos, cada um em palavras de 32 bytes; tipos dinâmicos usam offsets.",
        "Eventos usam o hash completo da assinatura como topic0. Erros customizados seguem o mesmo esquema de seletor das funções.",
      ],
      codigo: {
        lang: "text",
        legenda: "Calldata de transfer(0x…beef, 100) codificada pela ABI.",
        src: `0xa9059cbb                                                       // seletor
000000000000000000000000000000000000000000000000000000000000beef // address
0000000000000000000000000000000000000000000000000000000000000064 // uint256 = 100`,
      },
    },
    pontosChave: [
      "Define a codificação de chamadas, retornos, eventos e erros.",
      "Seletor = 4 primeiros bytes do keccak256 da assinatura.",
      "Argumentos codificados em palavras de 32 bytes.",
      "O JSON de ABI é gerado pelo compilador.",
    ],
    relacionados: ["smart-contract", "eventos-e-logs", "transacao", "storage-memory-calldata"],
    tags: ["abi", "codificacao", "interface"],
  },
  {
    id: "eventos-e-logs",
    titulo: "Eventos e logs",
    categoria: "contratos",
    nivel: "intermediario",
    resumo: "Registros baratos que contratos emitem durante a execução para que aplicações fora da cadeia acompanhem o que aconteceu.",
    explicacao: [
      "Um evento é uma notificação emitida por um contrato, como “Transferência de A para B, valor X”. Ele fica gravado no recibo da transação como um log, e não no armazenamento do contrato.",
      "Logs são muito mais baratos que storage, mas contratos não conseguem lê-los. Eles existem para o mundo externo: carteiras, exploradores de blocos e indexadores escutam eventos para atualizar interfaces e bancos de dados.",
      "Por isso, um bom contrato emite eventos para toda mudança de estado relevante — isso facilita auditoria, monitoramento e construção de front-ends.",
    ],
    analogia:
      "É como o extrato do banco: não é o cofre em si, mas o registro público de cada movimentação, que qualquer um pode consultar depois.",
    tecnico: {
      texto: [
        "Cada log tem até 4 topics de 32 bytes e um campo data. Em eventos não anônimos, topic0 é o keccak256 da assinatura; parâmetros marcados como indexed viram os demais topics e podem ser filtrados com eficiência.",
        "Os blocos incluem um bloom filter dos logs, permitindo que nós descartem rapidamente blocos irrelevantes em consultas eth_getLogs.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Até três parâmetros indexed viram topics filtráveis.",
        src: `pragma solidity ^0.8.24;

contract Registro {
    event Transfer(address indexed de, address indexed para, uint256 valor);

    function mover(address para, uint256 valor) external {
        // ... lógica de saldo ...
        emit Transfer(msg.sender, para, valor);
    }
}`,
      },
    },
    pontosChave: [
      "Gravados no recibo da transação, não no storage.",
      "Bem mais baratos que armazenamento.",
      "Contratos não leem logs; aplicações externas sim.",
      "Parâmetros indexed viram topics filtráveis.",
    ],
    relacionados: ["abi", "smart-contract", "gas", "bloco"],
    tags: ["eventos", "logs", "indexacao"],
  },
  {
    id: "storage-memory-calldata",
    titulo: "Storage, memory e calldata",
    categoria: "contratos",
    nivel: "intermediario",
    resumo: "As três áreas de dados da EVM: persistente e cara (storage), temporária (memory) e somente leitura da chamada (calldata).",
    explicacao: [
      "Contratos lidam com dados em lugares diferentes. Storage é o armazenamento permanente do contrato, que sobrevive entre transações — e por isso é o mais caro de escrever.",
      "Memory é uma área temporária, apagada ao fim de cada chamada externa. É usada para variáveis de trabalho, como arrays montados durante a execução.",
      "Calldata é a área somente leitura que contém os dados enviados na chamada. Usar calldata para parâmetros de funções external evita cópias e economiza gas.",
    ],
    analogia:
      "Storage é o arquivo de aço do escritório (permanente e caro de reorganizar), memory é o rascunho sobre a mesa (jogado fora no fim do dia) e calldata é a carta recebida (você lê, mas não reescreve).",
    tecnico: {
      texto: [
        "Storage é um mapa de slots de 32 bytes. Escrever um slot zerado custa ~20.000 gas (SSTORE), e o primeiro acesso a um slot na transação é “frio” (2.100 gas para leitura). Variáveis pequenas podem ser empacotadas no mesmo slot.",
        "Memory cresce de forma linear e depois quadrática no custo. Existe ainda a transient storage (EIP-1153, opcodes TSTORE/TLOAD), que dura só até o fim da transação.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Localização de dados explícita para tipos de referência.",
        src: `pragma solidity ^0.8.24;

contract Dados {
    uint256[] public lista; // storage

    function somar(uint256[] calldata xs) external pure returns (uint256 t) {
        for (uint256 i; i < xs.length; ++i) t += xs[i]; // lê direto da calldata
    }

    function copiar() external view returns (uint256[] memory c) {
        c = lista; // cópia storage -> memory
    }
}`,
      },
    },
    pontosChave: [
      "Storage: persistente, em slots de 32 bytes, caro.",
      "Memory: temporária, dura uma chamada.",
      "Calldata: somente leitura e a mais barata para entradas.",
      "Escolher bem a localização economiza muito gas.",
    ],
    eips: [1153, 2929],
    relacionados: ["estado", "gas", "evm", "solidity"],
    tags: ["storage", "memoria", "gas"],
  },
  {
    id: "proxies",
    titulo: "Proxies e contratos atualizáveis",
    categoria: "contratos",
    nivel: "avancado",
    resumo: "Padrão que separa endereço e dados (proxy) da lógica (implementação), permitindo trocar o código sem mudar o endereço.",
    explicacao: [
      "Como o código de um contrato é imutável, projetos que precisam corrigir bugs ou evoluir usam proxies. O usuário sempre interage com o mesmo endereço (o proxy), que repassa as chamadas para um contrato de implementação.",
      "Para atualizar, o administrador aponta o proxy para uma nova implementação. Os dados continuam no proxy, então nada precisa ser migrado.",
      "A flexibilidade tem um preço: quem controla a atualização pode mudar todas as regras. Usuários devem verificar quem é o administrador (idealmente um multisig com timelock ou uma DAO) e projetos precisam cuidar para não corromper o layout de storage.",
    ],
    analogia:
      "É como o número de telefone de uma empresa: o número (proxy) continua o mesmo, mas a central pode redirecionar as ligações para uma nova equipe de atendimento (implementação).",
    tecnico: {
      texto: [
        "O proxy usa DELEGATECALL: o código da implementação executa no contexto (storage, saldo, msg.sender) do proxy. A EIP-1967 define slots fixos e pseudoaleatórios para guardar o endereço da implementação e do admin, evitando colisões com variáveis da lógica.",
        "Padrões comuns: Transparent Proxy, UUPS (a função de upgrade fica na implementação) e Beacon (vários proxies seguem um mesmo beacon). Implementações não usam constructor; usam uma função initialize protegida contra dupla execução.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Núcleo de um proxy: delegar tudo para a implementação (EIP-1967).",
        src: `pragma solidity ^0.8.24;

contract ProxyMinimo {
    // keccak256("eip1967.proxy.implementation") - 1
    bytes32 constant SLOT = 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc;

    fallback() external payable {
        assembly {
            let impl := sload(SLOT)
            calldatacopy(0, 0, calldatasize())
            let ok := delegatecall(gas(), impl, 0, calldatasize(), 0, 0)
            returndatacopy(0, 0, returndatasize())
            switch ok case 0 { revert(0, returndatasize()) } default { return(0, returndatasize()) }
        }
    }
}`,
      },
    },
    pontosChave: [
      "Endereço e dados ficam no proxy; lógica na implementação.",
      "Baseado em DELEGATECALL.",
      "EIP-1967 padroniza os slots de implementação e admin.",
      "Quem controla o upgrade controla as regras.",
    ],
    eips: [1967, 1822],
    relacionados: ["smart-contract", "storage-memory-calldata", "auditoria", "daos"],
    tags: ["proxy", "upgrade", "delegatecall"],
  },
  {
    id: "create2",
    titulo: "CREATE2 e endereços determinísticos",
    categoria: "contratos",
    nivel: "avancado",
    resumo: "Opcode que permite calcular o endereço de um contrato antes do deploy, a partir de deployer, salt e hash do código.",
    explicacao: [
      "Normalmente, o endereço de um novo contrato depende do endereço de quem o cria e do seu nonce — difícil de prever com antecedência. O opcode CREATE2 muda isso.",
      "Com CREATE2, o endereço depende apenas de quem implanta, de um valor arbitrário (salt) e do código de inicialização. Assim, qualquer pessoa pode saber hoje onde um contrato estará amanhã, mesmo antes de ele existir.",
      "Isso viabiliza fábricas de contratos com endereços previsíveis, carteiras de contrato que recebem fundos antes de serem implantadas (contrafactuais) e o mesmo endereço em diferentes ambientes.",
    ],
    analogia:
      "É como reservar o número de uma casa num loteamento antes de construí-la: todos já sabem o endereço e podem até mandar correspondência para lá.",
    tecnico: {
      texto: [
        "Fórmula (EIP-1014): endereço = últimos 20 bytes de keccak256(0xff ++ deployer ++ salt ++ keccak256(init_code)).",
        "Se o mesmo par (salt, init_code) for usado novamente pelo mesmo deployer enquanto já existe código no endereço, o deploy falha. Carteiras ERC-4337 usam CREATE2 para ter endereço conhecido antes do primeiro uso.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Fábrica que implanta e prevê o endereço com CREATE2.",
        src: `pragma solidity ^0.8.24;

contract Filho { }

contract Fabrica {
    function criar(bytes32 salt) external returns (address) {
        return address(new Filho{salt: salt}());
    }

    function prever(bytes32 salt) external view returns (address) {
        bytes32 h = keccak256(abi.encodePacked(
            bytes1(0xff), address(this), salt, keccak256(type(Filho).creationCode)));
        return address(uint160(uint256(h)));
    }
}`,
      },
    },
    pontosChave: [
      "Endereço depende de deployer, salt e hash do init code.",
      "Permite saber o endereço antes do deploy.",
      "Base de carteiras contrafactuais e fábricas.",
      "Definido pela EIP-1014.",
    ],
    eips: [1014],
    relacionados: ["chaves-e-enderecos", "account-abstraction", "opcodes", "smart-contract"],
    tags: ["create2", "deploy", "enderecos"],
  },
  {
    id: "erc-20",
    titulo: "ERC-20 (tokens fungíveis)",
    categoria: "contratos",
    nivel: "iniciante",
    resumo: "Padrão de interface para tokens fungíveis, em que cada unidade é idêntica e intercambiável com as demais.",
    explicacao: [
      "ERC-20 é o padrão que define como um token fungível deve se comportar no Ethereum: consultar saldo, transferir, autorizar terceiros a gastar e consultar o suprimento total.",
      "Como todos os tokens seguem a mesma interface, carteiras, exploradores e aplicações DeFi conseguem suportar qualquer token novo sem código específico. Esse é o poder da padronização.",
      "Um token ERC-20 não é uma moeda nativa: é apenas um contrato que mantém uma tabela de saldos. O ether, moeda nativa, não segue ERC-20 — por isso existe o “wrapped ether” (WETH), um ERC-20 lastreado 1:1 em ETH.",
    ],
    analogia:
      "É como as fichas de um parque de diversões: qualquer ficha vale o mesmo que outra, e todas as atrações aceitam o mesmo formato de ficha.",
    tecnico: {
      texto: [
        "Funções principais: totalSupply, balanceOf, transfer, approve, allowance e transferFrom; eventos Transfer e Approval. O campo decimals (normalmente 18) é só uma convenção de exibição: internamente tudo é inteiro.",
        "O fluxo approve + transferFrom permite que um contrato puxe tokens do usuário. A EIP-2612 (permit) adiciona aprovação por assinatura off-chain, sem transação separada.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Interface essencial do ERC-20.",
        src: `pragma solidity ^0.8.24;

interface IERC20 {
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function transfer(address to, uint256 value) external returns (bool);
    function allowance(address owner, address spender) external view returns (uint256);
    function approve(address spender, uint256 value) external returns (bool);
    function transferFrom(address from, address to, uint256 value) external returns (bool);
}`,
      },
    },
    pontosChave: [
      "Padrão para tokens fungíveis.",
      "Saldos são uma tabela dentro do contrato.",
      "approve/transferFrom permite que contratos movam seus tokens.",
      "ETH nativo não é ERC-20; existe o WETH para isso.",
    ],
    eips: [20, 2612],
    relacionados: ["approvals-e-phishing", "stablecoins", "defi", "erc-1155"],
    tags: ["tokens", "fungivel", "padrao"],
  },
  {
    id: "erc-721",
    titulo: "ERC-721 (tokens não fungíveis)",
    categoria: "contratos",
    nivel: "iniciante",
    resumo: "Padrão para tokens únicos (NFTs), em que cada tokenId tem um dono próprio e metadados próprios.",
    explicacao: [
      "Enquanto no ERC-20 todas as unidades são iguais, no ERC-721 cada token é único e identificado por um tokenId. O contrato registra quem é o dono de cada um.",
      "Cada token pode apontar para metadados (nome, descrição, imagem) por meio de uma URI, normalmente hospedada em armazenamento descentralizado ou gerada on-chain.",
      "O padrão inclui transferências seguras, que verificam se o destinatário é capaz de receber NFTs, e aprovações por token ou para todos os tokens de um dono.",
    ],
    analogia:
      "É como uma escritura de imóvel: cada documento descreve um bem específico, com um dono registrado, e não dá para trocar uma escritura por outra como se fossem equivalentes.",
    tecnico: {
      texto: [
        "Funções centrais: ownerOf, balanceOf, safeTransferFrom, transferFrom, approve, setApprovalForAll e getApproved. A extensão de metadados adiciona name, symbol e tokenURI.",
        "safeTransferFrom chama onERC721Received no destinatário se ele for um contrato; se a função não retornar o seletor esperado, a transferência reverte — evitando NFTs presos em contratos incapazes de movê-los.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Trecho da interface ERC-721.",
        src: `pragma solidity ^0.8.24;

interface IERC721 {
    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);
    function ownerOf(uint256 tokenId) external view returns (address);
    function balanceOf(address owner) external view returns (uint256);
    function safeTransferFrom(address from, address to, uint256 tokenId) external;
    function approve(address to, uint256 tokenId) external;
    function setApprovalForAll(address operator, bool approved) external;
}`,
      },
    },
    pontosChave: [
      "Cada tokenId é único e tem um dono.",
      "Metadados via tokenURI.",
      "safeTransferFrom protege contra envio a contratos incompatíveis.",
      "setApprovalForAll dá poder amplo: use com cuidado.",
    ],
    eips: [721, 165],
    relacionados: ["nfts", "erc-1155", "erc-20", "approvals-e-phishing"],
    tags: ["nft", "tokens", "padrao"],
  },
  {
    id: "erc-1155",
    titulo: "ERC-1155 (multi-token)",
    categoria: "contratos",
    nivel: "intermediario",
    resumo: "Padrão em que um único contrato gerencia vários tipos de token, fungíveis e não fungíveis, com transferências em lote.",
    explicacao: [
      "O ERC-1155 permite que um só contrato administre muitos tokens diferentes, cada um identificado por um id. Um id pode ter suprimento de milhões (fungível) ou de apenas um (não fungível).",
      "Isso é ideal para jogos e coleções: espadas, poções e itens raros podem morar no mesmo contrato, em vez de exigir um contrato por tipo.",
      "Transferências em lote movem vários ids de uma vez numa única transação, economizando gas em relação a fazer várias transferências separadas.",
    ],
    analogia:
      "É como o estoque de uma loja num só sistema: há 500 camisetas iguais, 30 bonés iguais e uma peça autografada única, tudo controlado pela mesma planilha.",
    tecnico: {
      texto: [
        "Saldos são indexados por (conta, id): balanceOf(conta, id). Funções principais: safeTransferFrom, safeBatchTransferFrom, balanceOfBatch e setApprovalForAll — não há aprovação por id individual.",
        "Contratos destinatários precisam implementar onERC1155Received/onERC1155BatchReceived. A uri(id) pode usar o placeholder {id} para que clientes montem o endereço dos metadados.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Funções-chave do ERC-1155.",
        src: `pragma solidity ^0.8.24;

interface IERC1155 {
    function balanceOf(address account, uint256 id) external view returns (uint256);
    function safeTransferFrom(address from, address to, uint256 id,
        uint256 amount, bytes calldata data) external;
    function safeBatchTransferFrom(address from, address to, uint256[] calldata ids,
        uint256[] calldata amounts, bytes calldata data) external;
    function setApprovalForAll(address operator, bool approved) external;
}`,
      },
    },
    pontosChave: [
      "Um contrato, muitos tipos de token.",
      "Mistura fungíveis e não fungíveis.",
      "Transferências em lote economizam gas.",
      "Aprovação apenas no modo “tudo ou nada”.",
    ],
    eips: [1155],
    relacionados: ["erc-20", "erc-721", "nfts"],
    tags: ["multi-token", "tokens", "padrao"],
  },
];
