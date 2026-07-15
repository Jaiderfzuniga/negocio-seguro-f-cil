import { createFileRoute } from "@tanstack/react-router";
import { Assistant } from "@/components/Assistant";
import { GridBackground } from "@/components/GridBackground";

export const Route = createFileRoute("/asistente")({
  head: () => ({
    meta: [
      { title: "Diagnóstico NIST CSF · Cuida tu Negocio" },
      { name: "description", content: "Responda unas preguntas simples y reciba un kit personalizado de herramientas de ciberseguridad para su microcomercio, basado en el marco NIST CSF." },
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
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Diagnóstico basado en NIST CSF</p>
          <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl">
            Su <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">asistente</span> de ciberseguridad
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Cuéntenos cómo es su negocio y le armamos un kit personalizado de herramientas para las funciones
            Identificar, Proteger y Recuperar del marco NIST CSF.
          </p>
        </div>
        <Assistant />
      </div>
    </div>
  );
}
