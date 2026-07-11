import { createFileRoute } from "@tanstack/react-router";
import { ToolsCatalog } from "@/components/ToolsCatalog";
import { GridBackground } from "@/components/GridBackground";

export const Route = createFileRoute("/herramientas")({
  head: () => ({
    meta: [
      { title: "Herramientas · Cuida tu Negocio" },
      { name: "description", content: "Catálogo de herramientas verificadas de ciberseguridad, filtrables por dispositivo, pilar y presupuesto." },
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
            <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              Catálogo de{" "}
              <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">herramientas</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Herramientas reales y actualizadas, con acceso oficial verificado. Filtra según los dispositivos que
              usas y el presupuesto que tienes.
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
