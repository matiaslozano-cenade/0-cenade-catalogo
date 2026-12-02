import type { Catalogo } from "./index";

/** Mardones — cliente 7. Dos divisiones, cada una con su plan estratégico. */
export const MARDONES: Catalogo = {
  cliente: "mardones",
  nombre: "Mardones",
  nodos: [
    {
      slug: "rentacomercial",
      titulo: "Renta Comercial",
      descripcion:
        "Herramientas internas de la división de Renta Comercial de Mardones.",
      tipo: "app",
      icono: "Store",
      hijos: [
        {
          slug: "web",
          titulo: "Sitio Web",
          descripcion:
            "Nuevo desarrollo del sitio mardonesrc.cl: réplica exacta del sitio actual como punto de partida.",
          url: "https://mrc.mardones.portalcenade.cl",
          tipo: "app",
          icono: "Globe",
        },
        {
          // El slug queda en "arriendos": es la llave de permisos de
          // usuarios.apps, no el nombre que se muestra.
          slug: "arriendos",
          titulo: "Indicadores",
          descripcion:
            "Ocupación, contratos, facturación, recaudación y morosidad de las 343 unidades, leídos de la plataforma bheed.",
          url: "https://indicadores.mardones.portalcenade.cl",
          tipo: "app",
          icono: "Building2",
        },
        // El PE de cada división tiene slug propio de primer nivel (pemrc /
        // peespi), así que va como nodo suelto además de colgar acá.
        {
          slug: "pe",
          titulo: "Plan Estratégico 2026", descripcion: "Seguimiento de los 4 pilares y 34 acciones del PE 2026 de Renta Comercial.",
          url: "https://pemrc.mardones.portalcenade.cl",
          tipo: "tablero",
          icono: "Target",
        },
      ],
    },
    {
      slug: "espacioinmobiliario",
      titulo: "Espacio Inmobiliario",
      descripcion:
        "Herramientas internas de la división de Espacio Inmobiliario de Mardones.",
      tipo: "app",
      icono: "Building2",
      hijos: [
        {
          slug: "web",
          titulo: "Sitio Web",
          descripcion:
            "Nuevo desarrollo del sitio espacio-inmobiliario.cl: réplica exacta del marketplace actual como punto de partida.",
          url: "https://espi.mardones.portalcenade.cl",
          tipo: "app",
          icono: "Globe",
        },
        {
          // Mismo panel que en Renta Comercial (pedido de Matías 2026-12-02).
          slug: "arriendos",
          titulo: "Indicadores",
          descripcion:
            "Ocupación, contratos, facturación, recaudación y morosidad, leídos de la plataforma Beheed y actualizados cada 15 minutos.",
          url: "https://indicadores.mardones.portalcenade.cl",
          tipo: "app",
          icono: "Building2",
        },
        {
          slug: "pe",
          titulo: "Plan Estratégico 2026", descripcion: "Seguimiento del PE 2026 de Espacio Inmobiliario: 4 pilares, 31 acciones con avance, responsables y notas.",
          url: "https://peespi.mardones.portalcenade.cl",
          tipo: "tablero",
          icono: "Target",
        },
      ],
    },
    // Herramientas de trabajo diario: van como rama propia, no dentro de la
    // división (pedido de Matías 2026-10-21).
    {
      slug: "herramientas",
      titulo: "Herramientas",
      descripcion: "Herramientas de trabajo diario del grupo.",
      tipo: "app",
      icono: "Wrench",
      hijos: [
        {
          slug: "banco",
          titulo: "Libro Banco",
          descripcion:
            "Cartolas bancarias de las sociedades: carga semanal, clasificación asistida de movimientos y cruce con el control de gastos.",
          url: "https://banco.mardones.portalcenade.cl",
          tipo: "app",
          icono: "Landmark",
        },
        {
          slug: "restituciones",
          titulo: "Restituciones",
          descripcion:
            "Seguimiento de los locales devueltos de Espacio Inmobiliario: 11 etapas con plazo y responsable, fotos por etapa, garantía y semáforo de atrasos.",
          url: "https://restituciones.mardones.portalcenade.cl",
          tipo: "app",
          icono: "ClipboardList",
        },
        {
          slug: "analiticaweb",
          titulo: "Analítica web",
          descripcion:
            "Visitas, posicionamiento en Google y revisión SEO diaria de mardonesrc.cl y espacio-inmobiliario.cl.",
          url: "https://analiticaweb.mardones.portalcenade.cl",
          tipo: "app",
          icono: "Globe",
        },
      ],
    },
    {
      slug: "planrrhh",
      titulo: "Plan de Acción RRHH",
      descripcion:
        "Plan de RRHH y Cultura Organizacional: 6 etapas con % de avance, comentarios y responsables, editable en vivo.",
      url: "https://planrrhh.mardones.portalcenade.cl",
      tipo: "app",
      icono: "Users",
    },
    {
      slug: "clima",
      titulo: "Encuesta de Clima Laboral",
      descripcion:
        "Encuesta anónima de clima laboral: comparte el link con el equipo para responder, y revisa los resultados agregados desde el panel admin.",
      url: "https://clima.mardones.portalcenade.cl",
      tipo: "app",
      icono: "HeartHandshake",
    },
    // Los planes también existen como rama propia: hay cuentas con permiso
    // 'pemrc'/'peespi' y no sobre la división completa.
    {
      slug: "pemrc",
      titulo: "PE Renta Comercial",
      url: "https://pemrc.mardones.portalcenade.cl",
      tipo: "tablero",
      icono: "Target",
      oculto: true,
    },
    {
      slug: "peespi",
      titulo: "PE Espacio Inmobiliario",
      url: "https://peespi.mardones.portalcenade.cl",
      tipo: "tablero",
      icono: "Target",
      oculto: true,
    },
  ],
};
