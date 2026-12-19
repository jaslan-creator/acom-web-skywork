import { ROUTE_PATHS } from "../lib/index.ts";
import type { Brand, CatalogId, ProcessStep, Benefit, Category } from "../lib/index.ts";

/** Typed on CatalogId so a brand cannot link to a catalog that is not published. */
const catalogUrl = (id: CatalogId) => `${ROUTE_PATHS.CATALOGO}/${id}`;

/**
 * Data for the brands distributed by Acom Trading.
 *
 * 🚨 This array is the single source for the brand list. The footer in Layout.tsx used to
 * hard-code its own copy and drifted: it still advertised Zanotti on all 7 pages after the
 * brand was archived. Anything that lists brands reads from here.
 *
 * Zanotti was archived in Odoo on 2026-08-22 (120 templates) and discontinued commercially
 * back in nov-2024; Momentop took its slot (84 live SKUs, prefix MT-, since 2026-08-22).
 * Newell/Sanford is NOT commercialised and does not belong here.
 * Beifa joined the portfolio on 2026-11-01 (founder), with its own published catalog.
 */
export const brands: Brand[] = [
  {
    id: "bambary",
    name: "Bambary",
    logo: "/images/brands/bambary.webp",
    headline: "Productos escolares y de manualidades diseñados para alta rotación.",
    description: "Ideal para librerías y papelerías que buscan volumen, variedad y reposición constante.",
    cta: "Ver el catálogo Bambary",
    catalogUrl: catalogUrl("bambary"),
    banner: "/images/banners/bambary.webp"
  },
  {
    id: "pelikan",
    name: "Pelikan",
    logo: "/images/brands/pelikan.svg",
    headline: "Marca internacional reconocida en escritura y oficina.",
    description: "Confianza, calidad y prestigio que facilitan la venta en punto comercial.",
    cta: "Ver el catálogo Pelikan",
    catalogUrl: catalogUrl("pelikan"),
    banner: "/images/banners/pelikan.webp"
  },
  {
    id: "sanremo",
    name: "Sanremo",
    logo: "/images/brands/sanremo.svg",
    headline: "Soluciones funcionales para el hogar.",
    description: "Productos de alta utilidad y buena rotación.",
    cta: "Ver el catálogo Sanremo",
    catalogUrl: catalogUrl("sanremo"),
    banner: "/images/banners/sanremo.webp"
  },
  {
    id: "momentop",
    name: "Momentop",
    logo: "/images/brands/momentop.svg",
    headline: "Termos, vasos térmicos, cavas y neveras portátiles.",
    description: "Una categoría de ticket alto y venta durante todo el año, para ampliar tu portafolio.",
    cta: "Ver el catálogo Momentop",
    catalogUrl: catalogUrl("momentop"),
    banner: "/images/banners/momentop.webp"
  },
  {
    id: "beifa",
    name: "Beifa",
    logo: "/images/brands/beifa.webp",
    headline: "Bolígrafos, marcadores y útiles de oficina de alta rotación.",
    description: "Escritura y oficina a buen precio, más bolsas de regalo para las temporadas fuertes.",
    cta: "Ver el catálogo Beifa",
    catalogUrl: catalogUrl("beifa"),
    banner: "/images/banners/beifa.webp"
  }
];

/**
 * Product categories distributed by Acom Trading.
 *
 * `as const satisfies` closes the union: `CategoryId` below is derived from these ids, and the
 * icon/image maps in Home.tsx are keyed by it. Adding a category without its icon stops
 * compiling instead of rendering an empty white badge at runtime.
 *
 * 🚫 "Confección y Mercería" is deliberately absent (founder, 2026-08-23): 121 real SKUs that
 * speak to a different buyer. Recorded so nobody re-discovers it as a bug.
 */
