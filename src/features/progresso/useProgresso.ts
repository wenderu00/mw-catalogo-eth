"use client";

/**
 * Progresso de estudo guardado no localStorage ("eth-catalogo-aprendidos": string[] de ids).
 *
 * Usa useSyncExternalStore: no servidor (e na hidratação do export estático) o snapshot é
 * sempre a lista vazia, e o valor real entra logo depois, sem hydration mismatch.
 * Todas as instâncias do hook na página (e outras abas, via evento "storage") ficam em sincronia.
 */

import { useCallback, useSyncExternalStore } from "react";

export const CHAVE_PROGRESSO = "eth-catalogo-aprendidos";

const VAZIO: readonly string[] = Object.freeze([]);
const ouvintes = new Set<() => void>();

let cacheBruto: string | null | undefined;
let cacheValor: readonly string[] = VAZIO;

function lerBruto(): string | null {
  try {
    return window.localStorage.getItem(CHAVE_PROGRESSO);
  } catch {
    return null;
  }
}

function ler(): readonly string[] {
  const bruto = lerBruto();
  if (bruto === cacheBruto) return cacheValor;
  cacheBruto = bruto;
  try {
    const dados: unknown = bruto ? JSON.parse(bruto) : [];
    cacheValor = Array.isArray(dados) ? dados.filter((item): item is string => typeof item === "string") : VAZIO;
  } catch {
    cacheValor = VAZIO;
  }
  return cacheValor;
}

function gravar(ids: readonly string[]) {
  try {
    if (ids.length) window.localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(ids));
    else window.localStorage.removeItem(CHAVE_PROGRESSO);
  } catch {
    // Sem armazenamento disponível (modo privado, cota): o progresso só não persiste.
  }
  ouvintes.forEach((ouvinte) => ouvinte());
}

function assinar(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  const aoMudarStorage = (evento: StorageEvent) => {
    if (evento.key === CHAVE_PROGRESSO || evento.key === null) ouvinte();
  };
  window.addEventListener("storage", aoMudarStorage);
  return () => {
    ouvintes.delete(ouvinte);
    window.removeEventListener("storage", aoMudarStorage);
  };
}

const snapshotServidor = () => VAZIO;

const assinarNada = () => () => {};

/** true depois da hidratação; false no servidor e no primeiro render do cliente. */
export function useHidratado() {
  return useSyncExternalStore(
    assinarNada,
    () => true,
    () => false,
  );
}

export function useProgresso() {
  const aprendidos = useSyncExternalStore(assinar, ler, snapshotServidor);

  const isAprendido = useCallback((id: string) => aprendidos.includes(id), [aprendidos]);

  const marcar = useCallback((id: string) => {
    const atual = ler();
    if (!atual.includes(id)) gravar([...atual, id]);
  }, []);

  const desmarcar = useCallback((id: string) => {
    const atual = ler();
    if (atual.includes(id)) gravar(atual.filter((item) => item !== id));
  }, []);

  const alternar = useCallback((id: string, aprendido?: boolean) => {
    const atual = ler();
    const marcarAgora = aprendido ?? !atual.includes(id);
    if (marcarAgora) {
      if (!atual.includes(id)) gravar([...atual, id]);
    } else if (atual.includes(id)) {
      gravar(atual.filter((item) => item !== id));
    }
  }, []);

  const limpar = useCallback(() => gravar([]), []);

  return { aprendidos, isAprendido, marcar, desmarcar, alternar, limpar };
}
