import type { Categoria } from "./types";

export const categorias: Categoria[] = [
  { id: "fundamentos", titulo: "Fundamentos", descricao: "As peças básicas: ether, contas, transações, blocos e a EVM." },
  { id: "gas", titulo: "Gas e taxas", descricao: "Como a rede cobra pelo trabalho computacional e por que parte da taxa é queimada." },
  { id: "consenso", titulo: "Consenso", descricao: "Como milhares de validadores concordam sobre a mesma história usando Proof of Stake." },
  { id: "contratos", titulo: "Contratos inteligentes", descricao: "Programas que vivem na blockchain e os padrões que os tornam interoperáveis." },
  { id: "contas", titulo: "Contas e carteiras", descricao: "Chaves, assinaturas, carteiras e a evolução das contas programáveis." },
  { id: "escalabilidade", titulo: "Escalabilidade", descricao: "Rollups, dados em blobs e o caminho do Ethereum para servir milhões de pessoas." },
  { id: "ecossistema", titulo: "Ecossistema", descricao: "O que se constrói sobre o Ethereum: finanças abertas, NFTs, DAOs e mais." },
  { id: "seguranca", titulo: "Segurança", descricao: "Os ataques mais comuns e as práticas que protegem usuários e contratos." },
];
