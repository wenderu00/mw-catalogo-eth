"use client";

/**
 * Busca global (paleta de comandos): abre com Ctrl/⌘ + K ou pelo botão.
 * Lista as seções da página e os conceitos agrupados por categoria.
 * Escolher um conceito rola até #catalogo e dispara o evento "abrir-conceito",
 * que o <Catalogo /> escuta para abrir o painel de detalhe.
 *
 * O botão já tem data-tour="busca" (alvo do TourInicial).
 */

import { Hash } from "lucide-react";
import { Fragment, useState } from "react";
import { categorias, conceitos, NIVEL_LABEL } from "@/content";
import { CommandGroup, CommandSeparator, CommandShortcut } from "@/components/ui/command";
import { CommandPalette, CommandPaletteItem, CommandPaletteTrigger } from "@/components/ui/command-palette";
import { abrirConceito } from "@/features/catalogo/Catalogo";
import { CATEGORIA_ICONE } from "@/features/catalogo/ConceitoSheet";
import { prefersReducedMotion } from "@/lib/mw-tokens";

const SECOES = [
  { id: "catalogo", titulo: "Catálogo de conceitos" },
  { id: "transacao", titulo: "Vida de uma transação" },
  { id: "gas-lab", titulo: "Laboratório de gas" },
  { id: "historia", titulo: "História do Ethereum" },
  { id: "roadmap", titulo: "Roadmap" },
  { id: "eips", titulo: "EIPs essenciais" },
  { id: "glossario", titulo: "Glossário" },
  { id: "quiz", titulo: "Quiz" },
];

const GRUPOS = categorias
  .map((categoria) => ({ categoria, itens: conceitos.filter((conceito) => conceito.categoria === categoria.id) }))
  .filter((grupo) => grupo.itens.length > 0);

function irParaSecao(id: string) {
  // Espera a paleta fechar (libera o scroll lock). Atribuir o hash rola até a seção
  // e move o ponto de partida do foco para ela.
  window.setTimeout(() => {
    if (window.location.hash === `#${id}`) {
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    } else {
      window.location.hash = id;
    }
  }, 0);
}

export function BuscaGlobal() {
  const [aberta, setAberta] = useState(false);

  function escolherConceito(id: string) {
    // Espera a paleta fechar (e devolver o foco) antes de abrir o painel do conceito.
    window.setTimeout(() => {
      // Rolagem instantânea: o painel aplica scroll lock e interromperia uma rolagem suave.
      document.getElementById("catalogo")?.scrollIntoView({ block: "start" });
      abrirConceito(id);
    }, 0);
  }

  return (
    <CommandPalette
      open={aberta}
      onOpenChange={setAberta}
      title="Buscar no catálogo"
      placeholder="Busque um conceito ou uma seção"
      emptyText="Nada encontrado"
      listLabel="Conceitos e seções"
      trigger={<CommandPaletteTrigger data-tour="busca" label="Buscar conceitos" />}
    >
      <CommandGroup heading="Seções">
        {SECOES.map((secao) => (
          <CommandPaletteItem key={secao.id} value={`secao ${secao.titulo}`} keywords={[secao.id]} onSelect={() => irParaSecao(secao.id)}>
            <Hash aria-hidden="true" className="text-ink-muted" />
            {secao.titulo}
          </CommandPaletteItem>
        ))}
      </CommandGroup>
      {GRUPOS.map(({ categoria, itens }) => {
        const Icone = CATEGORIA_ICONE[categoria.id];
        return (
          <Fragment key={categoria.id}>
            <CommandSeparator />
            <CommandGroup heading={categoria.titulo}>
              {itens.map((conceito) => (
                <CommandPaletteItem
                  key={conceito.id}
                  value={`conceito ${conceito.id}`}
                  keywords={[conceito.titulo, categoria.titulo, ...conceito.tags]}
                  onSelect={() => escolherConceito(conceito.id)}
                >
                  <Icone aria-hidden="true" className="text-ink-muted" />
                  <span className="truncate">{conceito.titulo}</span>
                  <CommandShortcut>{NIVEL_LABEL[conceito.nivel]}</CommandShortcut>
                </CommandPaletteItem>
              ))}
            </CommandGroup>
          </Fragment>
        );
      })}
    </CommandPalette>
  );
}
