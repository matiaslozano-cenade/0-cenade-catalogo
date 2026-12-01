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
      slug: "vmb",
      titulo: "VMB Ingeniería Estructural",
      descripcion:
        "Plataforma de gestión: seguimiento de licitaciones, panel de indicadores, horas y capacidad por proyecto, y posicionamiento de marca.",
      url: "https://vmb.demo.portalcenade.cl",
      principal: "Panel de indicadores",
      tipo: "app",
      icono: "Building2",
      hijos: [
        { slug: "vmb-licitaciones", titulo: "Seguimiento de licitaciones", descripcion: "Radar de oportunidades, ofertas por etapa, hitos y resultados frente a la competencia.", url: "https://vmb.demo.portalcenade.cl/#radar", tipo: "app", icono: "FolderKanban" },
        { slug: "vmb-indicadores", titulo: "Panel de indicadores", descripcion: "Cartera de ofertas, adjudicación, margen, horas, utilización y acuerdos de directorio.", url: "https://vmb.demo.portalcenade.cl/#indicadores", tipo: "tablero", icono: "BarChart3" },
        { slug: "vmb-proyectos", titulo: "Horas y capacidad", descripcion: "Horas presupuestadas y reales, margen por proyecto y carga futura por equipo.", url: "https://vmb.demo.portalcenade.cl/#proyectos", tipo: "tablero", icono: "Activity" },
        { slug: "vmb-marca", titulo: "Posicionamiento de marca", descripcion: "Menciones frente a otras oficinas, LinkedIn, sitio web, búsqueda y prensa.", url: "https://vmb.demo.portalcenade.cl/#marca", tipo: "tablero", icono: "TrendingUp" },
      ],
    },
    {
      slug: "erp",
      titulo: "ERP Comercial VMB",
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
