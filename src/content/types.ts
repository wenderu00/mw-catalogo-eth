export type Nivel = "iniciante" | "intermediario" | "avancado";

export type CategoriaId =
  | "fundamentos"
  | "gas"
  | "consenso"
  | "contratos"
  | "contas"
  | "escalabilidade"
  | "ecossistema"
  | "seguranca";

export interface Categoria {
  id: CategoriaId;
  titulo: string;
  descricao: string; // 1 frase
}

export interface Conceito {
  /** kebab-case, único no catálogo inteiro */
  id: string;
  titulo: string;
  categoria: CategoriaId;
  nivel: Nivel;
  /** 1 frase curta que aparece no card (até ~140 caracteres) */
  resumo: string;
  /** 2–4 parágrafos didáticos (aba "Explicação") */
  explicacao: string[];
  /** analogia do cotidiano (aba "Analogia") */
  analogia?: string;
  /** detalhes técnicos (aba "Técnico") */
  tecnico?: {
    texto: string[];
    codigo?: { lang: "solidity" | "js" | "text"; src: string; legenda?: string };
  };
  /** 3–5 pontos-chave curtos */
  pontosChave: string[];
  /** números de EIPs/ERCs relacionadas */
  eips?: number[];
  /** ids de outros conceitos (devem existir no catálogo) */
  relacionados: string[];
  tags: string[];
}

export const NIVEL_LABEL: Record<Nivel, string> = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado",
};

/** 1..3, usado no Meter de complexidade */
export const NIVEL_VALOR: Record<Nivel, number> = { iniciante: 1, intermediario: 2, avancado: 3 };
