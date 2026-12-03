"use client";

/**
 * "Vida de uma transação": stepper interativo que mostra uma etapa por vez,
 * do momento da assinatura até a finalidade. Navegação por botões Anterior/Próximo,
 * pelas setas ← → quando o foco está nos botões, ou clicando numa etapa já vista.
 */

import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodeComment } from "@/components/ui/code-comment";
import { Kbd } from "@/components/ui/kbd";
import { Stepper } from "@/components/ui/stepper";

type Etapa = {
  curto: string;
  titulo: string;
  texto: string[];
  numeros?: string[];
  codigo?: string;
  nota?: string;
};

const ETAPAS: Etapa[] = [
  {
    curto: "Assinar",
    titulo: "Criar e assinar",
    texto: [
      "A carteira monta a transação: destinatário, valor, dados, nonce, limite de gas e as taxas máximas que você aceita pagar.",
      "Depois ela assina tudo com a sua chave privada. A assinatura prova que foi você, sem revelar a chave.",
    ],
    codigo: "{ to, value, data, nonce, gasLimit, maxFeePerGas, maxPriorityFeePerGas, chainId }",
    nota: "o chainId impede que a assinatura seja reaproveitada em outra rede",
  },
  {
    curto: "Mempool",
    titulo: "Mempool",
    texto: [
      "A transação assinada chega a um nó, que confere assinatura, nonce e saldo e a repassa aos vizinhos pela rede P2P.",
      "Ela fica pendente no mempool, a sala de espera de cada nó, até ser escolhida para um bloco.",
    ],
    nota: "pendente não é confirmada: até entrar num bloco, nada mudou no estado",
  },
  {
    curto: "Proponente",
    titulo: "Escolha pelo proponente do slot",
    texto: [
      "A cada slot, um validador sorteado é o proponente e tem a vez de publicar o próximo bloco.",
      "Em geral entram primeiro as transações que pagam a maior priority fee; muitos proponentes recebem o bloco já montado por builders especializados.",
    ],
    numeros: ["1 slot = 12 s"],
  },
  {
    curto: "Execução",
    titulo: "Execução e inclusão no bloco",
    texto: [
      "A EVM executa a transação passo a passo, cobrando gas por operação, e atualiza saldos e storage.",
      "A base fee × gas usado é queimada, a gorjeta vai para o proponente e um recibo com status e logs fica registrado no bloco.",
    ],
    nota: "se o gas acabar, tudo é revertido, mas o gas consumido é cobrado",
  },
  {
    curto: "Atestações",
    titulo: "Atestações",
    texto: [
      "Comitês de validadores atestam o bloco: cada voto diz que ele é válido e está na cabeça da cadeia que o validador enxerga.",
      "Esses votos alimentam a escolha de fork (LMD-GHOST) e tornam uma reorganização cada vez menos provável.",
    ],
    nota: "cada validador ativo atesta uma vez por época",
  },
  {
    curto: "Finalidade",
    titulo: "Finalidade",
    texto: [
      "Quando os checkpoints de duas épocas seguidas recebem votos de 2/3 do stake, o bloco é finalizado (Casper FFG).",
      "Reverter um bloco final exigiria que validadores com pelo menos 1/3 do ETH em stake fossem punidos, então ele é tratado como irreversível.",
    ],
    numeros: ["1 época = 32 slots ≈ 6,4 min", "finalidade ≈ 2 épocas ≈ 12,8 min"],
  },
];

export function VidaDeUmaTransacao() {
  const [atual, setAtual] = useState(0);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const ids = useId();
  const etapa = ETAPAS[atual]!;
  const ultima = atual === ETAPAS.length - 1;

  function irPara(indice: number, focarTitulo = false) {
    setAtual(Math.min(Math.max(indice, 0), ETAPAS.length - 1));
    if (focarTitulo) requestAnimationFrame(() => tituloRef.current?.focus());
  }

  function aoTeclar(evento: KeyboardEvent<HTMLDivElement>) {
    if (evento.key === "ArrowRight") {
      evento.preventDefault();
      irPara(atual + 1);
    } else if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      irPara(atual - 1);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <Stepper
        aria-label="Etapas da vida de uma transação"
        steps={ETAPAS.map((item) => ({ title: item.curto }))}
        current={atual}
        onStepChange={(indice) => irPara(indice, true)}
      />

      <Card aria-labelledby={`${ids}-titulo`} role="region" className="gap-5">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-mono-xs tracking-kicker text-ink-muted uppercase">
            Etapa {atual + 1} de {ETAPAS.length}
          </p>
          <h3 ref={tituloRef} id={`${ids}-titulo`} tabIndex={-1} aria-live="polite" className="font-display text-display-sm font-extrabold outline-none">
            {etapa.titulo}
          </h3>
        </div>

        <div className="flex max-w-measure flex-col gap-3 text-base text-ink-soft">
          {etapa.texto.map((frase, indice) => (
            <p key={indice}>{frase}</p>
          ))}
        </div>

        {(etapa.codigo || etapa.numeros || etapa.nota) && (
          <div className="flex flex-col gap-3">
            {etapa.codigo && (
              <pre tabIndex={0} aria-label="Campos da transação" className="overflow-x-auto rounded-control border border-line bg-band p-3 font-mono text-mono-xs text-ink">
                <code>{etapa.codigo}</code>
              </pre>
            )}
            {etapa.numeros && (
              <ul aria-label="Em números" className="flex flex-wrap gap-2">
                {etapa.numeros.map((numero) => (
                  <li key={numero}>
                    <Badge appearance="outline">{numero}</Badge>
                  </li>
                ))}
              </ul>
            )}
            {etapa.nota && <CodeComment>{etapa.nota}</CodeComment>}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div role="group" aria-label="Navegar entre etapas" className="flex gap-2" onKeyDown={aoTeclar}>
            <Button variant="secondary" disabled={atual === 0} onClick={() => irPara(atual - 1)}>
              <ArrowLeft aria-hidden="true" />
              Anterior
            </Button>
            {ultima ? (
              <Button onClick={() => irPara(0, true)}>
                <RotateCcw aria-hidden="true" />
                Recomeçar
              </Button>
            ) : (
              <Button onClick={() => irPara(atual + 1)}>
                Próximo
                <ArrowRight aria-hidden="true" />
              </Button>
            )}
          </div>
          <Dica>
            Use <Kbd>←</Kbd> <Kbd>→</Kbd> nos botões
          </Dica>
        </div>
      </Card>
    </div>
  );
}

function Dica({ children }: { children: ReactNode }) {
  return <p className="hidden items-center gap-1 font-mono text-mono-xs text-ink-muted sm:flex">{children}</p>;
}
