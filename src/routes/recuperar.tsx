import { createFileRoute } from "@tanstack/react-router";
import { PillarPage } from "@/components/PillarPage";

export const Route = createFileRoute("/recuperar")({
  head: () => ({
    meta: [
      { title: "Recuperar (NIST CSF) · Cuida tu Negocio" },
      { name: "description", content: "Función Recuperar del NIST CSF: tenga copias de seguridad y un plan para volver a operar si algo falla." },
    ],
  }),
  component: () => (
    <PillarPage
      pillar="recuperar"
      intro={[
        "Recuperar es la tercera función del NIST CSF y su red de seguridad: aunque haga todo bien, algo puede fallar. Con copias de seguridad y un plan de respaldo, usted no pierde su negocio.",
        "Lo importante es que las copias sean automáticas y estén guardadas en un lugar distinto al computador o celular original.",
      ]}
      quickWins={[
        "Active una copia automática de sus documentos en Google Drive u OneDrive.",
        "Guarde una copia mensual en un disco externo o en un servicio como Backblaze.",
        "Si borró algo sin querer, pruebe con Recuva (PC) o DiskDigger (celular).",
        "Escriba en un papel los pasos a seguir si le roban el celular o le falla el computador.",
      ]}
    />
  ),
});
