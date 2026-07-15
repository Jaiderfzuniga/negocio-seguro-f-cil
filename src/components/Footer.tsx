import { ShieldCheck, GraduationCap, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background/60">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted-foreground">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-semibold text-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Cuida tu Negocio
            </p>
            <p className="mt-2 text-xs leading-relaxed">
              Plataforma web de diagnóstico y recomendaciones de ciberseguridad basada en el marco
              <span className="font-medium text-foreground"> NIST Cybersecurity Framework (NIST CSF)</span>,
              limitada a las funciones <span className="text-[color:var(--identify)]">Identificar</span>,
              <span className="text-[color:var(--protect)]"> Proteger</span> y
              <span className="text-[color:var(--recover)]"> Recuperar</span>.
            </p>
          </div>

          <div>
            <p className="flex items-center gap-2 font-semibold text-foreground">
              <GraduationCap className="h-4 w-4 text-primary" />
              Trabajo de grado
            </p>
            <p className="mt-2 text-xs leading-relaxed">
              Proyecto académico del programa de <span className="font-medium text-foreground">Ingeniería de Sistemas</span> de la
              <span className="font-medium text-foreground"> Universidad CESMAG</span>, aprobado por jurado.
            </p>
          </div>

          <div>
            <p className="flex items-center gap-2 font-semibold text-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              Contexto local
            </p>
            <p className="mt-2 text-xs leading-relaxed">
              Dirigido a microcomercios del sector <span className="font-medium text-foreground">Norte de San Juan de Pasto</span>,
              Nariño, Colombia: tiendas de barrio, cacharrerías, fritanguerías, fruvers, peluquerías, cigarrerías y similares.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border/60 pt-4 text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Cuida tu Negocio · Universidad CESMAG · Pasto, Nariño.</p>
          <p>Identificar · Proteger · Recuperar</p>
        </div>
      </div>
    </footer>
  );
}
