import { createFileRoute } from "@tanstack/react-router";
import { PillarPage } from "@/components/PillarPage";

export const Route = createFileRoute("/identificar")({
  head: () => ({
    meta: [
      { title: "Identificar · Cuida tu Negocio" },
      { name: "description", content: "Conocé qué proteger en tu negocio y detectá amenazas a tiempo con herramientas simples." },
    ],
  }),
  component: () => (
    <PillarPage
      pillar="identificar"
      intro={[
        "Identificar es el primer paso: saber qué datos, cuentas y dispositivos son importantes para que tu negocio siga funcionando.",
        "También significa detectar a tiempo si algo raro está pasando: una contraseña filtrada, un enlace sospechoso o un sitio web con virus.",
      ]}
      quickWins={[
        "Anota qué cuentas usas para trabajar (correo, redes, banco, ventas).",
        "Revisá si tu email ya se filtró alguna vez en Have I Been Pwned.",
        "Antes de abrir un archivo que te enviaron, escaneálo en VirusTotal.",
        "Verifica si tu sitio web tiene virus con Sucuri SiteCheck.",
      ]}
    />
  ),
});
