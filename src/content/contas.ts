import type { Conceito } from "./types";

export const contas: Conceito[] = [
  {
    id: "carteiras",
    titulo: "Carteiras",
    categoria: "contas",
    nivel: "iniciante",
    resumo: "Software ou dispositivo que guarda suas chaves privadas, mostra saldos e assina transações em seu nome.",
    explicacao: [
      "Apesar do nome, uma carteira não guarda moedas: os saldos vivem no estado da rede Ethereum. O que a carteira guarda são as chaves privadas que provam que você controla uma conta.",
      "Existem carteiras de software (extensões de navegador, apps de celular), carteiras de hardware (dispositivos dedicados que nunca expõem a chave) e carteiras de contrato inteligente, que trocam a chave única por regras programáveis.",
      "Também há a distinção entre carteiras custodiais, em que um terceiro guarda as chaves por você, e não custodiais, em que só você as controla. Na segunda, você ganha autonomia e assume a responsabilidade pela segurança.",
    ],
    analogia:
      "Uma carteira é como um chaveiro, não um cofre: o dinheiro está no banco (a rede), e o chaveiro guarda a chave que abre sua conta.",
    tecnico: {
      texto: [
        "Carteiras modernas derivam muitas contas a partir de uma única seed (BIP-39) usando derivação hierárquica determinística; no Ethereum o caminho padrão é m/44'/60'/0'/0/i.",
        "Para falar com a rede, a carteira se conecta a um nó via JSON-RPC e expõe uma API aos sites (EIP-1193). EIP-6963 permite que várias carteiras de navegador coexistam sem conflito.",
      ],
    },
    pontosChave: [
      "Carteiras guardam chaves, não moedas.",
      "Tipos: software, hardware e contrato inteligente.",
      "Custodial vs. não custodial define quem controla as chaves.",
      "Uma seed pode gerar muitas contas.",
    ],
    eips: [1193, 6963],
    relacionados: ["chaves-e-enderecos", "seed-phrase", "autocustodia", "account-abstraction"],
    tags: ["carteiras", "chaves", "usuario"],
  },
  {
    id: "seed-phrase",
    titulo: "Frase-semente (seed phrase)",
    categoria: "contas",
    nivel: "iniciante",
    resumo: "Sequência de 12 ou 24 palavras que codifica a semente da qual todas as chaves da sua carteira são derivadas.",
    explicacao: [
      "Ao criar uma carteira não custodial, você recebe uma lista de 12 ou 24 palavras. Essa frase é a cópia de segurança mestra: com ela, qualquer carteira compatível recria todas as suas contas.",
      "As palavras seguem o padrão BIP-39, que usa uma lista fixa de 2.048 palavras. A ordem importa, e a última palavra inclui um checksum que ajuda a detectar erros de digitação.",
      "Quem tem a frase tem os fundos. Ela nunca deve ser digitada em sites, enviada por mensagem ou guardada em fotos na nuvem. Nenhum suporte legítimo jamais vai pedi-la.",
    ],
    analogia:
      "É como a chave-mestra de um prédio inteiro: perdeu, não há chaveiro que faça outra; caiu em mãos erradas, todas as portas se abrem.",
    tecnico: {
      texto: [
        "12 palavras representam 128 bits de entropia (+4 bits de checksum); 24 palavras, 256 bits. A frase passa por PBKDF2-HMAC-SHA512 (2.048 iterações) gerando uma seed de 512 bits, opcionalmente combinada com uma passphrase extra.",
        "Dessa seed, a derivação hierárquica (BIP-32/44) gera pares de chaves; no Ethereum, o caminho m/44'/60'/0'/0/0 dá a primeira conta.",
      ],
      codigo: {
        lang: "text",
        legenda: "Da frase às contas.",
        src: `frase (12/24 palavras BIP-39)
  └─ PBKDF2 (+ passphrase opcional) → seed 512 bits
       └─ derivação HD m/44'/60'/0'/0/i
            ├─ i=0 → chave privada → endereço 0x…
            └─ i=1 → chave privada → endereço 0x…`,
      },
    },
    pontosChave: [
      "Backup mestre de todas as contas da carteira.",
      "Padrão BIP-39 com lista de 2.048 palavras.",
      "Quem tem a frase controla os fundos.",
      "Guarde offline; nunca digite em sites.",
    ],
    relacionados: ["carteiras", "chaves-e-enderecos", "autocustodia", "approvals-e-phishing"],
    tags: ["seed", "backup", "seguranca"],
  },
  {
    id: "assinaturas-ecdsa",
    titulo: "Assinaturas ECDSA",
    categoria: "contas",
    nivel: "intermediario",
    resumo: "Esquema de assinatura digital na curva secp256k1 que prova, sem revelar a chave privada, que o dono da conta autorizou algo.",
    explicacao: [
      "Toda transação de uma conta comum (EOA) precisa ser assinada. A assinatura prova matematicamente que quem a produziu conhece a chave privada daquele endereço, sem revelar a chave.",
      "O Ethereum usa ECDSA sobre a curva elíptica secp256k1. Qualquer nó consegue verificar a assinatura e até recuperar dela a chave pública — e, portanto, o endereço do remetente.",
      "Assinaturas também servem fora das transações: sites pedem que você assine mensagens para provar posse de uma conta (login) ou para autorizar operações off-chain.",
    ],
    analogia:
      "É como um carimbo com relevo que só você possui: qualquer um consegue conferir se o carimbo é autêntico, mas ninguém consegue fabricar uma cópia olhando o papel carimbado.",
    tecnico: {
      texto: [
        "A assinatura é o trio (r, s, v): r e s são inteiros de 32 bytes e v (ou yParity) indica qual das duas chaves públicas possíveis recuperar. Contratos usam o pré-compilado ecrecover para verificar.",
        "Para evitar maleabilidade, a EIP-2 exige s na metade inferior da ordem da curva. A EIP-155 inclui o chainId na transação assinada, impedindo replay em outras redes. Mensagens soltas usam o prefixo da EIP-191.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Recuperando o signatário de uma mensagem com prefixo EIP-191.",
        src: `pragma solidity ^0.8.24;

contract Verificador {
    function signatario(bytes32 hashMsg, uint8 v, bytes32 r, bytes32 s)
        external pure returns (address)
    {
        bytes32 digest = keccak256(
            abi.encodePacked("\\x19Ethereum Signed Message:\\n32", hashMsg));
        return ecrecover(digest, v, r, s); // address(0) se inválida
    }
}`,
      },
    },
    pontosChave: [
      "Curva secp256k1, assinatura (r, s, v).",
      "Do par assinatura + mensagem se recupera o endereço.",
      "chainId (EIP-155) evita replay entre redes.",
      "Também usada para login e autorizações off-chain.",
    ],
    eips: [2, 155, 191],
    relacionados: ["chaves-e-enderecos", "transacao", "eip-712"],
    tags: ["criptografia", "assinatura", "ecdsa"],
  },
  {
    id: "eip-712",
    titulo: "EIP-712 (dados tipados)",
    categoria: "contas",
    nivel: "intermediario",
    resumo: "Padrão para assinar dados estruturados de forma legível, com domínio que amarra a assinatura a um contrato e rede.",
    explicacao: [
      "Assinar um hash opaco é perigoso: o usuário não sabe o que está autorizando. A EIP-712 define como assinar dados estruturados, para que a carteira mostre campos legíveis como “spender”, “valor” e “prazo”.",
      "Além dos dados, a assinatura inclui um domínio (nome do app, versão, chainId e endereço do contrato verificador). Isso impede que uma assinatura feita para um app seja reaproveitada em outro ou em outra rede.",
      "É a base de muitas autorizações off-chain, como o permit de tokens ERC-20 e ordens assinadas em mercados. Justamente por serem poderosas, assinaturas 712 são alvo de golpes: leia sempre o que está assinando.",
    ],
    analogia:
      "Em vez de assinar uma folha em branco, você assina um formulário preenchido, com cabeçalho dizendo para qual empresa e para qual finalidade ele vale.",
    tecnico: {
      texto: [
        "digest = keccak256(0x1901 ‖ domainSeparator ‖ hashStruct(mensagem)). hashStruct combina o typeHash (keccak256 da definição do tipo) com os campos codificados.",
        "O domainSeparator normalmente inclui name, version, chainId e verifyingContract. Contratos recalculam o digest e usam ecrecover (ou EIP-1271, para carteiras de contrato) para validar.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Hash EIP-712 de uma mensagem de permit.",
        src: `pragma solidity ^0.8.24;

abstract contract Permit712 {
    bytes32 constant PERMIT_TYPEHASH = keccak256(
        "Permit(address owner,address spender,uint256 value,uint256 nonce,uint256 deadline)");
    bytes32 public DOMAIN_SEPARATOR; // definido no constructor

    function _digest(address o, address s, uint256 v, uint256 n, uint256 d)
        internal view returns (bytes32)
    {
        bytes32 h = keccak256(abi.encode(PERMIT_TYPEHASH, o, s, v, n, d));
        return keccak256(abi.encodePacked("\\x19\\x01", DOMAIN_SEPARATOR, h));
    }
}`,
      },
    },
    pontosChave: [
      "Assinatura de dados estruturados e legíveis.",
      "Domínio vincula ao app, contrato e chainId.",
      "Base do permit (EIP-2612) e de ordens off-chain.",
      "Assinar sem ler pode autorizar gastos.",
    ],
    eips: [712, 2612, 1271],
    relacionados: ["assinaturas-ecdsa", "approvals-e-phishing", "erc-20"],
    tags: ["assinatura", "eip-712", "ux"],
  },
  {
    id: "account-abstraction",
    titulo: "Account abstraction (ERC-4337)",
    categoria: "contas",
    nivel: "avancado",
    resumo: "Modelo em que a conta do usuário é um contrato com regras próprias de validação, permitindo recuperação, lotes e gas patrocinado.",
    explicacao: [
      "Em uma EOA, a regra é rígida: uma chave privada, uma assinatura ECDSA, gas pago em ETH. Account abstraction transforma a conta em um contrato inteligente, que decide sozinho o que é uma operação válida.",
      "Com isso, surgem recursos como multisig, chaves de sessão, limites de gasto, recuperação social, login com chaves de passkey, execução de várias ações em lote e pagamento de gas por terceiros ou em tokens.",
      "O ERC-4337 implementa isso sem mudar o protocolo base: em vez de transações comuns, os usuários enviam UserOperations para uma mempool alternativa, e uma infraestrutura própria as leva para a cadeia.",
    ],
    analogia:
      "Uma EOA é uma porta com uma única chave. Uma conta abstrata é uma portaria inteligente: aceita crachá, biometria ou autorização de dois moradores, e o condomínio pode pagar a conta de luz do visitante.",
    tecnico: {
      texto: [
        "Peças do ERC-4337: UserOperation (a intenção do usuário), bundlers (agrupam UserOperations em uma transação), o contrato singleton EntryPoint (chama validateUserOp na conta e depois executa), paymasters (patrocinam gas sob regras próprias) e factories (implantam a conta via CREATE2 na primeira operação).",
        "A validação é separada da execução e sofre restrições de opcodes e acesso a storage, para que bundlers não sejam atacados com operações que passam na simulação e falham na cadeia.",
      ],
      codigo: {
        lang: "solidity",
        legenda: "Interface simplificada de uma conta ERC-4337.",
        src: `pragma solidity ^0.8.24;

struct PackedUserOperation {
    address sender; uint256 nonce; bytes initCode; bytes callData;
    bytes32 accountGasLimits; uint256 preVerificationGas; bytes32 gasFees;
    bytes paymasterAndData; bytes signature;
}

interface IAccount {
    // retorna 0 se a assinatura for válida; chamado pelo EntryPoint
    function validateUserOp(PackedUserOperation calldata op, bytes32 opHash,
        uint256 missingFunds) external returns (uint256 validationData);
}`,
      },
    },
    pontosChave: [
      "A conta vira um contrato com validação programável.",
      "UserOperations, bundlers, EntryPoint e paymasters.",
      "Permite gas patrocinado, lotes e recuperação social.",
      "Implementado sem hard fork.",
    ],
    eips: [4337, 1271],
    relacionados: ["eip-7702", "contas-eoa-e-contrato", "create2", "carteiras"],
    tags: ["4337", "carteiras", "ux"],
  },
  {
    id: "eip-7702",
    titulo: "EIP-7702 (EOA com código)",
    categoria: "contas",
    nivel: "avancado",
    resumo: "Upgrade Pectra (mai/2025) que permite a uma EOA delegar sua execução a um contrato, ganhando recursos de carteira inteligente.",
    explicacao: [
      "A EIP-7702 entrou no Ethereum com o upgrade Pectra, em maio de 2025. Ela permite que uma conta comum (EOA) aponte para o código de um contrato e passe a se comportar como uma carteira inteligente, sem trocar de endereço.",
      "Isso traz para contas existentes recursos como transações em lote (aprovar e usar um token numa só operação), gas patrocinado e permissões limitadas, e é compatível com a infraestrutura do ERC-4337.",
      "A chave privada original continua valendo e pode desfazer ou trocar a delegação. O risco novo: assinar uma autorização de delegação para um contrato malicioso entrega o controle total da conta, então carteiras tratam essa assinatura com cuidado especial.",
    ],
    analogia:
      "É como instalar uma fechadura eletrônica na porta que você já tem: o endereço da casa não muda e a chave antiga ainda funciona, mas agora há regras e automações novas.",
    tecnico: {
      texto: [
        "Introduz a transação tipo 4 (set code), com uma authorization_list de tuplas (chainId, address, nonce, assinatura). Para cada autorização válida, o código da EOA passa a ser o designador 0xef0100 ‖ endereço do contrato delegado.",
        "Chamadas à EOA executam o código delegado no contexto da própria EOA (storage e saldo dela). Delegar para address(0) limpa a delegação. Como o storage é da EOA, trocar de implementação exige cuidado com colisões de layout.",
      ],
    },
    pontosChave: [
      "Ativada no upgrade Pectra (maio/2025).",
      "EOA mantém o endereço e ganha código delegado.",
      "Transação tipo 4 com authorization_list.",
      "Assinar delegação maliciosa = perder a conta.",
    ],
    eips: [7702, 4337],
    relacionados: ["account-abstraction", "contas-eoa-e-contrato", "approvals-e-phishing"],
    tags: ["pectra", "eoa", "carteiras"],
  },
  {
    id: "ens",
    titulo: "ENS (Ethereum Name Service)",
    categoria: "contas",
    nivel: "iniciante",
    resumo: "Sistema de nomes do Ethereum que traduz nomes legíveis como alice.eth em endereços e outros registros.",
    explicacao: [
      "Endereços como 0x71C7…976F são difíceis de ler e fáceis de errar. O ENS permite registrar um nome como alice.eth e associá-lo ao seu endereço, para que outros enviem fundos digitando o nome.",
      "Um nome ENS pode guardar vários registros: endereços, um hash de conteúdo para sites descentralizados, avatar, redes sociais e outros textos. Também é possível criar subnomes, como pagamentos.alice.eth.",
      "A resolução reversa faz o caminho contrário: mostra o nome principal associado a um endereço, permitindo que aplicativos exibam “alice.eth” em vez do hexadecimal.",
    ],
    analogia:
      "É o DNS do Ethereum: assim como você digita um nome de site em vez de um endereço IP, você envia para alice.eth em vez de decorar 40 caracteres hexadecimais.",
    tecnico: {
      texto: [
        "Nomes são convertidos em um identificador de 32 bytes pelo algoritmo namehash (EIP-137), aplicado recursivamente rótulo por rótulo. O Registry guarda, para cada nó, o dono e o contrato resolver; o resolver responde aos registros.",
        "Nomes .eth de segundo nível são NFTs ERC-721 com registro renovável mediante taxa anual. Resolução off-chain (CCIP-Read, EIP-3668) permite servir registros a partir de outros ambientes com prova verificável.",
      ],
      codigo: {
        lang: "text",
        legenda: "namehash recursivo.",
        src: `namehash("")          = 0x00…00
namehash("eth")       = keccak256(namehash("") ‖ keccak256("eth"))
namehash("alice.eth") = keccak256(namehash("eth") ‖ keccak256("alice"))`,
      },
    },
    pontosChave: [
      "Traduz nomes .eth em endereços e registros.",
      "Registry + resolvers, via namehash (EIP-137).",
      "Resolução reversa mostra o nome de um endereço.",
      "Nomes .eth são NFTs com renovação anual.",
    ],
    eips: [137, 3668],
    relacionados: ["chaves-e-enderecos", "erc-721", "carteiras"],
    tags: ["ens", "nomes", "identidade"],
  },
];
