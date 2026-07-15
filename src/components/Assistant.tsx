import { useEffect, useRef, useState } from "react";
import { Sparkles, RotateCcw } from "lucide-react";
import { TOOLS, type Tool, type Device, type Budget, type Ease, type Pillar } from "@/data/tools";
import { ToolCard } from "./ToolCard";

type Answers = {
  dispositivo?: Device;
  tipo?: "tienda" | "cacharreria" | "fritanguera" | "fruver" | "peluqueria" | "cigarreria" | "otro";
  contrasenas?: "repito" | "distintas" | "gestor";
  backups?: "nunca" | "aveces" | "automatico";
  comodidad?: "poca" | "media" | "alta";
  presupuesto?: Budget | "cualquiera";
};

type Step = {
  key: keyof Answers;
  question: string;
  options: { value: string; label: string }[];
};

const STEPS: Step[] = [
  {
    key: "dispositivo",
    question:
      "¡Hola! Soy su asistente de ciberseguridad, basado en el marco NIST CSF (Identificar, Proteger y Recuperar). Para comenzar, cuénteme: ¿qué dispositivos usa para manejar su negocio?",
    options: [
      { value: "movil", label: "Solo el celular" },
      { value: "pc", label: "Solo el computador" },
      { value: "ambos", label: "Celular y computador" },
    ],
  },
  {
    key: "tipo",
    question: "¿Qué tipo de negocio maneja usted?",
    options: [
      { value: "tienda", label: "Tienda de barrio o granero" },
      { value: "cacharreria", label: "Cacharrería o miscelánea" },
      { value: "fritanguera", label: "Fritanguería o panadería" },
      { value: "fruver", label: "Fruver o legumbrería" },
      { value: "peluqueria", label: "Peluquería o barbería" },
      { value: "cigarreria", label: "Cigarrería o licorera" },
      { value: "otro", label: "Otro microcomercio" },
    ],
  },
  {
    key: "contrasenas",
    question: "Sobre sus contraseñas del correo, redes o punto de venta, ¿qué se acerca más a lo que hace hoy?",
    options: [
      { value: "repito", label: "Uso la misma o son fáciles" },
      { value: "distintas", label: "Uso distintas, pero las anoto en un papel" },
      { value: "gestor", label: "Ya uso un gestor de contraseñas" },
    ],
  },
  {
    key: "backups",
    question: "¿Hace usted copias de seguridad de los archivos importantes del negocio?",
    options: [
      { value: "nunca", label: "Nunca he hecho copias" },
      { value: "aveces", label: "A veces, en una USB o el celular" },
      { value: "automatico", label: "Sí, en la nube o de forma automática" },
    ],
  },
  {
    key: "comodidad",
    question: "¿Qué tan cómodo se siente usted usando aplicaciones y páginas nuevas?",
    options: [
      { value: "poca", label: "Poco, prefiero que sea muy fácil" },
      { value: "media", label: "Regular, aprendo con paciencia" },
      { value: "alta", label: "Alta, me manejo bien con la tecnología" },
    ],
  },
  {
    key: "presupuesto",
    question: "¿Cuánto puede invertir por ahora en herramientas de ciberseguridad?",
    options: [
      { value: "gratis", label: "Solo herramientas gratuitas" },
      { value: "freemium", label: "Prefiero gratis, pero puedo pagar algo" },
      { value: "pago", label: "Puedo invertir en soluciones completas" },
      { value: "cualquiera", label: "Muéstreme todas las opciones" },
    ],
  },
];

type Message =
  | { role: "bot"; text: string; options?: { value: string; label: string }[]; stepKey?: keyof Answers }
  | { role: "user"; text: string }
  | { role: "bot-recommend"; tools: Tool[]; summary: string; priority: Pillar };

function easeFromComodidad(c: Answers["comodidad"]): Ease[] {
  if (c === "poca") return ["facil"];
  if (c === "media") return ["facil", "intermedio"];
  return ["facil", "intermedio", "avanzado"];
}

function pillarPriority(a: Answers): Pillar {
  // Puntúa la debilidad en cada función NIST
  const score: Record<Pillar, number> = { identificar: 1, proteger: 1, recuperar: 1 };
  if (a.contrasenas === "repito") score.proteger += 3;
  if (a.contrasenas === "distintas") score.proteger += 1;
  if (a.backups === "nunca") score.recuperar += 3;
  if (a.backups === "aveces") score.recuperar += 1;
  // Todos los microcomercios sin diagnóstico previo tienen debilidad en identificar
  score.identificar += 2;
  if (a.contrasenas === "repito" || a.backups === "nunca") score.identificar += 1;
  const winner = (Object.keys(score) as Pillar[]).sort((x, y) => score[y] - score[x])[0];
  return winner;
}

function recommend(a: Answers): { tools: Tool[]; priority: Pillar } {
  let pool = TOOLS.slice();

  // Dispositivo
  if (a.dispositivo && a.dispositivo !== "ambos") {
    pool = pool.filter((t) => t.device === a.dispositivo || t.device === "ambos");
  }

  // Presupuesto
  if (a.presupuesto && a.presupuesto !== "cualquiera") {
    if (a.presupuesto === "gratis") pool = pool.filter((t) => t.budget === "gratis");
    if (a.presupuesto === "freemium") pool = pool.filter((t) => t.budget !== "pago");
  }

  // Facilidad de uso
  const allowedEase = easeFromComodidad(a.comodidad);
  pool = pool.filter((t) => allowedEase.includes(t.ease));

  const priority = pillarPriority(a);
  const pick = (p: Pillar, n: number) => pool.filter((t) => t.pillar === p).slice(0, n);

  const secondary: Pillar =
    priority === "identificar" ? "proteger" : priority === "proteger" ? "recuperar" : "identificar";
  const tertiary: Pillar = (["identificar", "proteger", "recuperar"] as Pillar[]).find(
    (p) => p !== priority && p !== secondary,
  )!;

  const result = [...pick(priority, 3), ...pick(secondary, 2), ...pick(tertiary, 2)];
  const seen = new Set<string>();
  return {
    tools: result.filter((t) => (seen.has(t.id) ? false : (seen.add(t.id), true))).slice(0, 7),
    priority,
  };
}

const PRIORITY_LABEL: Record<Pillar, string> = {
  identificar: "Identificar",
  proteger: "Proteger",
  recuperar: "Recuperar",
};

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
        const { tools, priority } = recommend(newAnswers);
        updated.push({
          role: "bot-recommend",
          tools,
          priority,
          summary: `Gracias por sus respuestas. Según el marco NIST CSF, en su negocio la función más urgente a reforzar es «${PRIORITY_LABEL[priority]}». Le preparé este kit con ${tools.length} herramientas ajustadas a su dispositivo, su presupuesto y su nivel de comodidad con la tecnología.`,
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
            <p className="text-sm font-semibold">Diagnóstico NIST CSF</p>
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
                <div className="max-w-[95%] rounded-2xl rounded-tl-sm bg-muted/60 px-4 py-2.5 text-sm text-foreground">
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
          ? "Puede reiniciar la conversación para probar con otro perfil de negocio."
          : "Seleccione una opción para continuar. Sus respuestas quedan solo en su dispositivo."}
      </div>
    </div>
  );
}