export const categories = [
  {
    id: "escolar",
    label: "Escolar",
    prose: "escolares",
    description: "Cuadernos, lápices y útiles de alta rotación para la temporada escolar.",
    path: ROUTE_PATHS.ESCOLAR,
  },
  {
    id: "oficina",
    label: "Oficina",
    prose: "de oficina",
    description: "Escritura, organización y suministros para abastecer al canal corporativo.",
    path: ROUTE_PATHS.OFICINA,
  },
  {
    id: "manualidades",
    label: "Manualidades",
    prose: "manualidades",
    description: "Pinturas, marcadores y materiales creativos con gran salida en aula y hogar.",
    path: ROUTE_PATHS.MANUALIDADES,
  },
  {
    id: "hogar",
    label: "Hogar",
    prose: "hogar",
    description: "Productos funcionales de uso diario que amplían tu ticket promedio.",
    path: ROUTE_PATHS.HOGAR,
  },
  {
    id: "termos-cavas",
    label: "Termos y Cavas",
    prose: "termos y cavas",
    description: "Botellas y vasos térmicos, cavas y neveras portátiles que se venden todo el año.",
    path: ROUTE_PATHS.TERMOS_Y_CAVAS,
  }
] as const satisfies readonly Category[];

/** Closed union of category ids, derived from the array above. */
export type CategoryId = (typeof categories)[number]["id"];

/**
 * The category list as it reads inside a sentence, with a Spanish list join.
 * Every prose enumeration on the site uses this, so it cannot fall out of sync with the grid.
 */
export function categoriesProse(): string {
  const parts = categories.map((c) => c.prose);
  return `${parts.slice(0, -1).join(", ")} y ${parts[parts.length - 1]}`;
}

/**
 * Where ACOM ships, grouped by the 9 real sales regions.
 *
 * Mirrored from the territory map that the ERP actually uses
 * (`zentral-erp-sync/core/zone_map.py`: 9 regions, 38 zones) so the site never names a plaza
 * that is not served. Cities — not regions — because "distribuidora mayorista Maracaibo" is
 * what people search; "Región Insular" is not.
 *
 * This adds no promise: the top banner already commits to free nationwide shipping on every
 * page, and that stands (founder, 2026-08-23).
 */
export const coverage = [
  { region: "Capital", cities: ["Caracas", "Los Teques", "La Guaira"] },
  { region: "Central", cities: ["Valencia", "Maracay", "Puerto Cabello"] },
  { region: "Centro Occidente", cities: ["Barquisimeto", "San Felipe", "Punto Fijo", "Acarigua"] },
  { region: "Zuliana", cities: ["Maracaibo", "Cabimas", "Ciudad Ojeda"] },
  { region: "Andina", cities: ["Mérida", "Valera", "San Cristóbal", "El Vigía"] },
  { region: "Oriental", cities: ["Barcelona", "Puerto La Cruz", "Maturín", "Cumaná", "El Tigre"] },
  { region: "Los Llanos", cities: ["Barinas", "Valle de la Pascua", "San Fernando de Apure"] },
  { region: "Guayana", cities: ["Puerto Ordaz", "Ciudad Bolívar"] },
  { region: "Insular", cities: ["Porlamar"] }
] as const;

/**
 * Steps explaining the wholesale purchasing process
 */
export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: "Contacto Inicial",
    description: "Contáctanos por WhatsApp o formulario para iniciar la gestión."
  },
  {
    number: 2,
    title: "Evaluación de Negocio",
    description: "Un asesor evalúa tu tipo de negocio para ofrecerte la mejor solución."
  },
  {
    number: 3,
    title: "Catálogos y Precios",
    description: "Recibes catálogos actualizados y precios competitivos para mayoristas."
  },
  {
    number: 4,
    title: "Pedido y Despacho",
    description: "Realizas tu pedido y coordinamos el despacho confiable a nivel nacional."
  }
];

/**
 * Key value propositions for Acom Trading
 */
export const benefits: Benefit[] = [
  {
    title: "Marcas originales",
    description: "Bambary, Pelikan, Sanremo, Momentop y Beifa para el canal mayorista."
  },
  {
    title: "Venta exclusiva al mayor",
    description: "Enfoque total en el canal B2B: librerías, papelerías y cadenas."
  },
  {
    title: "Portafolio probado",
    description: "Marcas con demanda comprobada y alta rotación en el mercado venezolano."
  },
  {
    title: "Atención comercial directa",
    description: "Asesoría personalizada sin intermediarios ni complicaciones."
  },
  {
    title: "Distribución nacional",
    description: "Logística eficiente y despacho garantizado a toda Venezuela."
  }
];
