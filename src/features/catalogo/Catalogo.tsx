"use client";

/**
 * Catálogo de conceitos: filtros (categoria, nível, tags, texto), grid de cards
 * paginado e painel de detalhe (ConceitoSheet).
 *
 * Como abrir um conceito de fora deste componente:
 *  - Link/hash: navegar para `#conceito-<id>` (ex.: <a href="#conceito-gas">) abre o painel.
 *    O conceito aberto fica refletido no hash, então o endereço pode ser compartilhado.
 *  - Evento: `window.dispatchEvent(new CustomEvent("abrir-conceito", { detail: id }))`
 *    (use a constante EVENTO_ABRIR_CONCEITO e o helper abrirConceito(id) exportados aqui).
 *  Fechar o painel limpa o hash (via history.replaceState, sem rolar a página).
 */

import { CircleCheck, SearchX } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { categorias, conceitoPorId, conceitos, NIVEL_LABEL, NIVEL_VALOR, type CategoriaId, type Conceito, type Nivel } from "@/content";
import { normalizeSearch } from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { IconTile } from "@/components/ui/icon-tile";
import { Label } from "@/components/ui/label";
import { Meter } from "@/components/ui/meter";
import { MultiSelect } from "@/components/ui/multi-select";
import { Pagination } from "@/components/ui/pagination";
import { SearchInput } from "@/components/ui/search-input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useProgresso } from "@/features/progresso/useProgresso";
import { prefersReducedMotion } from "@/lib/mw-tokens";
import { CATEGORIA_ICONE, ConceitoSheet, corDaCategoria, NIVEL_TOM, tituloDaCategoria } from "./ConceitoSheet";

export const EVENTO_ABRIR_CONCEITO = "abrir-conceito";
const PREFIXO_HASH = "#conceito-";
const EVENTO_HASH_INTERNO = "catalogo:hash";
const POR_PAGINA = 12;

/** Abre um conceito no catálogo (o componente <Catalogo /> precisa estar montado). */
export function abrirConceito(id: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENTO_ABRIR_CONCEITO, { detail: id }));
}

function definirConceitoNoHash(id: string | null) {
  const { pathname, search } = window.location;
  const url = id ? `${pathname}${search}${PREFIXO_HASH}${id}` : `${pathname}${search}`;
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(EVENTO_HASH_INTERNO));
}

function assinarHash(ouvinte: () => void) {
  window.addEventListener("hashchange", ouvinte);
  window.addEventListener(EVENTO_HASH_INTERNO, ouvinte);
  return () => {
    window.removeEventListener("hashchange", ouvinte);
    window.removeEventListener(EVENTO_HASH_INTERNO, ouvinte);
  };
}

function conceitoDoHash() {
  const hash = window.location.hash;
  if (!hash.startsWith(PREFIXO_HASH)) return null;
  const id = decodeURIComponent(hash.slice(PREFIXO_HASH.length));
  return conceitoPorId.has(id) ? id : null;
}

type FiltroCategoria = "todos" | CategoriaId;
type FiltroNivel = "todos" | Nivel;

const NIVEIS: Nivel[] = ["iniciante", "intermediario", "avancado"];

const TODAS_AS_TAGS = Array.from(new Set(conceitos.flatMap((conceito) => conceito.tags)))
  .sort((a, b) => a.localeCompare(b, "pt-BR"))
  .map((tag) => ({ value: tag, label: tag }));

const TEXTO_BUSCA = new Map(
  conceitos.map((conceito) => [conceito.id, normalizeSearch([conceito.titulo, conceito.resumo, ...conceito.tags].join(" "))]),
);

const ABAS: { valor: FiltroCategoria; titulo: string; descricao: string; total: number }[] = [
  { valor: "todos", titulo: "Todos", descricao: "Todos os conceitos do catálogo, do básico ao avançado.", total: conceitos.length },
  ...categorias.map((categoria) => ({
    valor: categoria.id,
    titulo: categoria.titulo,
    descricao: categoria.descricao,
    total: conceitos.filter((conceito) => conceito.categoria === categoria.id).length,
  })),
];

