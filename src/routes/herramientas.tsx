import { createFileRoute } from "@tanstack/react-router";
import { ToolsCatalog } from "@/components/ToolsCatalog";
import { GridBackground } from "@/components/GridBackground";

export const Route = createFileRoute("/herramientas")({
  head: () => ({
    meta: [
      { title: "Catálogo de herramientas · Cuida tu Negocio" },
      { name: "description", content: "Herramientas verificadas de ciberseguridad clasificadas por función NIST CSF, dispositivo, presupuesto y facilidad de uso." },
    ],
  }),
  component: Herramientas,
});

function Herramientas() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border/60">
        <GridBackground />
        <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="fade-up max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Catálogo NIST CSF</p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Catálogo de{" "}
              <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">herramientas</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Herramientas reales y actualizadas, con enlace oficial verificado. Cada una está clasificada por los
              cuatro criterios del proyecto: <strong>función NIST CSF</strong>, <strong>dispositivo</strong>,
              <strong> presupuesto</strong> y <strong>facilidad de uso</strong>.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <ToolsCatalog />
      </section>
    </div>
  );
}
