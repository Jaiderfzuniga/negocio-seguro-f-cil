import { createFileRoute } from "@tanstack/react-router";
import { Assistant } from "@/components/Assistant";
import { GridBackground } from "@/components/GridBackground";

export const Route = createFileRoute("/asistente")({
  head: () => ({
    meta: [
      { title: "Asistente · Cuida tu Negocio" },
      { name: "description", content: "Respondé unas preguntas simples y recibí un kit personalizado de herramientas de ciberseguridad para tu negocio." },
    ],
  }),
  component: AsistentePage,
});

function AsistentePage() {
  return (
    <div className="relative">
      <GridBackground className="opacity-60" />
      <div className="relative mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="mb-6 fade-up">
          <h1 className="font-display text-3xl font-bold md:text-4xl">
            Tu <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">asistente</span> de ciberseguridad
          </h1>
          <p className="mt-2 text-muted-foreground">
            Cuéntame cómo es tu negocio y te armo un kit personalizado de herramientas.
          </p>
        </div>
        <Assistant />
      </div>
    </div>
  );
}
