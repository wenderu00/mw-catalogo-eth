/**
 * Lista fechada de ids do catálogo. Cada arquivo de categoria deve
 * implementar exatamente os ids da sua categoria, e `relacionados` só pode
 * apontar para ids desta lista.
 */
export const IDS = {
  fundamentos: ["ethereum", "ether-e-unidades", "contas-eoa-e-contrato", "chaves-e-enderecos", "transacao", "nonce", "bloco", "estado", "evm", "opcodes"],
  gas: ["gas", "gas-limit", "base-fee", "priority-fee", "eip-1559-burn", "blobs"],
  consenso: ["proof-of-stake", "validadores", "slots-e-epocas", "atestacoes", "finalidade", "lmd-ghost", "slashing", "the-merge", "clientes", "mev-e-pbs", "staking"],
  contratos: ["smart-contract", "solidity", "vyper", "abi", "eventos-e-logs", "storage-memory-calldata", "proxies", "create2", "erc-20", "erc-721", "erc-1155"],
  contas: ["carteiras", "seed-phrase", "assinaturas-ecdsa", "eip-712", "account-abstraction", "eip-7702", "ens"],
  escalabilidade: ["layer-2", "optimistic-rollups", "zk-rollups", "disponibilidade-de-dados", "danksharding", "sequenciadores"],
  ecossistema: ["defi", "amm", "emprestimos", "stablecoins", "nfts", "daos", "oraculos", "beacon-chain"],
  seguranca: ["reentrancia", "approvals-e-phishing", "front-running", "auditoria", "autocustodia"],
} as const;

export type ConceitoId = (typeof IDS)[keyof typeof IDS][number];
