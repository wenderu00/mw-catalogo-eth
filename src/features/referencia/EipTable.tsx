"use client";

import { Badge, type BadgeProps } from "@/components/ui/badge";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { eips, type Eip, type TipoEip } from "@/content/eips";

const tomDoTipo: Record<TipoEip, BadgeProps["tone"]> = {
  Core: "accent",
  ERC: "success",
  Networking: "info",
  Interface: "warning",
};

const rotulo = (eip: Eip) => `${eip.tipo === "ERC" ? "ERC" : "EIP"}-${eip.numero}`;

const colunas: DataTableColumn<Eip>[] = [
  {
    id: "numero",
    header: "Número",
    cell: (eip) => <span className="font-mono text-mono-sm whitespace-nowrap text-ink">{rotulo(eip)}</span>,
    sortValue: (eip) => eip.numero,
  },
  {
    id: "titulo",
    header: "Título",
    cell: (eip) => (
      <span className="flex min-w-48 flex-col gap-1">
        <span className="font-medium text-ink">{eip.titulo}</span>
        <span className="text-sm text-ink-soft">{eip.resumo}</span>
      </span>
    ),
    sortValue: (eip) => eip.titulo,
  },
  {
    id: "tipo",
    header: "Tipo",
    cell: (eip) => <Badge tone={tomDoTipo[eip.tipo]}>{eip.tipo}</Badge>,
    sortValue: (eip) => eip.tipo,
  },
  {
    id: "upgrade",
    header: "Upgrade",
    cell: (eip) =>
      eip.upgrade === "—" ? (
        <span className="text-ink-muted">
          <span aria-hidden="true">—</span>
          <span className="sr-only">nenhum (padrão de aplicação)</span>
        </span>
      ) : (
        <span className="whitespace-nowrap">{eip.upgrade}</span>
      ),
    sortValue: (eip) => (eip.upgrade === "—" ? "zzz" : eip.upgrade),
  },
];

export function TabelaEips() {
  return (
    <DataTable
      data={eips}
      columns={colunas}
      getRowId={(eip) => String(eip.numero)}
      defaultSort={{ column: "numero", direction: "asc" }}
      pageSize={eips.length}
      caption="EIPs e ERCs essenciais. Clique no cabeçalho de uma coluna para ordenar. Padrões de aplicação (ERC e Interface) não dependem de upgrade da rede."
    />
  );
}
