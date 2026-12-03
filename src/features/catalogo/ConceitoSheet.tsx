"use client";

/**
 * Painel lateral com o detalhe de um conceito: breadcrumb, resumo, abas
 * (Explicação / Analogia / Técnico), pontos-chave, ficha, relacionados e o
 * checkbox de progresso. Também exporta os metadados visuais das categorias
 * (ícone e cor do IconTile), usados pelo catálogo e pela busca.
 */

import { Blocks, FileCode, Fuel, Globe, Layers, Network, ShieldCheck, Wallet, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { categorias, conceitoPorId, NIVEL_LABEL, type CategoriaId, type Conceito, type Nivel } from "@/content";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CodeComment } from "@/components/ui/code-comment";
import { DescriptionList } from "@/components/ui/description-list";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useProgresso } from "@/features/progresso/useProgresso";

export const CATEGORIA_ICONE: Record<CategoriaId, LucideIcon> = {
  fundamentos: Blocks,
  gas: Fuel,
  consenso: Network,
  contratos: FileCode,
  contas: Wallet,
  escalabilidade: Layers,
  ecossistema: Globe,
  seguranca: ShieldCheck,
};

type CorCategoria = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** Cor (1..8) do IconTile, pela ordem das categorias. */
export function corDaCategoria(id: CategoriaId): CorCategoria {
  const indice = categorias.findIndex((categoria) => categoria.id === id);
  return ((indice < 0 ? 0 : indice % 8) + 1) as CorCategoria;
}

export function tituloDaCategoria(id: CategoriaId) {
  return categorias.find((categoria) => categoria.id === id)?.titulo ?? id;
}

export const NIVEL_TOM: Record<Nivel, "success" | "info" | "warning"> = {
  iniciante: "success",
  intermediario: "info",
  avancado: "warning",
};

const LINGUAGEM: Record<"solidity" | "js" | "text", string> = { solidity: "Solidity", js: "JavaScript", text: "Texto" };

export type ConceitoSheetProps = {
  /** id do conceito aberto; null (ou id inexistente) fecha o painel. */
  conceitoId: string | null;
  onOpenChange: (open: boolean) => void;
  /** Troca o conceito exibido (links de "relacionados"). */
  onNavegar: (id: string) => void;
};

export function ConceitoSheet({ conceitoId, onOpenChange, onNavegar }: ConceitoSheetProps) {
  const conceito = conceitoId ? conceitoPorId.get(conceitoId) : undefined;
  return (
    <Sheet open={conceito !== undefined} onOpenChange={onOpenChange}>
      {conceito && <ConteudoConceito conceito={conceito} onNavegar={onNavegar} />}
    </Sheet>
  );
}

