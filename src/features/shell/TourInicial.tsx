"use client";

/**
 * Tour de primeira visita. Fica salvo em localStorage ("eth-catalogo-tour-visto")
 * quando a pessoa conclui ou pula.
 *
 * Alvos esperados na página (atributo data-tour):
 *  - data-tour="busca"     → botão da busca global (o <BuscaGlobal /> já coloca)
 *  - data-tour="catalogo"  → seção/área do catálogo
 *  - data-tour="progresso" → resumo de progresso (o <ProgressoResumo /> já coloca)
 *  - data-tour="tema"      → botão de alternar tema
 * Alvos ausentes não quebram o tour: o passo aparece centralizado.
 *
 * Para reabrir o tour (ex.: botão "Ver tour de novo"), chame reabrirTour().
 */

import { useSyncExternalStore } from "react";
import { Tour, type TourStep } from "@/components/ui/tour";

export const CHAVE_TOUR = "eth-catalogo-tour-visto";
const EVENTO_TOUR = "catalogo:tour";

const PASSOS: TourStep[] = [
  {
    target: '[data-tour="busca"]',
    title: "Busque qualquer coisa",
    content: "Encontre um conceito ou pule para uma seção. Atalho: Ctrl + K (⌘ + K no Mac).",
    placement: "bottom",
  },
  {
    target: '[data-tour="catalogo"]',
    title: "Explore o catálogo",
    content: "Filtre por categoria, nível ou tag. Clique num card para ver explicação, analogia e detalhes técnicos.",
    placement: "bottom",
  },
  {
    target: '[data-tour="progresso"]',
    title: "Acompanhe seu progresso",
    content: "Marque os conceitos que já aprendeu. Tudo fica salvo só neste navegador.",
    placement: "bottom",
  },
  {
    target: '[data-tour="tema"]',
    title: "Claro ou escuro",
    content: "Troque o tema quando quiser. Bons estudos!",
    placement: "bottom",
  },
];

function lerVisto() {
  try {
    return window.localStorage.getItem(CHAVE_TOUR) === "1";
  } catch {
    return true;
  }
}

function gravarVisto(visto: boolean) {
  try {
    if (visto) window.localStorage.setItem(CHAVE_TOUR, "1");
    else window.localStorage.removeItem(CHAVE_TOUR);
  } catch {
    // Sem armazenamento: o tour só não lembra que já foi visto.
  }
  window.dispatchEvent(new Event(EVENTO_TOUR));
}

function assinar(ouvinte: () => void) {
  window.addEventListener(EVENTO_TOUR, ouvinte);
  window.addEventListener("storage", ouvinte);
  return () => {
    window.removeEventListener(EVENTO_TOUR, ouvinte);
    window.removeEventListener("storage", ouvinte);
  };
}

/** Mostra o tour de novo (limpa a marca de "visto"). */
export function reabrirTour() {
  gravarVisto(false);
}

/**
 * O Tour é modal (trava a rolagem e ignora cliques fora). Se o alvo de um passo
 * estiver escondido (ex.: seletor de tema no celular) ou for mais alto que a
 * tela, o balão pode ficar fora da área visível e a pessoa fica presa.
 * Nesses casos o passo vira "center", sempre visível.
 */
function alvoUtilizavel(seletor: TourStep["target"]) {
  if (typeof seletor !== "string") return false;
  const el = document.querySelector<HTMLElement>(seletor);
  if (!el) return false;
  const r = el.getBoundingClientRect();
  if (r.width === 0 || r.height === 0) return false;
  return r.height <= window.innerHeight * 0.5;
}

function prepararPassos(): TourStep[] {
  return PASSOS.map((passo) =>
    alvoUtilizavel(passo.target) ? passo : { ...passo, target: undefined, placement: "center" as const },
  );
}

export function TourInicial() {
  // No servidor e na hidratação conta como "visto": o tour só aparece depois, no cliente.
  const visto = useSyncExternalStore(assinar, lerVisto, () => true);
  // Só roda no cliente: quando visto === false o DOM já existe.
  const passos = visto ? PASSOS : prepararPassos();

  return (
    <Tour
      steps={passos}
      open={!visto}
      onOpenChange={(aberto) => {
        if (!aberto) gravarVisto(true);
      }}
      labels={{ dialog: "Tour pelo catálogo", next: "Próximo", finish: "Começar" }}
    />
  );
}
