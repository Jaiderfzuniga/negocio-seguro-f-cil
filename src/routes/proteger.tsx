import { createFileRoute } from "@tanstack/react-router";
import { PillarPage } from "@/components/PillarPage";

export const Route = createFileRoute("/proteger")({
  head: () => ({
    meta: [
      { title: "Proteger (NIST CSF) · Cuida tu Negocio" },
      { name: "description", content: "Función Proteger del NIST CSF: refuerce dispositivos, cuentas y datos de sus clientes con herramientas simples." },
    ],
  }),
  component: () => (
    <PillarPage
      pillar="proteger"
      intro={[
        "Proteger es la segunda función del NIST CSF: poner cerraduras a la puerta digital de su negocio con contraseñas fuertes, verificación en 2 pasos y antivirus.",
        "Con pequeños hábitos y las herramientas correctas, evita usted la mayoría de los ataques comunes que sufren los microcomercios.",
      ]}
      quickWins={[
        "Use un gestor de contraseñas como Bitwarden y no repita claves entre cuentas.",
        "Active la verificación en 2 pasos con Google o Microsoft Authenticator en su correo y redes.",
        "Mantenga el antivirus activo (Windows Defender ya viene incluido en su computador).",
        "Instale un navegador como Brave o la extensión uBlock Origin para frenar publicidad maliciosa.",
      ]}
    />
  ),
});
