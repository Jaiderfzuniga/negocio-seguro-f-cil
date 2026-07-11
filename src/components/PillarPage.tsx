import { Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PILLAR_META, type Pillar } from "@/data/tools";
import { ToolsCatalog } from "./ToolsCatalog";
import { GridBackground } from "./GridBackground";

interface Props {
  pillar: Pillar;
  intro: string[];
  quickWins: string[];
}

const gradientVar: Record<Pillar, string> = {
  identificar: "var(--gradient-identify)",
  proteger: "var(--gradient-protect)",
  recuperar: "var(--gradient-recover)",
};

export function PillarPage({ pillar, intro, quickWins }: Props) {
  const meta = PILLAR_META[pillar];
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border/60">
        <GridBackground />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="fade-up max-w-3xl">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur"
            >
              Pilar {pillar === "identificar" ? "1" : pillar === "proteger" ? "2" : "3"} de 3
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl">
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: gradientVar[pillar] }}
              >
                {meta.title}
              </span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">{meta.description}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2">
        <div className="stagger space-y-4">
          <h2 className="font-display text-2xl font-bold">¿Qué significa {meta.title.toLowerCase()}?</h2>
          {intro.map((p, i) => (
            <p key={i} className="text-muted-foreground">{p}</p>
          ))}
        </div>
        <div className="rounded-2xl border border-border/60 bg-card p-6">
          <h3 className="font-display text-lg font-semibold">Empieza con estas acciones simples</h3>
          <ul className="mt-4 space-y-3">
            {quickWins.map((w, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/asistente"
            className="btn-glow mt-6 inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-hero)] px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Recomiéndame herramientas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="mb-6 font-display text-2xl font-bold">Herramientas para {meta.title.toLowerCase()}</h2>
        <ToolsCatalog defaultPillar={pillar} hidePillarFilter />
      </section>
    </div>
  );
}
