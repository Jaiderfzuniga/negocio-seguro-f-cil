import { createFileRoute } from "@tanstack/react-router";
import { PillarPage } from "@/components/PillarPage";

export const Route = createFileRoute("/recuperar")({
  head: () => ({
    meta: [
      { title: "Recuperar · Cuida tu Negocio" },
      { name: "description", content: "Tené copias de seguridad y planes de restauración para volver a operar rápido si algo falla." },
    ],
  }),
  component: () => (
    <PillarPage
      pillar="recuperar"
      intro={[
        "Recuperar es tu red de seguridad: aunque hagas todo bien, algo puede fallar. Con backups y planes de respaldo, no perdés tu negocio.",
        "Lo importante es que las copias sean automáticas y estén guardadas en un lugar distinto al equipo original.",
      ]}
      quickWins={[
        "Activá una copia automática de tus documentos en Google Drive u OneDrive.",
        "Guardá una copia mensual en un disco externo o servicio como Backblaze.",
        "Si borraste algo sin querer, prueba con Recuva (PC) o DiskDigger (móvil).",
        "Escribe en un papel los pasos a seguir si te roban el celular o falla la PC.",
      ]}
    />
  ),
});
