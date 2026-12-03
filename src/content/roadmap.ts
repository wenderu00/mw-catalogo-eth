export type StatusRoadmap = "concluído" | "em andamento" | "pesquisa";

export interface FrenteRoadmap {
  id: string;
  titulo: string;
  /** 1 frase */
  objetivo: string;
  /** 2–3 itens */
  exemplos: string[];
  status: StatusRoadmap;
}

export const roadmap: FrenteRoadmap[] = [
  {
    id: "merge",
    titulo: "The Merge",
    objetivo: "Trocar a prova de trabalho pela prova de participação e tornar o consenso mais simples e robusto.",
    exemplos: ["Fusão da execução com a Beacon Chain (2022)", "Saques de staking (Shapella)", "Próximo passo: finalidade em um único slot (SSF)"],
    status: "concluído",
  },
  {
    id: "surge",
    titulo: "The Surge",
    objetivo: "Escalar a rede para muitas transações por segundo por meio de rollups e mais espaço de dados.",
    exemplos: ["Blobs (EIP-4844)", "PeerDAS e amostragem de disponibilidade de dados", "Danksharding completo"],
    status: "em andamento",
  },
  {
    id: "scourge",
    titulo: "The Scourge",
    objetivo: "Reduzir riscos de centralização e censura ligados ao MEV e à produção de blocos.",
    exemplos: ["Separação proponente-construtor no protocolo (ePBS)", "Listas de inclusão contra censura", "Mitigação de MEV"],
    status: "pesquisa",
  },
  {
    id: "verge",
    titulo: "The Verge",
    objetivo: "Permitir verificar a cadeia sem guardar todo o estado, com clientes sem estado (stateless).",
    exemplos: ["Árvores Verkle ou baseadas em hash", "Clientes sem estado", "Verificação de blocos com provas SNARK"],
    status: "pesquisa",
  },
  {
    id: "purge",
    titulo: "The Purge",
    objetivo: "Reduzir o espaço em disco exigido dos nós e simplificar o protocolo removendo dívida técnica.",
    exemplos: ["Expiração de histórico (EIP-4444)", "Expiração de estado", "Simplificação de recursos legados da EVM"],
    status: "em andamento",
  },
  {
    id: "splurge",
    titulo: "The Splurge",
    objetivo: "Reunir melhorias que não se encaixam nas outras frentes, como experiência de conta e evolução da EVM.",
    exemplos: ["Abstração de contas (EIP-7702)", "Melhorias na EVM (EOF)", "Funções de atraso verificáveis (VDF)"],
    status: "em andamento",
  },
];
