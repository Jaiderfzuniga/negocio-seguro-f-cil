import { ArrowUpRight, Smartphone, Monitor, Laptop, Gauge } from "lucide-react";
import type { Tool } from "@/data/tools";
import { BUDGET_LABEL, DEVICE_LABEL, EASE_LABEL } from "@/data/tools";
import { Logo } from "./Logo";

const pillarBadgeClass: Record<Tool["pillar"], string> = {
  identificar: "badge-identify",
  proteger: "badge-protect",
  recuperar: "badge-recover",
};

const pillarLabel: Record<Tool["pillar"], string> = {
  identificar: "Identificar",
  proteger: "Proteger",
  recuperar: "Recuperar",
};

const easeClass: Record<Tool["ease"], string> = {
  facil: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  intermedio: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  avanzado: "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300",
};

function DeviceIcon({ device }: { device: Tool["device"] }) {
  if (device === "movil") return <Smartphone className="h-3.5 w-3.5" />;
  if (device === "pc") return <Monitor className="h-3.5 w-3.5" />;
  return <Laptop className="h-3.5 w-3.5" />;
}

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noreferrer noopener"
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-glow)]"
    >
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-border/60 bg-white p-1.5">
          <Logo name={tool.name} domain={tool.domain} />
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>

      <h3 className="font-display text-lg font-semibold text-foreground">{tool.name}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{tool.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium">
        <span className={`rounded-full px-2 py-0.5 ${pillarBadgeClass[tool.pillar]}`}>
          {pillarLabel[tool.pillar]}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-muted/40 px-2 py-0.5 text-muted-foreground">
          <DeviceIcon device={tool.device} /> {DEVICE_LABEL[tool.device]}
        </span>
        <span className="rounded-full border border-border/60 bg-muted/40 px-2 py-0.5 text-muted-foreground">
          {BUDGET_LABEL[tool.budget]}
        </span>
        <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 ${easeClass[tool.ease]}`}>
          <Gauge className="h-3 w-3" /> {EASE_LABEL[tool.ease]}
        </span>
      </div>
    </a>
  );
}

