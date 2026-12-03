"use client";

import { CircleCheck, CircleX, RotateCcw } from "lucide-react";
import { useId, useState } from "react";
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
import { RadioGroup, RadioGroupOption } from "@/components/ui/radio-group";
import { toast } from "@/components/ui/toast";
import { quiz } from "@/content/quiz";
import { cn } from "@/lib/utils";

const total = quiz.length;

function mensagemFinal(acertos: number) {
  const taxa = acertos / total;
  if (taxa === 1) return "Gabaritou! Você domina os conceitos essenciais do Ethereum.";
  if (taxa >= 0.7) return "Muito bom! Revise as explicações das perguntas que errou.";
  if (taxa >= 0.4) return "Bom começo. Vale reler o catálogo e tentar de novo.";
  return "Que tal explorar o catálogo e o glossário antes de tentar outra vez?";
}

function Recomecar({ onConfirm, variant }: { onConfirm: () => void; variant: "primary" | "ghost" }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant={variant} size={variant === "ghost" ? "sm" : "md"}>
          <RotateCcw aria-hidden="true" />
          Recomeçar
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Recomeçar o quiz?</AlertDialogTitle>
          <AlertDialogDescription>Suas respostas e o placar atual serão apagados.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction variant="primary" onClick={onConfirm}>
            Recomeçar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function Quiz() {
  const tituloId = useId();
  const [indice, setIndice] = useState(0);
  const [escolha, setEscolha] = useState("");
  const [respondida, setRespondida] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [terminou, setTerminou] = useState(false);

  const pergunta = quiz[indice];
  const correta = respondida && Number(escolha) === pergunta.correta;
  const concluidas = indice + (respondida ? 1 : 0);

  function responder() {
    if (escolha === "" || respondida) return;
    const acertou = Number(escolha) === pergunta.correta;
    setRespondida(true);
    if (acertou) {
      setAcertos((valor) => valor + 1);
      toast({ title: "Resposta correta!", tone: "success", duration: 3000 });
    } else {
      toast({ title: "Resposta incorreta", description: `A certa era: ${pergunta.opcoes[pergunta.correta]}`, tone: "danger", duration: 4000 });
    }
  }

  function proxima() {
    if (indice + 1 >= total) {
      setTerminou(true);
      return;
    }
    setIndice((valor) => valor + 1);
    setEscolha("");
    setRespondida(false);
  }

  function recomecar() {
    setIndice(0);
    setEscolha("");
    setRespondida(false);
    setAcertos(0);
    setTerminou(false);
  }

  if (terminou) {
    return (
      <div className="flex max-w-2xl flex-col gap-6 rounded-card border border-line bg-surface p-6">
        <Progress value={total} max={total} label="Quiz concluído" showValue valueText={`${total} de ${total}`} />
        <div role="status" className="flex flex-col gap-2">
          <span className="font-mono text-mono-xs text-ink-muted">Placar final</span>
          <span className="font-display text-display-md font-extrabold text-ink">
            {acertos} de {total}
          </span>
          <p className="text-ink-soft">{mensagemFinal(acertos)}</p>
        </div>
        <div>
          <Recomecar onConfirm={recomecar} variant="primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex max-w-2xl flex-col gap-6 rounded-card border border-line bg-surface p-6">
      <div className="flex flex-col gap-3">
        <Progress value={concluidas} max={total} label={`Pergunta ${indice + 1} de ${total}`} showValue valueText={`${acertos} acerto${acertos === 1 ? "" : "s"}`} />
      </div>

      <fieldset className="flex flex-col gap-4">
        <legend id={tituloId} className="mb-4 font-display text-display-sm font-extrabold text-ink">
          {pergunta.pergunta}
        </legend>
        <RadioGroup key={pergunta.id} aria-labelledby={tituloId} value={escolha} onValueChange={setEscolha} disabled={respondida}>
          {pergunta.opcoes.map((opcao, i) => (
            <RadioGroupOption key={opcao} value={String(i)} label={opcao} />
          ))}
        </RadioGroup>
      </fieldset>

      {respondida && (
        <div
          role="status"
          className={cn("flex gap-3 rounded-control border p-4", correta ? "border-success-text bg-success-soft" : "border-danger-text bg-danger-soft")}
        >
          {correta ? (
            <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-success-text" />
          ) : (
            <CircleX aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger-text" />
          )}
          <div className="flex flex-col gap-1">
            <span className="font-medium text-ink">{correta ? "Correto!" : `Incorreto. A resposta certa é: ${pergunta.opcoes[pergunta.correta]}`}</span>
            <p className="text-sm text-ink-soft">{pergunta.explicacao}</p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        {respondida ? (
          <Button onClick={proxima}>{indice + 1 >= total ? "Ver placar" : "Próxima"}</Button>
        ) : (
          <Button onClick={responder} disabled={escolha === ""}>
            Responder
          </Button>
        )}
        {(indice > 0 || respondida) && <Recomecar onConfirm={recomecar} variant="ghost" />}
      </div>
    </div>
  );
}
