import type { ReactNode } from "react";
import { ArrowDown, ListChecks } from "lucide-react";
import { conceitos, categorias } from "@/content";
import { Navbar } from "@/components/ui/navbar";
import { LogoBlock } from "@/components/ui/logo-block";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Hero } from "@/components/ui/hero";
import { GlitchText } from "@/components/ui/glitch-text";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/stat-card";
import { SectionTitle } from "@/components/ui/section-title";
import { Reveal } from "@/components/ui/reveal";
import { Separator } from "@/components/ui/separator";
import { Footer } from "@/components/ui/footer";
import { Card } from "@/components/ui/card";
import { Catalogo } from "@/features/catalogo/Catalogo";
import { GasLab } from "@/features/ferramentas/GasLab";
import { VidaDeUmaTransacao } from "@/features/ferramentas/TxLifecycle";
import { BuscaGlobal } from "@/features/shell/BuscaGlobal";
import { TourInicial } from "@/features/shell/TourInicial";
import { ProgressoResumo } from "@/features/shell/ProgressoResumo";
import { LinhaDoTempo } from "@/features/referencia/Timeline";
import { Roadmap } from "@/features/referencia/Roadmap";
import { TabelaEips } from "@/features/referencia/EipTable";
import { Glossario } from "@/features/referencia/Glossario";
import { Quiz } from "@/features/referencia/Quiz";

const links = [
  { href: "#catalogo", label: "Catálogo" },
  { href: "#transacao", label: "Transação" },
  { href: "#gas-lab", label: "Gas" },
  { href: "#historia", label: "História" },
  { href: "#glossario", label: "Glossário" },
  { href: "#quiz", label: "Quiz" },
];

function Secao({
  id,
  index,
  kicker,
  titulo,
  descricao,
  children,
  band = false,
  tour,
}: {
  id: string;
  index: string;
  kicker: string;
  titulo: string;
  descricao: string;
  children: ReactNode;
  band?: boolean;
  tour?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={band ? "scroll-mt-16 border-y border-line bg-band" : "scroll-mt-16"}>
      <div className="mx-auto flex max-w-content flex-col gap-10 px-6 py-20">
        <Reveal className="flex flex-col gap-3">
          <SectionTitle index={index} kicker={kicker} id={`${id}-titulo`} data-tour={tour}>
            {titulo}
          </SectionTitle>
          <p className="max-w-measure text-ink-soft">{descricao}</p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only rounded-control bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-tooltip"
      >
        Pular para o conteúdo
      </a>
      <div className="sticky top-0 z-sticky">
        <Navbar
          sticky={false}
          collapseBelow="lg"
          brand={
            <a href="#topo" className="flex items-center gap-3 no-underline" aria-label="Catálogo Ethereum, início">
              <LogoBlock size="sm">Ξ</LogoBlock>
              <span className="hidden font-display text-lg font-extrabold text-ink sm:inline">Catálogo Ethereum</span>
            </a>
          }
          links={links}
          actions={
            <>
              <div data-tour="busca">
                <BuscaGlobal />
              </div>
              <div data-tour="tema" className="hidden md:block">
                <ThemeToggle />
              </div>
            </>
          }
          menuFooter={
            <div className="pt-6">
              <ThemeToggle />
            </div>
          }
        />
        <ScrollProgress />
      </div>

      <main id="conteudo">
        <Hero
          id="topo"
          kicker="Catálogo de conceitos"
          title={
            <>
              Entenda o <GlitchText>Ethereum</GlitchText>, um conceito de cada vez.
            </>
          }
          description="Explicações curtas primeiro, profundidade quando você quiser. Abra qualquer card para ver a explicação, uma analogia do dia a dia e os detalhes técnicos."
          typing="> o computador mundial, mantido por milhares de nós"
          actions={
            <>
              <Button asChild size="lg">
                <a href="#catalogo">
                  Explorar o catálogo <ArrowDown aria-hidden="true" className="size-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href="#quiz">
                  <ListChecks aria-hidden="true" className="size-4" /> Testar o que sei
                </a>
              </Button>
            </>
          }
          aside={
            <div className="grid gap-4 sm:grid-cols-2">
              <StatCard label="Conceitos" value={conceitos.length} detail="explicados em camadas" />
              <StatCard label="Categorias" value={categorias.length} detail="do básico à segurança" />
              <Card className="gap-3 p-5 sm:col-span-2">
                <ProgressoResumo />
              </Card>
            </div>
          }
        />

        <Secao
          id="catalogo"
          tour="catalogo"
          index="01"
          kicker="Catálogo"
          titulo="Conceitos do Ethereum"
          descricao="Filtre por categoria, nível ou assunto. Cada card mostra só o essencial; o resto está a um clique."
        >
          <Catalogo />
        </Secao>

        <Secao
          id="transacao"
          index="02"
          kicker="Passo a passo"
          titulo="A vida de uma transação"
          descricao="Do clique em “enviar” até a finalidade: o caminho que toda transação percorre na rede."
          band
        >
          <VidaDeUmaTransacao />
        </Secao>

        <Secao
          id="gas-lab"
          index="03"
          kicker="Laboratório"
          titulo="Calcule o custo de uma transação"
          descricao="Mexa no gas e nas taxas para ver quanto é queimado e quanto vai para o validador."
        >
          <GasLab />
        </Secao>

        <Secao
          id="historia"
          index="04"
          kicker="História"
          titulo="Os upgrades que moldaram a rede"
          descricao="O Ethereum evolui por hard forks coordenados. Abra cada marco para ver o que mudou."
          band
        >
          <LinhaDoTempo />
        </Secao>

        <Secao
          id="roadmap"
          index="05"
          kicker="Futuro"
          titulo="O roadmap"
          descricao="As frentes de trabalho que guiam a evolução do protocolo."
        >
          <Roadmap />
        </Secao>

        <Secao
          id="eips"
          index="06"
          kicker="Referência"
          titulo="EIPs essenciais"
          descricao="Ethereum Improvement Proposals são os documentos que definem cada mudança do protocolo e cada padrão de aplicação."
          band
        >
          <TabelaEips />
        </Secao>

        <Secao
          id="glossario"
          index="07"
          kicker="Glossário"
          titulo="Termos de A a Z"
          descricao="Definições rápidas para consultar sem sair do lugar."
        >
          <Glossario />
        </Secao>

        <Secao
          id="quiz"
          index="08"
          kicker="Teste rápido"
          titulo="Quanto você já sabe?"
          descricao="Dez perguntas, uma de cada vez, com a explicação logo depois de responder."
          band
        >
          <Quiz />
        </Secao>
      </main>

      <Separator />
      <Footer
        title="Catálogo Ethereum"
        description="Material educativo. Nada aqui é recomendação de investimento."
        groups={[
          { title: "Aprender", links: links.slice(0, 3) },
          {
            title: "Referência",
            links: [
              { href: "#historia", label: "Linha do tempo" },
              { href: "#roadmap", label: "Roadmap" },
              { href: "#eips", label: "EIPs" },
              { href: "#glossario", label: "Glossário" },
            ],
          },
        ]}
        copyright="// feito com o design system MWDS"
        backToTop={{ href: "#topo" }}
      >
        <p className="max-w-prose text-sm text-ink-muted">
          Este site não usa cookies. Usa o Microsoft Clarity, que registra cliques, rolagem e uma gravação da navegação, para entender como a página é
          usada; esses dados vão para a Microsoft.
        </p>
      </Footer>
      <TourInicial />
    </>
  );
}
