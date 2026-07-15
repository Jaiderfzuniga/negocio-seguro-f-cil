import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Search,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
  Sparkles,
  TrendingDown,
  Users,
  Lock,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { GridBackground } from "@/components/GridBackground";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cuida tu Negocio · Ciberseguridad NIST CSF para microcomercios de Pasto" },
      {
        name: "description",
        content:
          "Plataforma de diagnóstico y recomendaciones basada en el marco NIST CSF (Identificar, Proteger, Recuperar) para microcomercios del norte de San Juan de Pasto, Nariño.",
      },
    ],
  }),
  component: Home,
});

const STATS = [
  { icon: TrendingDown, value: "43%", label: "de los ciberataques apuntan a pequeños negocios como el suyo" },
  { icon: Users, value: "60%", label: "de las microempresas atacadas cierran en 6 meses" },
  { icon: Lock, value: "82%", label: "de las brechas involucran contraseñas débiles o robadas" },
];

const PILLARS = [
  {
    to: "/identificar",
    icon: Search,
    title: "Identificar",
    desc: "Conozca qué información y equipos son vitales para su tienda, y detecte amenazas antes de que causen daño.",
    gradient: "var(--gradient-identify)",
  },
  {
    to: "/proteger",
    icon: ShieldCheck,
    title: "Proteger",
    desc: "Refuerce dispositivos, cuentas y datos de sus clientes con hábitos simples y herramientas confiables.",
    gradient: "var(--gradient-protect)",
  },
  {
    to: "/recuperar",
    icon: RefreshCw,
    title: "Recuperar",
    desc: "Tenga copias de seguridad y un plan de respaldo para volver a operar rápido si algo falla.",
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
              Basado en el marco NIST Cybersecurity Framework (NIST CSF)
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Ciberseguridad simple para{" "}
              <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">
                los microcomercios de Pasto
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Tiendas de barrio, cacharrerías, fritanguerías, fruvers, peluquerías y cigarrerías del norte de San Juan
              de Pasto: aprenda a <strong>identificar</strong>, <strong>proteger</strong> y <strong>recuperar</strong>{" "}
              la información de su negocio, sin tecnicismos.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/asistente"
                className="btn-glow inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-hero)] px-6 py-3 text-sm font-semibold text-primary-foreground md:text-base"
              >
                <Sparkles className="h-4 w-4" /> Hacer diagnóstico
              </Link>
              <Link
                to="/herramientas"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/50 md:text-base"
              >
                Ver el catálogo de herramientas <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-primary" /> Trabajo de grado · Universidad CESMAG
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" /> San Juan de Pasto, Nariño
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PILARES */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="mb-12 max-w-2xl fade-up">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">Las tres funciones NIST CSF del proyecto</p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            Tres pasos para dormir tranquilo
          </h2>
          <p className="mt-3 text-muted-foreground">
            No necesita ser experto. El marco NIST CSF tiene seis funciones; este proyecto se enfoca en las tres más
            urgentes para un microcomercio de barrio: Identificar, Proteger y Recuperar.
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
                <p className="mt-4 text-xs font-semibold text-muted-foreground">Función NIST {i + 1} de 3</p>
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
              El riesgo real para negocios como el suyo
            </h2>
            <p className="mt-3 text-muted-foreground">
              Los ciberdelincuentes ya no apuntan solo a grandes empresas. Estos datos muestran por qué también le importa
              al dueño de una tienda de barrio en Pasto.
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

      {/* ACERCA */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid gap-8 rounded-3xl border border-border/60 bg-card p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Acerca del proyecto</p>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
              Un trabajo hecho aquí, para los negocios de aquí
            </h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              Esta plataforma es el trabajo de grado del programa de Ingeniería de Sistemas de la
              <strong> Universidad CESMAG</strong>. Fue desarrollada y validada con microcomercios reales del sector
              <strong> Norte de San Juan de Pasto</strong>, Nariño: tiendas de barrio, graneros, cacharrerías,
              fritanguerías, fruvers, peluquerías y cigarrerías.
            </p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-background/60 p-6">
            <p className="text-sm font-semibold text-foreground">Enfoque metodológico</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>· Basada en el marco <strong>NIST Cybersecurity Framework (NIST CSF)</strong>.</li>
              <li>· Limitada a las funciones <strong>Identificar</strong>, <strong>Proteger</strong> y <strong>Recuperar</strong>.</li>
              <li>· Herramientas clasificadas por función NIST, dispositivo, presupuesto y facilidad de uso.</li>
              <li>· Diagnóstico personalizado según el perfil de cada microcomercio.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-10 text-center md:p-16">
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="grid-bg" />
          </div>
          <div className="relative fade-up">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              ¿No sabe por dónde empezar?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Cuéntenos cómo es su negocio y le armamos un kit de herramientas personalizado en menos de un minuto.
            </p>
            <Link
              to="/asistente"
              className="btn-glow mt-8 inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-hero)] px-6 py-3 text-sm font-semibold text-primary-foreground md:text-base"
            >
              <Sparkles className="h-4 w-4" /> Hacer diagnóstico
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
