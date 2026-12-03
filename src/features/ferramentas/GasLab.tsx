"use client";

/**
 * Laboratório de gas: calculadora de custo de transação (EIP-1559) e conversor
 * wei ↔ gwei ↔ ether. Toda a aritmética é feita em wei com BigInt para não
 * perder precisão; nenhum preço em moeda fiduciária é exibido.
 */

import { useId, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { NumberInput } from "@/components/ui/number-input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { StatCard } from "@/components/ui/stat-card";

/* ---------- aritmética de unidades (BigInt, sem literais `n` por causa do target ES2017) ---------- */

const ZERO = BigInt(0);
const DEZ = BigInt(10);
const GWEI_EM_WEI = DEZ ** BigInt(9);

/** Converte um número decimal "seguro" (ex.: gwei com até 9 casas) em wei. */
function gweiParaWei(gwei: number): bigint {
  const [inteiro = "0", fracao = ""] = gwei.toFixed(9).split(".");
  return BigInt(inteiro) * GWEI_EM_WEI + BigInt(fracao.padEnd(9, "0").slice(0, 9));
}

function agrupar(inteiro: string) {
  return inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * Formata `valor / 10^casas` como texto pt-BR, sem arredondar além de `maxFracao`.
 * `agrupado` insere separador de milhar.
 */
function formatarUnidades(valor: bigint, casas: number, { maxFracao = casas, agrupado = true } = {}) {
  const negativo = valor < ZERO;
  const absoluto = negativo ? -valor : valor;
  const base = DEZ ** BigInt(casas);
  const inteiro = (absoluto / base).toString();
  let fracao = casas > 0 ? (absoluto % base).toString().padStart(casas, "0").slice(0, maxFracao) : "";
  fracao = fracao.replace(/0+$/, "");
  const parteInteira = agrupado ? agrupar(inteiro) : inteiro;
  return `${negativo ? "-" : ""}${parteInteira}${fracao ? `,${fracao}` : ""}`;
}

/**
 * Lê um decimal digitado (aceita "1,5", "1.5" e "1.234,5") e devolve o valor em
 * unidades de 10^-casas. Retorna null se for inválido ou tiver casas demais.
 */
function lerUnidades(texto: string, casas: number): bigint | null {
  const limpo = texto.trim().replace(/\s/g, "");
  if (!limpo) return null;
  const normalizado = limpo.includes(",") ? limpo.replace(/\./g, "").replace(",", ".") : limpo;
  const partes = /^(\d*)(?:\.(\d*))?$/.exec(normalizado);
  if (!partes) return null;
  const [, inteiro = "", fracao = ""] = partes;
  if (!inteiro && !fracao) return null;
  if (fracao.length > casas) return null;
  return BigInt(inteiro || "0") * DEZ ** BigInt(casas) + BigInt((fracao.padEnd(casas, "0") || "0"));
}

/* ---------- calculadora ---------- */

const PRESETS = [
  { id: "eth", rotulo: "Transferência de ETH", gas: 21_000 },
  { id: "erc20", rotulo: "Transferência ERC-20", gas: 65_000 },
  { id: "swap", rotulo: "Swap em AMM", gas: 150_000 },
  { id: "deploy", rotulo: "Deploy de contrato simples", gas: 1_000_000 },
] as const;

const PERSONALIZADO = "personalizado";
const GAS_MINIMO = 21_000;
/** Teto de gas por transação (2^24) introduzido pela EIP-7825. */
const GAS_MAXIMO = 16_777_216;
const BASE_MAX = 200;
const PRIORIDADE_MAX = 20;

const numeroPtBr = new Intl.NumberFormat("pt-BR");
const gweiPtBr = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

function Calculadora() {
  const [preset, setPreset] = useState<string>("eth");
  const [gas, setGas] = useState<number | null>(21_000);
  const [baseFee, setBaseFee] = useState<number | null>(5);
  const [prioridade, setPrioridade] = useState<number | null>(1);

  const gasUsado = BigInt(Math.round(Math.min(Math.max(gas ?? 0, 0), GAS_MAXIMO)));
  const queimadoWei = gasUsado * gweiParaWei(Math.max(baseFee ?? 0, 0));
  const gorjetaWei = gasUsado * gweiParaWei(Math.max(prioridade ?? 0, 0));
  const totalWei = queimadoWei + gorjetaWei;
  const percentualQueimado = totalWei > ZERO ? Number((queimadoWei * BigInt(10_000)) / totalWei) / 100 : 0;

  const eth = (wei: bigint) => `${formatarUnidades(wei, 18, { maxFracao: 9 }) || "0"} ETH`;
  const gwei = (wei: bigint) => `${formatarUnidades(wei, 9, { maxFracao: 4 })} gwei`;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Tipo de transação" description="Valores típicos; o gas real depende do contrato.">
          <Select
            value={preset}
            onValueChange={(valor) => {
              setPreset(valor);
              const escolhido = PRESETS.find((item) => item.id === valor);
              if (escolhido) setGas(escolhido.gas);
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PRESETS.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.rotulo} · ~{numeroPtBr.format(item.gas)} gas
                </SelectItem>
              ))}
              <SelectItem value={PERSONALIZADO}>Personalizado</SelectItem>
            </SelectContent>
          </Select>
        </FormField>

        <FormField
          label="Gas usado"
          description={`Mínimo ${numeroPtBr.format(GAS_MINIMO)}; teto de ${numeroPtBr.format(GAS_MAXIMO)} por transação (EIP-7825).`}
        >
          <NumberInput
            value={gas}
            min={GAS_MINIMO}
            max={GAS_MAXIMO}
            step={1000}
            formatOptions={{ maximumFractionDigits: 0 }}
            decrementLabel="Diminuir gas em 1.000"
            incrementLabel="Aumentar gas em 1.000"
            onValueChange={(valor) => {
              setGas(valor);
              const escolhido = PRESETS.find((item) => item.gas === valor);
              setPreset(escolhido ? escolhido.id : PERSONALIZADO);
            }}
          />
        </FormField>

        <CampoGwei
          rotulo="Base fee (gwei)"
          descricao="Definida pelo protocolo a cada bloco, conforme a demanda."
          valor={baseFee}
          max={BASE_MAX}
          onChange={setBaseFee}
        />
        <CampoGwei
          rotulo="Priority fee (gwei)"
          descricao="A gorjeta que você oferece ao proponente do bloco."
          valor={prioridade}
          max={PRIORIDADE_MAX}
          onChange={setPrioridade}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Custo total"
          tone="accent"
          value={<span className="break-all">{eth(totalWei)}</span>}
          detail={gwei(totalWei)}
        />
        <StatCard
          label="Queimado (base fee × gas)"
          value={<span className="break-all">{eth(queimadoWei)}</span>}
          detail={gwei(queimadoWei)}
          progress={percentualQueimado}
          progressLabel={`${gweiPtBr.format(percentualQueimado)}% do custo é queimado`}
        />
        <StatCard
          label="Gorjeta ao validador"
          value={<span className="break-all">{eth(gorjetaWei)}</span>}
          detail={gwei(gorjetaWei)}
        />
      </div>

      <Alert tone="info" title="Por que parte da taxa some?">
        Desde a EIP-1559, a base fee × gas usado é queimada: esse ETH sai de circulação. Só a priority fee vai para o
        validador que propôs o bloco.
      </Alert>
    </div>
  );
}

