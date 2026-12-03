"use client";

import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Chart } from "@/components/ui/chart";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Timeline, type TimelineItem } from "@/components/ui/timeline";
import { upgrades, type Upgrade } from "@/content/upgrades";

const emissao = [
  { periodo: "Antes do Merge", emissao: 13000 },
  { periodo: "Depois do Merge", emissao: 1700 },
];

/* A descrição do Timeline é renderizada dentro de um <p>: tudo aqui usa só elementos de frase (span, button). */
function DescricaoUpgrade({ upgrade }: { upgrade: Upgrade }) {
  return (
    <>
      <span className="block">{upgrade.resumo}</span>
      <Collapsible asChild>
        <span className="mt-2 block">
          <CollapsibleTrigger className="group inline-flex cursor-pointer items-center gap-1 rounded-mark font-mono text-mono-xs text-accent-text underline-offset-4 hover:underline">
            <span className="group-data-[state=open]:hidden">Ver detalhes</span>
            <span className="hidden group-data-[state=open]:inline">Ocultar detalhes</span>
            <span className="sr-only"> de {upgrade.nome}</span>
            <ChevronDown aria-hidden="true" className="size-4 transition-transform duration-base group-data-[state=open]:rotate-180" />
          </CollapsibleTrigger>
          <CollapsibleContent asChild>
            <span className="block">
              <span role="list" className="mt-2 flex flex-col gap-1.5">
                {upgrade.detalhes.map((detalhe) => (
                  <span role="listitem" key={detalhe} className="flex gap-2">
                    <span aria-hidden="true" className="text-ink-muted">
                      –
                    </span>
                    <span>{detalhe}</span>
                  </span>
                ))}
              </span>
              {upgrade.eips.length > 0 && (
                <span role="list" aria-label={`EIPs principais de ${upgrade.nome}`} className="mt-3 flex flex-wrap gap-1.5">
                  {upgrade.eips.map((eip) => (
                    <Badge role="listitem" key={eip} tone="accent">
                      EIP-{eip}
                    </Badge>
                  ))}
                </span>
              )}
            </span>
          </CollapsibleContent>
        </span>
      </Collapsible>
    </>
  );
}

export function LinhaDoTempo() {
  const items: TimelineItem[] = upgrades.map((upgrade) => ({
    title: upgrade.nome,
    date: upgrade.data,
    dateTime: String(upgrade.ano),
    status: "complete",
    tone: upgrade.id === "the-merge" ? "success" : "accent",
    description: <DescricaoUpgrade upgrade={upgrade} />,
  }));

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
      <Timeline items={items} aria-label="Upgrades da rede Ethereum" />
      <div className="flex flex-col gap-4 rounded-card border border-line bg-surface p-6 lg:sticky lg:top-24">
        <Badge tone="warning" appearance="outline">
          ilustrativo
        </Badge>
        <Chart
          kind="bar"
          title="Emissão de novos ETH por dia no The Merge"
          description="Valores aproximados, só para ilustrar a ordem de grandeza da queda."
          data={emissao}
          categoryKey="periodo"
          series={[{ key: "emissao", label: "Novos ETH por dia (aprox.)" }]}
          unit="ETH"
          height={220}
          tableLabel="ver os valores aproximados em tabela"
        />
        <p className="text-sm text-ink-soft">
          Antes do The Merge, a rede emitia cerca de 13.000 ETH por dia, somando a recompensa dos mineradores e a dos validadores da Beacon
          Chain. Sem a mineração, restou só a recompensa dos validadores: cerca de 1.700 ETH por dia, uma queda de aproximadamente 90%. O
          número exato varia com a quantidade de ETH em staking, e a queima da base fee não está descontada aqui.
        </p>
      </div>
    </div>
  );
}