function ConteudoConceito({ conceito, onNavegar }: { conceito: Conceito; onNavegar: (id: string) => void }) {
  const { isAprendido, alternar } = useProgresso();
  const conteudoRef = useRef<HTMLDivElement>(null);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const navegouRef = useRef(false);
  const checkboxId = useId();

  // Ao trocar de conceito por um "relacionado", volta ao topo e leva o foco ao novo título.
  useEffect(() => {
    if (!navegouRef.current) return;
    navegouRef.current = false;
    conteudoRef.current?.scrollTo({ top: 0 });
    tituloRef.current?.focus();
  }, [conceito.id]);

  const navegar = (id: string) => {
    navegouRef.current = true;
    onNavegar(id);
  };

  const categoria = tituloDaCategoria(conceito.categoria);
  const aprendido = isAprendido(conceito.id);
  const relacionados = conceito.relacionados.map((id) => conceitoPorId.get(id)).filter((item) => item !== undefined);
  const temAnalogia = Boolean(conceito.analogia);
  const temTecnico = Boolean(conceito.tecnico && (conceito.tecnico.texto.length || conceito.tecnico.codigo));
  const mostrarAbas = temAnalogia || temTecnico;

  const explicacao = (
    <div className="flex flex-col gap-4 text-base text-ink-soft">
      {conceito.explicacao.map((paragrafo, indice) => (
        <p key={indice}>{paragrafo}</p>
      ))}
    </div>
  );

  return (
    <SheetContent ref={conteudoRef} className="sm:max-w-lg">
      <SheetHeader className="gap-3 pr-10">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#catalogo">Catálogo</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>›</BreadcrumbSeparator>
            <BreadcrumbItem>{categoria}</BreadcrumbItem>
            <BreadcrumbSeparator>›</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>{conceito.titulo}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <SheetTitle ref={tituloRef} tabIndex={-1} className="outline-none">
          {conceito.titulo}
        </SheetTitle>
        <div className="flex flex-wrap gap-2">
          <Badge tone={NIVEL_TOM[conceito.nivel]}>{NIVEL_LABEL[conceito.nivel]}</Badge>
          <Badge appearance="outline">{categoria}</Badge>
        </div>
        <SheetDescription className="text-lead text-ink">{conceito.resumo}</SheetDescription>
      </SheetHeader>

      {mostrarAbas ? (
        <Tabs key={conceito.id} defaultValue="explicacao" className="gap-4">
          <TabsList aria-label="Formas de entender o conceito">
            <TabsTrigger value="explicacao">Explicação</TabsTrigger>
            {temAnalogia && <TabsTrigger value="analogia">Analogia</TabsTrigger>}
            {temTecnico && <TabsTrigger value="tecnico">Técnico</TabsTrigger>}
          </TabsList>
          <TabsContent value="explicacao">{explicacao}</TabsContent>
          {temAnalogia && (
            <TabsContent value="analogia">
              <p className="text-base text-ink-soft">{conceito.analogia}</p>
            </TabsContent>
          )}
          {temTecnico && conceito.tecnico && (
            <TabsContent value="tecnico" className="flex flex-col gap-4">
              {conceito.tecnico.texto.map((paragrafo, indice) => (
                <p key={indice} className="text-base text-ink-soft">
                  {paragrafo}
                </p>
              ))}
              {conceito.tecnico.codigo && (
                <figure className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <Badge appearance="outline">{LINGUAGEM[conceito.tecnico.codigo.lang]}</Badge>
                  </div>
                  <pre
                    tabIndex={0}
                    aria-label={`Código em ${LINGUAGEM[conceito.tecnico.codigo.lang]}`}
                    className="overflow-x-auto rounded-control border border-line bg-band p-4 font-mono text-mono-xs text-ink"
                  >
                    <code>{conceito.tecnico.codigo.src}</code>
                  </pre>
                  {conceito.tecnico.codigo.legenda && (
                    <figcaption>
                      <CodeComment>{conceito.tecnico.codigo.legenda}</CodeComment>
                    </figcaption>
                  )}
                </figure>
              )}
            </TabsContent>
          )}
        </Tabs>
      ) : (
        explicacao
      )}

      {conceito.pontosChave.length > 0 && (
        <section aria-labelledby={`${checkboxId}-pontos`} className="flex flex-col gap-3">
          <h3 id={`${checkboxId}-pontos`} className="font-mono text-mono-xs tracking-kicker text-ink-muted uppercase">
            Pontos-chave
          </h3>
          <ul className="flex flex-col gap-2">
            {conceito.pontosChave.map((ponto, indice) => (
              <li key={indice} className="flex gap-3 text-base text-ink-soft">
                <span aria-hidden="true" className="font-mono text-mono-sm text-accent-text">
                  {String(indice + 1).padStart(2, "0")}
                </span>
                <span>{ponto}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Separator />

      <DescriptionList
        columns={3}
        items={[
          { term: "Categoria", description: categoria },
          { term: "Nível", description: NIVEL_LABEL[conceito.nivel] },
          {
            term: "EIPs",
            description: conceito.eips?.length ? conceito.eips.map((numero) => `EIP-${numero}`).join(", ") : "—",
          },
        ]}
      />

      {relacionados.length > 0 && (
        <nav aria-label="Conceitos relacionados" className="flex flex-col gap-3">
          <p className="font-mono text-mono-xs tracking-kicker text-ink-muted uppercase">Relacionados</p>
          <ul className="flex flex-wrap gap-2">
            {relacionados.map((relacionado) => (
              <li key={relacionado.id}>
                <Button variant="secondary" size="sm" onClick={() => navegar(relacionado.id)}>
                  {relacionado.titulo}
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="mt-auto flex items-center gap-3 rounded-control border border-line bg-ground p-4">
        <Checkbox id={checkboxId} checked={aprendido} onCheckedChange={(valor) => alternar(conceito.id, valor === true)} />
        <Label htmlFor={checkboxId} className="cursor-pointer">
          Marquei como aprendido
        </Label>
      </div>
    </SheetContent>
  );
}