function CampoGwei({
  rotulo,
  descricao,
  valor,
  max,
  onChange,
}: {
  rotulo: string;
  descricao: string;
  valor: number | null;
  max: number;
  onChange: (valor: number | null) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <FormField label={rotulo} description={descricao}>
        <NumberInput value={valor} min={0} max={max} step={0.01} onValueChange={onChange} />
      </FormField>
      <Slider
        aria-label={`${rotulo}, controle deslizante`}
        min={0}
        max={max}
        step={0.1}
        value={[Math.min(Math.max(valor ?? 0, 0), max)]}
        onValueChange={([proximo]) => onChange(proximo ?? 0)}
        formatValue={(atual) => `${gweiPtBr.format(atual)} gwei`}
      />
    </div>
  );
}

/* ---------- conversor ---------- */

type Unidade = "wei" | "gwei" | "ether";

const CASAS: Record<Unidade, number> = { wei: 0, gwei: 9, ether: 18 };
const UNIDADES: { id: Unidade; rotulo: string; exemplo: string }[] = [
  { id: "wei", rotulo: "Wei", exemplo: "1000000000" },
  { id: "gwei", rotulo: "Gwei", exemplo: "1" },
  { id: "ether", rotulo: "Ether", exemplo: "0,000000001" },
];

function Conversor() {
  const [origem, setOrigem] = useState<{ unidade: Unidade; texto: string }>({ unidade: "gwei", texto: "1" });
  const ids = useId();
  const wei = lerUnidades(origem.texto, CASAS[origem.unidade]);
  const invalido = origem.texto.trim() !== "" && wei === null;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {UNIDADES.map((unidade) => {
        const ativo = unidade.id === origem.unidade;
        const texto = ativo ? origem.texto : wei === null ? "" : formatarUnidades(wei, CASAS[unidade.id], { agrupado: false });
        const erro =
          ativo && invalido
            ? unidade.id === "wei"
              ? "Use só números inteiros: wei é a menor unidade."
              : `Número inválido (máximo de ${CASAS[unidade.id]} casas decimais).`
            : undefined;
        return (
          <FormField key={unidade.id} id={`${ids}-${unidade.id}`} label={unidade.rotulo} error={erro}>
            <Input
              inputMode={unidade.id === "wei" ? "numeric" : "decimal"}
              autoComplete="off"
              spellCheck={false}
              placeholder={unidade.exemplo}
              className="font-mono"
              value={texto}
              onChange={(evento) => setOrigem({ unidade: unidade.id, texto: evento.target.value })}
            />
          </FormField>
        );
      })}
    </div>
  );
}

export function GasLab() {
  return (
    <div className="flex flex-col gap-8">
      <Card>
        <CardHeader>
          <CardTitle as="h3">Quanto custa uma transação?</CardTitle>
          <CardDescription>Escolha um tipo de transação e ajuste as taxas para ver o custo em ETH.</CardDescription>
        </CardHeader>
        <Calculadora />
      </Card>
      <Card>
        <CardHeader>
          <CardTitle as="h3">Conversor de unidades</CardTitle>
          <CardDescription>1 ether = 10⁹ gwei = 10¹⁸ wei. Digite em qualquer campo.</CardDescription>
        </CardHeader>
        <Conversor />
      </Card>
    </div>
  );
}
