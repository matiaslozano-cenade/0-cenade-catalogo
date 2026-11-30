import type { Catalogo } from "./index";

const PE = "https://pe.ecoriles.portalcenade.cl";

/** Ecoriles — cliente 10. */
export const ECORILES: Catalogo = {
  cliente: "ecoriles",
  nombre: "Ecoriles",
  nodos: [
    {
      slug: "pe2025-2027",
      titulo: "Plan Estratégico 2025-2027",
      descripcion:
        "Estrategia de Crecimiento y Competitividad Sostenible: las 38 acciones del cuadro resumen con su objetivo, eje y KPI por año, más los nuevos KPI con su medición, el responsable y el porcentaje de avance de cada una.",
      url: PE,
      principal: "Cuadro resumen",
      tipo: "app",
      icono: "Target",
      hijos: [
        {
          slug: "resumen",
          titulo: "Avance del Plan Estratégico",
          descripcion:
            "Cuánto avanzó cada objetivo, qué acciones están en riesgo y cuáles siguen sin responsable asignado.",
          url: `${PE}/resumen`,
          tipo: "tablero",
          icono: "BarChart3",
        },
        {
          slug: "clientes",
          titulo: "Eje Clientes",
          descripcion:
            "Las 19 acciones de retención, nuevos mercados y portfolio de servicios. Responsable: Paolo Garcés.",
          url: `${PE}/clientes`,
          tipo: "tablero",
          icono: "Users",
        },
        {
          slug: "excelencia-operacional",
          titulo: "Eje Excelencia Operacional",
          descripcion:
            "Las 9 acciones de CMO, costos, cadena de suministro, ISO 9001 y cumplimiento normativo. Responsable: Guido Norambuena.",
          url: `${PE}/excelencia-operacional`,
          tipo: "tablero",
          icono: "Settings2",
        },
        {
          slug: "cultura",
          titulo: "Eje Cultura",
          descripcion:
            "Las 5 acciones de evolución cultural, diversidad, contrato Veolia PSS, sucesión y reciclaje. Responsable: Carlos Robles.",
          url: `${PE}/cultura`,
          tipo: "tablero",
          icono: "HeartHandshake",
        },
        {
          slug: "finanzas",
          titulo: "Eje Finanzas",
          descripcion:
            "Las 5 acciones de ingresos, EBITDA, flujo de caja, DSO e inversión. Responsable: Rodrigo Saavedra.",
          url: `${PE}/finanzas`,
          tipo: "tablero",
          icono: "Coins",
        },
      ],
    },
  ],
};
