import type { Catalogo } from "./index";

const PE = "https://pe.hidrogistica.portalcenade.cl";

/** Hidrogistica — cliente 2. */
export const HIDROGISTICA: Catalogo = {
  cliente: "hidrogistica",
  nombre: "Hidrogistica",
  nodos: [
    {
      slug: "pe",
      titulo: "Plan Estratégico 2026-2028",
      descripcion:
        "Seguimiento del PE 2026-2028. 3 áreas (Servicio Mercado del Agua, Cadena de Suministro, Operación Logística), 73 acciones. Cada área tiene su propio panel con responsables, avances y bitácora.",
      url: PE,
      principal: "Resumen",
      tipo: "tablero",
      icono: "Target",
      hijos: [
        // Los slugs salen de 2_hidrogistica_pe2026_areas: son los que sirve el panel.
        { slug: "servicio-mercado-del-agua", titulo: "Servicio Mercado del Agua", descripcion: "Objetivos y acciones del área Servicio Mercado del Agua en el Plan Estratégico.", url: `${PE}/servicio-mercado-del-agua`, tipo: "tablero", icono: "Droplets" },
        { slug: "cadena-de-suministro", titulo: "Cadena de Suministro", descripcion: "Objetivos y acciones del área Cadena de Suministro en el Plan Estratégico.", url: `${PE}/cadena-de-suministro`, tipo: "tablero", icono: "Boxes" },
        { slug: "operacion-logistica", titulo: "Operación Logística", descripcion: "Objetivos y acciones del área Operación Logística en el Plan Estratégico.", url: `${PE}/operacion-logistica`, tipo: "tablero", icono: "Truck" },
      ],
    },
    {
      slug: "licitaciones",
      titulo: "Seguimiento de Licitaciones",
      descripcion:
        "Gestión de licitaciones con sus etapas, responsables y plazos. Carta Gantt de avance por licitación, detección de etapas atrasadas y edición en línea.",
      url: "https://licitaciones.hidrogistica.portalcenade.cl",
      tipo: "app",
      icono: "Gavel",
    },
    {
      slug: "flujos",
      titulo: "Flujos de procesos",
      descripcion:
        "Diagramas por área con sistemas, puntos críticos y propuestas, editables en línea con historial de versiones. Parte con el flujo de consumos y stock de químicos.",
      url: "https://flujos.hidrogistica.portalcenade.cl",
      tipo: "app",
      icono: "GitBranch",
    },
    {
      slug: "inventario",
      titulo: "Inventario de clientes",
      descripcion:
        "Entradas, salidas, traslados y ajustes del inventario que Hidrogistica guarda para sus clientes de operación logística. Stock por producto y ubicación, kardex con guía de despacho y descarga a Excel.",
      url: "https://inventario.hidrogistica.portalcenade.cl",
      tipo: "app",
      icono: "PackageSearch",
    },
  ],
};
