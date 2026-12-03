"use client";

/**
 * Resumo do progresso de estudo: barra + "X de N conceitos aprendidos" e botão
 * "Zerar" com confirmação. Mostra skeleton até hidratar (o progresso vem do
 * localStorage). O contêiner já tem data-tour="progresso" (alvo do TourInicial).
 */

import { useId } from "react";
import { conceitoPorId, conceitos } from "@/content";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useHidratado, useProgresso } from "@/features/progresso/useProgresso";

export function ProgressoResumo() {
  const hidratado = useHidratado();
  const { aprendidos, limpar } = useProgresso();
  const rotuloId = useId();
  const total = conceitos.length;
  const feitos = aprendidos.filter((id) => conceitoPorId.has(id)).length;
  const texto = `${feitos} de ${total} ${total === 1 ? "conceito aprendido" : "conceitos aprendidos"}`;

  return (
    <div data-tour="progresso" className="flex w-full flex-col gap-3 rounded-card border border-line bg-surface p-4 sm:flex-row sm:items-center sm:gap-4">
      {hidratado ? (
        <>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <p id={rotuloId} className="font-mono text-mono-xs text-ink-soft">
              {texto}
            </p>
            <Progress value={feitos} max={Math.max(total, 1)} size="sm" aria-labelledby={rotuloId} valueText={texto} />
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" disabled={feitos === 0} className="self-start sm:self-auto">
                Zerar
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>Zerar o progresso?</AlertDialogTitle>
                <AlertDialogDescription>
                  Os {feitos} conceitos marcados como aprendidos voltam a ficar desmarcados neste navegador. Não dá para desfazer.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={limpar}>Zerar progresso</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      ) : (
        <div role="status" aria-label="Carregando progresso" className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3.5 w-40" />
            <Skeleton className="h-1.5 w-full" />
          </div>
          <Skeleton className="h-9 w-16" />
        </div>
      )}
    </div>
  );
}
