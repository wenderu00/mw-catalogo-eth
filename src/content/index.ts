import type { Conceito } from "./types";
import { fundamentos } from "./fundamentos";
import { gas } from "./gas";
import { consenso } from "./consenso";
import { contratos } from "./contratos";
import { contas } from "./contas";
import { escalabilidade } from "./escalabilidade";
import { ecossistema } from "./ecossistema";
import { seguranca } from "./seguranca";

export * from "./types";
export { categorias } from "./categorias";

export const conceitos: Conceito[] = [
  ...fundamentos,
  ...gas,
  ...consenso,
  ...contratos,
  ...contas,
  ...escalabilidade,
  ...ecossistema,
  ...seguranca,
];

export const conceitoPorId = new Map(conceitos.map((c) => [c.id, c]));
