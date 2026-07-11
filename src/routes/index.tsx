import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, ShieldCheck, RefreshCw, ArrowRight, Sparkles, TrendingDown, Users, Lock } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cuida tu Negocio · Ciberseguridad simple para microcomercios" },
      { name: "description", content: "Identificá, protegé y recuperá la información de tu negocio con herramientas verificadas y explicadas en lenguaje simple." },
    ],
  }),
  component: Home,
});

const STATS = [
  { icon: TrendingDown, value: "43%", label: "de los ciberataques apuntan a pequeñas empresas" },
  { icon: Users, value: "60%", label: "de las pymes atacadas cierran en 6 meses" },
  { icon: Lock, value: "82%", label: "de las brechas involucran contraseñas débiles o robadas" },
];

const PILLARS = [
  {
    to: "/identificar",
    icon: Search,
    title: "Identificar",
    desc: "Conocé qué información y equipos son vitales, y detectá amenazas antes de que causen daño.",
    color: "identify",
    gradient: "var(--gradient-identify)",
  },
  {
    to: "/proteger",
    icon: ShieldCheck,
    title: "Proteger",
    desc: "Blindá dispositivos, cuentas y datos de tus clientes con hábitos simples y herramientas confiables.",
    color: "protect",
    gradient: "var(--gradient-protect)",
  },
  {
    to: "/recuperar",
    icon: RefreshCw,
    title: "Recuperar",
    desc: "Tené copias de seguridad y un plan de respaldo para volver a operar rápido si algo falla.",
    color: "recover",
    gradient: "var(--gradient-recover)",
  },
] as const;

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <GridBackground />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 md:pt-28 md:pb-28">
          <div className="mx-auto max-w-3xl text-center fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Ciberseguridad para microcomercios
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Cuidá tu negocio con un método{" "}
              <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">simple de 3 pasos</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Sin palabras raras ni tecnicismos. Aprendé a identificar riesgos, proteger tus datos y recuperarte
              si algo sale mal, con herramientas gratis y de pago verificadas.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/asistente"
                className="btn-glow inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-hero)] px-6 py-3 text-sm font-semibold text-primary-foreground md:text-base"
              >
                <Sparkles className="h-4 w-4" /> Recomiéndame herramientas
              </Link>
              <Link
                to="/herramientas"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/50 md:text-base"
              >
                Ver todas las herramientas <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PILARES */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="mb-12 max-w-2xl fade-up">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">El método</p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            Tres pasos para dormir tranquilo
          </h2>
          <p className="mt-3 text-muted-foreground">
            No necesitás ser experto. Seguí estos tres pilares y vas a estar más protegido que la mayoría.
          </p>
        </div>

        <div className="stagger grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Link
              key={p.to}
              to={p.to}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-glow)]"
            >
              <div
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-30 blur-3xl transition-opacity group-hover:opacity-60"
                style={{ background: p.gradient }}
              />
              <div className="relative">
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl transition-transform group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: p.gradient }}
                >
                  <p.icon className="h-6 w-6 text-primary-foreground" strokeWidth={2.2} />
                </div>
                <p className="mt-4 text-xs font-semibold text-muted-foreground">Paso {i + 1}</p>
                <h3 className="mt-1 font-display text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Ver herramientas <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              El riesgo real para negocios como el tuyo
            </h2>
            <p className="mt-3 text-muted-foreground">
              Los ciberdelincuentes ya no apuntan solo a grandes empresas. Estos números muestran por qué importa.
            </p>
          </div>
          <div className="stagger grid gap-5 md:grid-cols-3">
            {STATS.map((s, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border/60 bg-background/60 p-6 backdrop-blur"
              >
                <s.icon className="h-6 w-6 text-primary" />
                <p className="mt-4 font-display text-4xl font-bold bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-10 text-center md:p-16">
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="grid-bg" />
          </div>
          <div className="relative fade-up">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              ¿No sabés por dónde empezar?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Contanos cómo es tu negocio y armamos un kit de herramientas personalizado en menos de un minuto.
            </p>
            <Link
              to="/asistente"
              className="btn-glow mt-8 inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-hero)] px-6 py-3 text-sm font-semibold text-primary-foreground md:text-base"
            >
              <Sparkles className="h-4 w-4" /> Recomiéndame herramientas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
