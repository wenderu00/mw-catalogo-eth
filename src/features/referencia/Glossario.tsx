"use client";

import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Combobox, type ComboboxOption } from "@/components/ui/combobox";
import { Label } from "@/components/ui/label";
import { glossario, type TermoGlossario } from "@/content/glossario";

const letraDe = (termo: string) => termo.normalize("NFD").charAt(0).toUpperCase();

const grupos = glossario.reduce<{ letra: string; termos: TermoGlossario[] }[]>((acc, item) => {
  const letra = letraDe(item.termo);
  const ultimo = acc[acc.length - 1];
  if (ultimo?.letra === letra) ultimo.termos.push(item);
  else acc.push({ letra, termos: [item] });
  return acc;
}, []);

const opcoes: ComboboxOption[] = glossario.map((item) => ({ value: item.id, label: item.termo, keywords: [item.definicao] }));

const ancora = (id: string) => `glossario-${id}`;

export function Glossario() {
  const [abertos, setAbertos] = useState<string[]>([]);
  const [busca, setBusca] = useState("");

  function irPara(id: string) {
    setBusca(id);
    if (!id) return;
    setAbertos((atual) => (atual.includes(id) ? atual : [...atual, id]));
    requestAnimationFrame(() => {
      const alvo = document.getElementById(ancora(id));
      if (!alvo) return;
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      alvo.scrollIntoView({ behavior: reduzir ? "auto" : "smooth", block: "center" });
      alvo.querySelector<HTMLButtonElement>("[data-slot=accordion-trigger]")?.focus({ preventScroll: true });
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-md flex-col gap-2">
        <Label htmlFor="glossario-busca">Pular para um termo</Label>
        <Combobox
          id="glossario-busca"
          options={opcoes}
          value={busca}
          onValueChange={irPara}
          placeholder="Escolha um termo"
          searchPlaceholder="Buscar termo"
          emptyText="Nenhum termo encontrado"
          listLabel="Termos do glossário"
        />
      </div>

      <nav aria-label="Letras do glossário" className="flex flex-wrap gap-1.5">
        {grupos.map((grupo) => (
          <a
            key={grupo.letra}
            href={`#glossario-letra-${grupo.letra}`}
            className="inline-flex size-9 items-center justify-center rounded-control border border-line font-mono text-mono-sm text-ink-soft transition-colors duration-base hover:border-accent-line hover:text-accent-text"
          >
            {grupo.letra}
          </a>
        ))}
      </nav>

      <Accordion type="multiple" value={abertos} onValueChange={setAbertos} className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        {grupos.map((grupo) => (
          <section key={grupo.letra} aria-labelledby={`glossario-letra-${grupo.letra}`} className="flex flex-col">
            <h3 id={`glossario-letra-${grupo.letra}`} className="scroll-mt-24 border-b border-line-strong pb-2 font-display text-display-sm font-extrabold text-accent-text">
              {grupo.letra}
            </h3>
            {grupo.termos.map((item) => (
              <AccordionItem key={item.id} value={item.id} id={ancora(item.id)} className="scroll-mt-24">
                <AccordionTrigger>{item.termo}</AccordionTrigger>
                <AccordionContent>{item.definicao}</AccordionContent>
              </AccordionItem>
            ))}
          </section>
        ))}
      </Accordion>
    </div>
  );
}
