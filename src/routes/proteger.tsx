import { createFileRoute } from "@tanstack/react-router";
import { PillarPage } from "@/components/PillarPage";

export const Route = createFileRoute("/proteger")({
  head: () => ({
    meta: [
      { title: "Proteger · Cuida tu Negocio" },
      { name: "description", content: "Blindá dispositivos, cuentas y datos de clientes con herramientas simples y confiables." },
    ],
  }),
  component: () => (
    <PillarPage
      pillar="proteger"
      intro={[
        "Proteger es poner cerraduras a la puerta digital de tu negocio: contraseñas fuertes, verificación en 2 pasos y antivirus.",
        "Con pequeños hábitos y las herramientas correctas, evitás la mayoría de los ataques comunes.",
      ]}
      quickWins={[
        "Usá un gestor de contraseñas como Bitwarden y no repitas claves entre cuentas.",
        "Activá la verificación en 2 pasos con Google o Microsoft Authenticator.",
        "Mantené el antivirus activo (Windows Defender ya viene incluido).",
        "Usá un navegador como Brave o instalá uBlock Origin para frenar publicidad maliciosa.",
      ]}
    />
  ),
});
