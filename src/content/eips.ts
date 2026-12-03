export type TipoEip = "Core" | "ERC" | "Networking" | "Interface";

export interface Eip {
  numero: number;
  titulo: string;
  tipo: TipoEip;
  /** nome do upgrade em que foi ativada, ou "—" */
  upgrade: string;
  resumo: string;
}

export const eips: Eip[] = [
  { numero: 155, titulo: "Proteção contra repetição", tipo: "Core", upgrade: "Spurious Dragon", resumo: "Inclui o chain ID na assinatura para que a transação só valha em uma rede." },
  { numero: 20, titulo: "Token fungível (ERC-20)", tipo: "ERC", upgrade: "—", resumo: "Interface padrão para tokens intercambiáveis: saldo, transferência e permissões." },
  { numero: 712, titulo: "Assinatura de dados tipados", tipo: "Interface", upgrade: "—", resumo: "Padroniza a assinatura de dados estruturados, legíveis pelo usuário antes de assinar." },
  { numero: 721, titulo: "Token não fungível (ERC-721)", tipo: "ERC", upgrade: "—", resumo: "Interface para tokens únicos, cada um identificado por um ID próprio." },
  { numero: 1155, titulo: "Multi-token (ERC-1155)", tipo: "ERC", upgrade: "—", resumo: "Um único contrato gerencia vários tipos de token, fungíveis ou não." },
  { numero: 1193, titulo: "API de provedor", tipo: "Interface", upgrade: "—", resumo: "Define como aplicações web conversam com a carteira do usuário no navegador." },
  { numero: 1559, titulo: "Mercado de taxas com base fee", tipo: "Core", upgrade: "London", resumo: "Base fee algorítmica e queimada, mais gorjeta opcional ao produtor do bloco." },
  { numero: 2718, titulo: "Envelope de transações tipadas", tipo: "Core", upgrade: "Berlin", resumo: "Prefixo de tipo que permite criar novos formatos de transação sem quebrar os antigos." },
  { numero: 2929, titulo: "Custo de acesso frio e quente", tipo: "Core", upgrade: "Berlin", resumo: "O primeiro acesso a uma conta ou slot de armazenamento na transação custa mais gas." },
  { numero: 2930, titulo: "Listas de acesso", tipo: "Core", upgrade: "Berlin", resumo: "A transação declara de antemão quais endereços e slots vai acessar." },
  { numero: 3675, titulo: "Transição para prova de participação", tipo: "Core", upgrade: "The Merge", resumo: "Remove a prova de trabalho e entrega o consenso à Beacon Chain." },
  { numero: 4337, titulo: "Abstração de contas sem mudar o consenso", tipo: "ERC", upgrade: "—", resumo: "Carteiras de contrato com operações de usuário processadas por um contrato de entrada." },
  { numero: 4844, titulo: "Transações com blobs", tipo: "Core", upgrade: "Dencun", resumo: "Dados temporários e baratos para rollups, com mercado de taxas separado." },
  { numero: 4895, titulo: "Saques da Beacon Chain", tipo: "Core", upgrade: "Shapella", resumo: "Saques de validadores aparecem como operações de sistema na camada de execução." },
  { numero: 1153, titulo: "Armazenamento transitório", tipo: "Core", upgrade: "Dencun", resumo: "TSTORE e TLOAD: armazenamento que é descartado ao fim da transação." },
  { numero: 7251, titulo: "Saldo efetivo máximo maior", tipo: "Core", upgrade: "Pectra", resumo: "Validadores podem ter até 2.048 ETH de saldo efetivo, em vez de 32." },
  { numero: 7691, titulo: "Mais blobs por bloco", tipo: "Core", upgrade: "Pectra", resumo: "Eleva o alvo para 6 e o máximo para 9 blobs por bloco." },
  { numero: 7702, titulo: "Código delegado para EOAs", tipo: "Core", upgrade: "Pectra", resumo: "Uma EOA pode apontar para o código de um contrato e ganhar recursos de carteira inteligente." },
  { numero: 7594, titulo: "PeerDAS", tipo: "Networking", upgrade: "Fusaka", resumo: "Amostragem de disponibilidade de dados entre pares para verificar blobs sem baixá-los inteiros." },
  { numero: 8, titulo: "Compatibilidade futura do devp2p", tipo: "Networking", upgrade: "Homestead", resumo: "Regras para que nós aceitem versões mais novas do protocolo de rede." },
];
