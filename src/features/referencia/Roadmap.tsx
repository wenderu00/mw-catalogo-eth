import { Badge, type BadgeProps } from "@/components/ui/badge";
import { FeatureGrid, type Feature } from "@/components/ui/feature-grid";
import { roadmap, type StatusRoadmap } from "@/content/roadmap";

const tomDoStatus: Record<StatusRoadmap, BadgeProps["tone"]> = {
  "concluído": "success",
  "em andamento": "info",
  pesquisa: "neutral",
};

export function Roadmap() {
  const items: Feature[] = roadmap.map((frente) => ({
    icon: (
      <Badge tone={tomDoStatus[frente.status]}>
        <span className="sr-only">Status: </span>
        {frente.status}
      </Badge>
    ),
    title: frente.titulo,
    description: (
      <>
        <span className="block">{frente.objetivo}</span>
        <span className="mt-3 block font-mono text-mono-xs text-ink-muted">Exemplos</span>
        <span role="list" className="mt-1 flex flex-col gap-1 text-sm">
          {frente.exemplos.map((exemplo) => (
            <span role="listitem" key={exemplo} className="flex gap-2">
              <span aria-hidden="true" className="text-ink-muted">
                –
              </span>
              <span>{exemplo}</span>
            </span>
          ))}
        </span>
      </>
    ),
  }));

  return <FeatureGrid items={items} columns={3} />;
}
