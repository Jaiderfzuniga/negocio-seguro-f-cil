import { Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";


const NAV = [
  { to: "/", label: "Inicio" },
  { to: "/identificar", label: "Identificar" },
  { to: "/proteger", label: "Proteger" },
  { to: "/recuperar", label: "Recuperar" },
  { to: "/herramientas", label: "Herramientas" },
  { to: "/asistente", label: "Asistente" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="group flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[image:var(--gradient-hero)] shadow-[var(--shadow-glow)] transition-transform group-hover:scale-110">
            <Shield className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight">
              Cuida tu <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">Negocio</span>
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-widest text-muted-foreground sm:inline">
              Basado en NIST CSF · Pasto
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              activeProps={{ "data-active": "true" } as never}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/asistente"
            className="btn-glow inline-flex items-center gap-1.5 rounded-full bg-[image:var(--gradient-hero)] px-4 py-2 text-xs font-semibold text-primary-foreground md:text-sm"
          >
            Diagnóstico
          </Link>
        </div>
      </div>
    </header>

  );
}

export function MobileNav() {
  return (
    <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-3 text-xs text-muted-foreground md:hidden">
      {NAV.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className="whitespace-nowrap rounded-full border border-border/60 px-3 py-1.5"
          activeProps={{ className: "whitespace-nowrap rounded-full border border-primary/50 bg-primary/10 px-3 py-1.5 text-foreground" }}
          activeOptions={{ exact: item.to === "/" }}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
