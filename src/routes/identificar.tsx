import { createFileRoute } from "@tanstack/react-router";
import { PillarPage } from "@/components/PillarPage";

export const Route = createFileRoute("/identificar")({
  head: () => ({
    meta: [
      { title: "Identificar (NIST CSF) · Cuida tu Negocio" },
      { name: "description", content: "Función Identificar del NIST CSF: conozca qué proteger en su microcomercio y detecte amenazas a tiempo." },
    ],
  }),
  component: () => (
    <PillarPage
      pillar="identificar"
      intro={[
        "Identificar es el primer paso del marco NIST CSF: saber qué datos, cuentas y dispositivos son importantes para que su negocio siga funcionando día a día.",
        "También significa detectar a tiempo si algo raro está pasando: una contraseña filtrada, un enlace sospechoso enviado por WhatsApp o un sitio web que pretende engañar a sus clientes.",
      ]}
      quickWins={[
        "Anote qué cuentas usa para trabajar (correo, redes sociales, banco, aplicación de ventas o domicilios).",
        "Revise en Have I Been Pwned si su correo ya se filtró alguna vez.",
        "Antes de abrir un archivo que le enviaron por WhatsApp o correo, analícelo en VirusTotal.",
        "Si tiene página web para su tienda, verifique con Sucuri SiteCheck que no tenga virus.",
      ]}
    />
  ),
});
