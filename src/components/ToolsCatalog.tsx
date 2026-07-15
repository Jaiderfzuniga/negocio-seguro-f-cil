import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { TOOLS, type Budget, type Device, type Pillar, type Ease } from "@/data/tools";
import { ToolCard } from "./ToolCard";

type PillarFilter = Pillar | "todos";
type DeviceFilter = Device | "todos";
type BudgetFilter = Budget | "todos";
type EaseFilter = Ease | "todos";

interface Props {
  defaultPillar?: PillarFilter;
  hidePillarFilter?: boolean;
}

const DEVICE_OPTIONS: { value: DeviceFilter; label: string }[] = [
  { value: "todos", label: "Todos los dispositivos" },
  { value: "movil", label: "Solo móvil" },
  { value: "pc", label: "Solo PC" },
  { value: "ambos", label: "Móvil y PC" },
];

const PILLAR_OPTIONS: { value: PillarFilter; label: string }[] = [
  { value: "todos", label: "Todas las funciones NIST" },
  { value: "identificar", label: "Identificar" },
  { value: "proteger", label: "Proteger" },
  { value: "recuperar", label: "Recuperar" },
];

const BUDGET_OPTIONS: { value: BudgetFilter; label: string }[] = [
  { value: "todos", label: "Cualquier presupuesto" },
  { value: "gratis", label: "Gratis" },
  { value: "freemium", label: "Gratis + Pago" },
  { value: "pago", label: "De pago" },
];

const EASE_OPTIONS: { value: EaseFilter; label: string }[] = [
  { value: "todos", label: "Cualquier nivel" },
  { value: "facil", label: "Fácil" },
  { value: "intermedio", label: "Intermedio" },
  { value: "avanzado", label: "Avanzado" },
];

export function ToolsCatalog({ defaultPillar = "todos", hidePillarFilter = false }: Props) {
  const [device, setDevice] = useState<DeviceFilter>("todos");
  const [pillar, setPillar] = useState<PillarFilter>(defaultPillar);
  const [budget, setBudget] = useState<BudgetFilter>("todos");
  const [ease, setEase] = useState<EaseFilter>("todos");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return TOOLS.filter((t) => {
      if (device !== "todos" && t.device !== device) return false;
      if (pillar !== "todos" && t.pillar !== pillar) return false;
      if (budget !== "todos" && t.budget !== budget) return false;
      if (ease !== "todos" && t.ease !== ease) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!t.name.toLowerCase().includes(q) && !t.description.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [device, pillar, budget, ease, query]);

  const clear = () => {
    setDevice("todos");
    if (!hidePillarFilter) setPillar("todos");
    setBudget("todos");
    setEase("todos");
    setQuery("");
  };

  return (
    <div>
      {/* Device main selector */}
      <div className="mb-4 rounded-2xl border border-border/60 bg-card/60 p-2">
        <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
          {DEVICE_OPTIONS.map((opt) => {
            const active = device === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => setDevice(opt.value)}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-[image:var(--gradient-hero)] text-primary-foreground shadow-[var(--shadow-glow)]"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary filters */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar una herramienta…"
            className="w-full rounded-full border border-border/60 bg-card/60 py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/60"
          />
        </div>

        {!hidePillarFilter && (
          <select
            value={pillar}
            onChange={(e) => setPillar(e.target.value as PillarFilter)}
            className="rounded-full border border-border/60 bg-card/60 px-4 py-2.5 text-sm outline-none focus:border-primary/60"
          >
            {PILLAR_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        )}

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value as BudgetFilter)}
          className="rounded-full border border-border/60 bg-card/60 px-4 py-2.5 text-sm outline-none focus:border-primary/60"
        >
          {BUDGET_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <select
          value={ease}
          onChange={(e) => setEase(e.target.value as EaseFilter)}
          className="rounded-full border border-border/60 bg-card/60 px-4 py-2.5 text-sm outline-none focus:border-primary/60"
          title="Facilidad de uso"
        >
          {EASE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>Facilidad: {o.label}</option>
          ))}
        </select>

        <button
          onClick={clear}
          className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-card/60 px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" /> Limpiar
        </button>
      </div>

      <p className="mb-4 text-xs text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "herramienta" : "herramientas"} encontradas
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/60 bg-card/40 p-10 text-center text-sm text-muted-foreground">
          No hay herramientas con esos filtros. Pruebe con otra combinación.
        </div>
      ) : (
        <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <ToolCard key={t.id} tool={t} />
          ))}
        </div>
      )}
    </div>
  );
}
