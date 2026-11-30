import type { Catalogo } from "./index";

const IND = "https://indicadores.demo.portalcenade.cl";

/** Demo — cliente 8. Portal demostrativo con datos inventados. */
export const DEMO: Catalogo = {
  cliente: "demo",
  nombre: "Demo",
  nodos: [
    {
      slug: "indicadores",
      titulo: "Indicadores de Gestión",
      descripcion:
        "Dashboards ejecutivos de Finanzas (EERR, balance, flujo de caja, KPIs) y de Productividad y Operaciones. Gráficos con etiquetas y detalle por período.",
      url: IND,
      principal: "Resumen ejecutivo",
      tipo: "tablero",
      icono: "BarChart3",
      hijos: [
        { slug: "finanzas", titulo: "Finanzas", descripcion: "EERR, balance y flujo de caja.", url: `${IND}/finanzas`, tipo: "tablero", icono: "Wallet" },
        { slug: "operaciones", titulo: "Operaciones", descripcion: "Productividad y operaciones.", url: `${IND}/operaciones`, tipo: "tablero", icono: "Settings2" },
      ],
    },
    {
      slug: "erp",
      titulo: "ERP Comercial VMP",
      descripcion:
        "CRM sincronizado con Zoho e indicadores en vivo, junto a marketing consolidado: campañas, sitio web, SEO y redes, de la campaña a la venta.",
      url: "https://erp.demo.portalcenade.cl",
      principal: "Tablero en vivo",
      tipo: "app",
      icono: "HeartHandshake",
      hijos: [
        { slug: "erp-pipeline", titulo: "Pipeline", descripcion: "Oportunidades por etapa desde Zoho CRM.", url: "https://erp.demo.portalcenade.cl/#pipeline", tipo: "app", icono: "FolderKanban" },
        { slug: "erp-campanas", titulo: "Campañas", descripcion: "Meta, Google y LinkedIn: inversión, leads, ventas y retorno.", url: "https://erp.demo.portalcenade.cl/#campanas", tipo: "tablero", icono: "Megaphone" },
        { slug: "erp-web", titulo: "Sitio web", descripcion: "Tráfico, fuentes y páginas que generan leads.", url: "https://erp.demo.portalcenade.cl/#web", tipo: "tablero", icono: "Globe" },
        { slug: "erp-seo", titulo: "SEO", descripcion: "Posiciones, palabras clave y salud técnica.", url: "https://erp.demo.portalcenade.cl/#seo", tipo: "tablero", icono: "TrendingUp" },
      ],
    },
    {
      slug: "scada",
      titulo: "Centro de control SCADA",
      descripcion: "Monitoreo eléctrico en vivo, alarmas, mantenimiento, EERR por proyecto y turnos 24/7.",
      url: "https://scada.demo.portalcenade.cl",
      tipo: "app",
      icono: "Activity",
    },
    {
      slug: "ticketera",
      titulo: "Mesa de solicitudes y emergencias",
      descripcion: "Ticketera que centraliza solicitudes y emergencias de todas las sedes: SLA, escalamiento, protocolos e indicadores en vivo.",
      url: "https://ticketera.demo.portalcenade.cl",
      tipo: "app",
      icono: "Ticket",
    },
    {
      slug: "pe2026",
      titulo: "Plan Estratégico 2026", descripcion: "Pilares, acciones y etapas con responsables y % de avance.",
      url: "https://pe2026.demo.portalcenade.cl",
      tipo: "tablero",
      icono: "Target",
    },
    {
      slug: "bodega3d",
      titulo: "Bodega 3D en vivo", descripcion: "Visualización 3D de la ocupación del centro de distribución.",
      url: "https://bodega3d.demo.portalcenade.cl",
      tipo: "app",
      icono: "Boxes",
    },
  ],
};