export function Catalogo() {
  const [categoria, setCategoria] = useState<FiltroCategoria>("todos");
  const [nivel, setNivel] = useState<FiltroNivel>("todos");
  const [tags, setTags] = useState<string[]>([]);
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);
  const ids = useId();
  const { aprendidos } = useProgresso();

  const conceitoAberto = useSyncExternalStore(assinarHash, conceitoDoHash, () => null);

  useEffect(() => {
    function aoAbrir(evento: Event) {
      const id = (evento as CustomEvent<unknown>).detail;
      if (typeof id === "string" && conceitoPorId.has(id)) definirConceitoNoHash(id);
    }
    window.addEventListener(EVENTO_ABRIR_CONCEITO, aoAbrir);
    return () => window.removeEventListener(EVENTO_ABRIR_CONCEITO, aoAbrir);
  }, []);

  const filtrados = useMemo(() => {
    const termos = normalizeSearch(busca).split(/\s+/).filter(Boolean);
    return conceitos.filter((conceito) => {
      if (categoria !== "todos" && conceito.categoria !== categoria) return false;
      if (nivel !== "todos" && conceito.nivel !== nivel) return false;
      if (tags.length && !tags.some((tag) => conceito.tags.includes(tag))) return false;
      if (termos.length) {
        const texto = TEXTO_BUSCA.get(conceito.id) ?? "";
        if (!termos.every((termo) => texto.includes(termo))) return false;
      }
      return true;
    });
  }, [categoria, nivel, tags, busca]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const visiveis = filtrados.slice((paginaAtual - 1) * POR_PAGINA, paginaAtual * POR_PAGINA);
  const temFiltros = nivel !== "todos" || tags.length > 0 || busca.trim() !== "" || categoria !== "todos";

  function limparFiltros() {
    setCategoria("todos");
    setNivel("todos");
    setTags([]);
    setBusca("");
    setPagina(1);
  }

  function mudarPagina(proxima: number) {
    setPagina(proxima);
    gridRef.current?.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  const resultado = (
    <div className="flex flex-col gap-6">
      <p role="status" className="font-mono text-mono-xs text-ink-muted">
        {filtrados.length === 1 ? "1 conceito encontrado" : `${filtrados.length} conceitos encontrados`}
        {totalPaginas > 1 && ` · página ${paginaAtual} de ${totalPaginas}`}
      </p>
      {filtrados.length === 0 ? (
        <EmptyState
          decorated
          headingLevel="h3"
          icon={<SearchX aria-hidden="true" />}
          comment="0 resultados"
          title="Nenhum conceito encontrado"
          description="Tente outra palavra, outro nível ou remova algumas tags."
          actions={
            <Button variant="secondary" onClick={limparFiltros}>
              Limpar filtros
            </Button>
          }
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((conceito) => (
            <li key={conceito.id} className="flex">
              <CartaoConceito
                conceito={conceito}
                aprendido={aprendidos.includes(conceito.id)}
                mostrarCategoria={categoria === "todos"}
                onAbrir={() => definirConceitoNoHash(conceito.id)}
              />
            </li>
          ))}
        </ul>
      )}
      {totalPaginas > 1 && <Pagination page={paginaAtual} pageCount={totalPaginas} onPageChange={mudarPagina} className="justify-center" />}
    </div>
  );

  return (
    <div ref={gridRef} className="flex scroll-mt-20 flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${ids}-busca`}>Buscar no catálogo</Label>
          <SearchInput
            id={`${ids}-busca`}
            placeholder="Ex.: gas, rollup, assinatura"
            value={busca}
            onValueChange={(valor) => {
              setBusca(valor);
              setPagina(1);
            }}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${ids}-tags`}>Tags</Label>
          <MultiSelect
            id={`${ids}-tags`}
            options={TODAS_AS_TAGS}
            value={tags}
            onValueChange={(valor) => {
              setTags(valor);
              setPagina(1);
            }}
            placeholder="Todas as tags"
            addLabel="Adicionar tag"
            searchPlaceholder="Buscar tag"
            emptyText="Nenhuma tag encontrada"
            listLabel="Tags"
            removeLabel={(tag) => `Remover tag ${tag}`}
          />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-1">
          <span id={`${ids}-nivel`} className="text-sm leading-none font-medium text-ink">
            Nível
          </span>
          <ToggleGroup
            type="single"
            aria-label="Filtrar por nível"
            aria-labelledby={`${ids}-nivel`}
            value={nivel}
            onValueChange={(valor) => {
              if (!valor) return;
              setNivel(valor as FiltroNivel);
              setPagina(1);
            }}
            className="max-w-full overflow-x-auto"
          >
            <ToggleGroupItem value="todos">Todos</ToggleGroupItem>
            {NIVEIS.map((item) => (
              <ToggleGroupItem key={item} value={item}>
                {NIVEL_LABEL[item]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </div>

      <Tabs
        value={categoria}
        onValueChange={(valor) => {
          setCategoria(valor as FiltroCategoria);
          setPagina(1);
        }}
      >
        <TabsList aria-label="Categorias">
          {ABAS.map((aba) => (
            <TabsTrigger key={aba.valor} value={aba.valor}>
              {aba.titulo}
              <span className="text-ink-muted">
                <span className="sr-only">, </span>
                {aba.total}
                <span className="sr-only"> conceitos</span>
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
        {ABAS.map((aba) => (
          <TabsContent key={aba.valor} value={aba.valor} className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-measure text-base text-ink-soft">{aba.descricao}</p>
              {temFiltros && (
                <Button variant="ghost" size="sm" onClick={limparFiltros}>
                  Limpar filtros
                </Button>
              )}
            </div>
            {resultado}
          </TabsContent>
        ))}
      </Tabs>

      <ConceitoSheet
        conceitoId={conceitoAberto}
        onOpenChange={(aberto) => {
          if (!aberto) definirConceitoNoHash(null);
        }}
        onNavegar={(id) => definirConceitoNoHash(id)}
      />
    </div>
  );
}

function CartaoConceito({
  conceito,
  aprendido,
  mostrarCategoria,
  onAbrir,
}: {
  conceito: Conceito;
  aprendido: boolean;
  mostrarCategoria: boolean;
  onAbrir: () => void;
}) {
  const Icone = CATEGORIA_ICONE[conceito.categoria];
  return (
    <Card interactive className="w-full gap-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <IconTile category={corDaCategoria(conceito.categoria)}>
          <Icone />
        </IconTile>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {aprendido && (
            <Badge tone="accent">
              <CircleCheck aria-hidden="true" />
              Aprendido
            </Badge>
          )}
          <Badge tone={NIVEL_TOM[conceito.nivel]}>{NIVEL_LABEL[conceito.nivel]}</Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        {mostrarCategoria && <p className="font-mono text-mono-xs text-ink-muted">{tituloDaCategoria(conceito.categoria)}</p>}
        <CardTitle>
          <CardAction onClick={onAbrir} aria-haspopup="dialog">
            {conceito.titulo}
          </CardAction>
        </CardTitle>
        <CardDescription>{conceito.resumo}</CardDescription>
      </div>
      <Meter size="sm" label="Complexidade" value={NIVEL_VALOR[conceito.nivel]} max={3} />
    </Card>
  );
}
