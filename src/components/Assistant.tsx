import { useEffect, useMemo, useRef, useState } from "react";
import { Send, Sparkles, RotateCcw } from "lucide-react";
import { TOOLS, type Tool, type Device, type Budget } from "@/data/tools";
import { ToolCard } from "./ToolCard";

type Answers = {
  dispositivo?: Device;
  empleados?: "1" | "2-5" | "6-10";
  actividad?: "tienda" | "online" | "servicios" | "mixto";
  presupuesto?: Budget | "cualquiera";
  prioridad?: "identificar" | "proteger" | "recuperar" | "todo";
};

type Step = {
  key: keyof Answers;
  question: string;
  options: { value: string; label: string }[];
};

const STEPS: Step[] = [
  {
    key: "dispositivo",
    question: "¡Hola! Soy tu asistente de ciberseguridad. Para empezar, ¿qué dispositivos usas para trabajar en tu negocio?",
    options: [
      { value: "movil", label: "Solo el celular" },
      { value: "pc", label: "Solo la computadora" },
      { value: "ambos", label: "Móvil y computadora" },
    ],
  },
  {
    key: "empleados",
    question: "Perfecto. ¿Cuántas personas trabajan contigo actualmente?",
    options: [
      { value: "1", label: "Solo yo" },
      { value: "2-5", label: "Entre 2 y 5" },
      { value: "6-10", label: "Entre 6 y 10" },
    ],
  },
  {
    key: "actividad",
    question: "Cuéntame un poco más: ¿a qué se dedica principalmente tu negocio?",
    options: [
      { value: "tienda", label: "Tienda o local físico" },
      { value: "online", label: "Ventas online o por redes" },
      { value: "servicios", label: "Servicios profesionales" },
      { value: "mixto", label: "Un poco de todo" },
    ],
  },
  {
    key: "presupuesto",
    question: "¿Cuánto puedes invertir en ciberseguridad por ahora?",
    options: [
      { value: "gratis", label: "Solo herramientas gratuitas" },
      { value: "freemium", label: "Prefiero gratis, pero puedo pagar algo" },
      { value: "pago", label: "Puedo invertir en soluciones completas" },
      { value: "cualquiera", label: "Muéstrame todas las opciones" },
    ],
  },
  {
    key: "prioridad",
    question: "Última pregunta: ¿qué es lo más importante para ti en este momento?",
    options: [
      { value: "identificar", label: "Saber si mis datos ya fueron filtrados" },
      { value: "proteger", label: "Blindar mis cuentas y equipos" },
      { value: "recuperar", label: "Tener copias de seguridad confiables" },
      { value: "todo", label: "Quiero un plan completo" },
    ],
  },
];

type Message =
  | { role: "bot"; text: string; options?: { value: string; label: string }[]; stepKey?: keyof Answers }
  | { role: "user"; text: string }
  | { role: "bot-recommend"; tools: Tool[]; summary: string };

function recommend(a: Answers): Tool[] {
  let pool = TOOLS.slice();

  if (a.dispositivo && a.dispositivo !== "ambos") {
    pool = pool.filter((t) => t.device === a.dispositivo || t.device === "ambos");
  }

  if (a.presupuesto && a.presupuesto !== "cualquiera") {
    if (a.presupuesto === "gratis") pool = pool.filter((t) => t.budget === "gratis");
    if (a.presupuesto === "freemium") pool = pool.filter((t) => t.budget !== "pago");
    // "pago" allows everything
  }

  const pick = (pillar: Tool["pillar"], n: number) =>
    pool.filter((t) => t.pillar === pillar).slice(0, n);

  let result: Tool[] = [];
  if (a.prioridad === "todo" || !a.prioridad) {
    result = [...pick("identificar", 2), ...pick("proteger", 3), ...pick("recuperar", 2)];
  } else {
    result = [
      ...pick(a.prioridad, 4),
      ...pick(a.prioridad === "identificar" ? "proteger" : "identificar", 1),
      ...pick("recuperar", 1),
    ];
  }

  // Dedup + cap
  const seen = new Set<string>();
  return result.filter((t) => (seen.has(t.id) ? false : (seen.add(t.id), true))).slice(0, 7);
}

export function Assistant() {
  const [answers, setAnswers] = useState<Answers>({});
  const [stepIdx, setStepIdx] = useState(0);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: STEPS[0].question, options: STEPS[0].options, stepKey: STEPS[0].key },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const currentStep = STEPS[stepIdx];

  const handlePick = (value: string, label: string) => {
    if (!currentStep) return;
    const newAnswers = { ...answers, [currentStep.key]: value } as Answers;
    setAnswers(newAnswers);

    const next = STEPS[stepIdx + 1];
    setMessages((m) => {
      const updated: Message[] = [...m, { role: "user", text: label }];
      if (next) {
        updated.push({ role: "bot", text: next.question, options: next.options, stepKey: next.key });
      } else {
        const tools = recommend(newAnswers);
        updated.push({
          role: "bot-recommend",
          tools,
          summary: `Excelente. Basándome en tu perfil, este es el kit de herramientas que te recomiendo (${tools.length} herramientas seleccionadas para tu negocio):`,
        });
      }
      return updated;
    });
    setStepIdx((i) => i + 1);
  };

  const reset = () => {
    setAnswers({});
    setStepIdx(0);
    setMessages([{ role: "bot", text: STEPS[0].question, options: STEPS[0].options, stepKey: STEPS[0].key }]);
  };

  const finished = stepIdx >= STEPS.length;

  return (
    <div className="mx-auto flex h-[calc(100dvh-9rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/60 backdrop-blur">
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[image:var(--gradient-hero)]">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </span>
          <div>
            <p className="text-sm font-semibold">Asistente Cuida tu Negocio</p>
            <p className="text-xs text-muted-foreground">
              {finished ? "Recomendación lista" : `Pregunta ${stepIdx + 1} de ${STEPS.length}`}
            </p>
          </div>
        </div>
        <button
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <RotateCcw className="h-3 w-3" /> Empezar de nuevo
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        <div className="space-y-4">
          {messages.map((msg, i) => {
            if (msg.role === "user") {
              return (
                <div key={i} className="flex justify-end fade-up">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                    {msg.text}
                  </div>
                </div>
              );
            }
            if (msg.role === "bot") {
              return (
                <div key={i} className="fade-up">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-muted/60 px-4 py-2.5 text-sm text-foreground">
                    {msg.text}
                  </div>
                  {msg.options && i === messages.length - 1 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.options.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handlePick(opt.value, opt.label)}
                          className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/20 hover:shadow-[var(--shadow-glow)]"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            // recommend
            return (
              <div key={i} className="fade-up space-y-4">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-muted/60 px-4 py-2.5 text-sm text-foreground">
                  {msg.summary}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {msg.tools.map((t) => (
                    <ToolCard key={t.id} tool={t} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-border/60 bg-background/40 px-4 py-3 text-center text-xs text-muted-foreground">
        {finished
          ? "Puedes reiniciar la conversación para probar con otro perfil de negocio."
          : "Selecciona una opción para continuar. Tus respuestas quedan solo en tu dispositivo."}
      </div>
    </div>
  );
}
