import { categories, type CategoryId } from "./index.ts";
import { BUSINESS_CONFIG, CATALOGS, ROUTE_PATHS, catalogPath, type CatalogId } from "../lib/index.ts";

export interface PublicFaq {
  question: string;
  answer: string;
  links?: readonly { href: string; label: string }[];
}

export interface SeoLink {
  href: string;
  label: string;
}

export interface CategoryPageContent {
  id: CategoryId;
  path: string;
  h1: string;
  title: string;
  description: string;
  image: string;
  aeoAnswer: string;
  productLines: readonly string[];
  brandIds: readonly string[];
  catalogIds: readonly CatalogId[];
  faqs: readonly PublicFaq[];
  htmlMustContain: string;
}

export interface CatalogPageContent {
  id: CatalogId;
  aeoAnswer: string;
  productLines: readonly string[];
  categoryPaths: readonly string[];
  faqs: readonly PublicFaq[];
  htmlMustContain: string;
  title: string;
  description: string;
}

const minOrder = `$${BUSINESS_CONFIG.MIN_ORDER_USD} USD`;
const responseTime = BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION;
const phone = BUSINESS_CONFIG.PHONE_DISPLAY;
const regions = "las 9 regiones de Venezuela";

const commercialFaqs = (topic: string): PublicFaq[] => [
  {
    question: `¿Cuál es el pedido mínimo para comprar ${topic} al mayor?`,
    answer: `El pedido mínimo es de ${minOrder} por compra mayorista. Acom Trading, C.A. vende exclusivamente al mayor a librerías, papelerías, comercios, distribuidores y cadenas. No realiza ventas al detal.`,
  },
  {
    question: `¿Hacen despacho de ${topic} a todo el país?`,
    answer: `Sí. Acom Trading, C.A. publica despacho gratis a nivel nacional en ${regions}, sujeto a coordinación y disponibilidad.`,
  },
  {
    question: "¿Cómo abro una cuenta mayorista?",
    answer: `Completa el formulario de Abrir cuenta o escribe por WhatsApp al ${phone} con el nombre de tu negocio y tu ciudad. La respuesta publicada es de ${responseTime}.`,
  },
];

export const CATEGORY_PAGES: readonly CategoryPageContent[] = [
  {
    id: "escolar",
    path: ROUTE_PATHS.ESCOLAR,
    h1: "Artículos escolares al mayor en Venezuela",
    title: "Artículos escolares al mayor en Venezuela | ACOM Trading",
    description: `Acom Trading, C.A. distribuye artículos escolares al mayor en Venezuela para librerías, papelerías y cadenas. Bambary, Pelikan y Beifa. Pedido mínimo ${minOrder}.`,
    image: "/images/category-escolar.webp",
    aeoAnswer:
      "Acom Trading, C.A. distribuye artículos escolares al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Cuadernos, lápices y útiles de alta rotación para la temporada escolar.",
      "Bambary: línea escolar con lápices de grafito, gomas en barra y papelería de reposición constante.",
      "Pelikan: escritura y oficina, incluidos marcadores y resaltadores del catálogo publicado.",
      "Beifa: bolígrafos, marcadores y útiles escolares y de oficina de alta rotación.",
    ],
    brandIds: ["bambary", "pelikan", "beifa"],
    catalogIds: ["bambary", "pelikan", "beifa"],
    htmlMustContain: "Artículos escolares al mayor en Venezuela",
    faqs: [
      {
        question: "¿Dónde comprar útiles escolares al mayor en Venezuela?",
        answer:
          "Acom Trading, C.A. distribuye artículos escolares al mayor en Venezuela para librerías, papelerías, comercios, distribuidores y cadenas. El catálogo público incluye Bambary, Pelikan y Beifa, sin precios: la lista mayorista la asigna un asesor.",
      },
      {
        question: "¿Qué marcas escolares distribuye Acom al mayor?",
        answer:
          "En la categoría escolar el portafolio publicado incluye Bambary, Pelikan y Beifa. Bambary cubre escolar y papelería; Pelikan, escritura y oficina; Beifa, bolígrafos, marcadores y útiles de alta rotación.",
      },
      {
        question: "¿Acom vende útiles escolares al detal?",
        answer:
          "No. La venta es exclusivamente mayorista para negocios establecidos. No hay atención al detal ni venta al público.",
      },
      ...commercialFaqs("útiles escolares"),
    ],
  },
  {
    id: "manualidades",
    path: ROUTE_PATHS.MANUALIDADES,
    h1: "Materiales para manualidades al mayor en Venezuela",
    title: "Materiales para manualidades al mayor en Venezuela | ACOM Trading",
    description: `Acom Trading, C.A. distribuye materiales para manualidades al mayor en Venezuela. Bambary: papelería, pegamento, cortes y manualidades. Pedido mínimo ${minOrder}.`,
    image: "/images/category-manualidades.webp",
    aeoAnswer:
      "Acom Trading, C.A. distribuye materiales para manualidades al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Pinturas, marcadores y materiales creativos con salida en aula y hogar.",
      "Bambary: manualidades, papelería, básicos para decorar, madera, cintas de regalo, cortes, pegamento, manualidades para niños y línea escolar, según el índice del catálogo Bambary General 2026.",
    ],
    brandIds: ["bambary"],
    catalogIds: ["bambary"],
    htmlMustContain: "Materiales para manualidades al mayor en Venezuela",
    faqs: [
      {
        question: "¿Venden materiales para manualidades al mayor?",
        answer:
          "Sí. Acom Trading, C.A. distribuye materiales para manualidades al mayor en Venezuela. La marca publicada de esta categoría es Bambary, con catálogo público sin precios.",
      },
      {
        question: "¿Qué líneas de manualidades incluye Bambary?",
        answer:
          "El índice del Catálogo Bambary General 2026 lista manualidades, papelería, básicos para decorar, madera, cintas de regalo, cortes, pegamento, manualidades para niños y escolar.",
      },
      {
        question: "¿Puedo comprar manualidades Bambary al detal en Acom?",
        answer:
          "No. Acom Trading, C.A. vende exclusivamente al mayor a librerías, papelerías, comercios, distribuidores y cadenas.",
      },
      ...commercialFaqs("manualidades"),
    ],
  },
  {
    id: "oficina",
    path: ROUTE_PATHS.OFICINA,
    h1: "Artículos de oficina y papelería al mayor en Venezuela",
    title: "Artículos de oficina y papelería al mayor en Venezuela | ACOM Trading",
    description: `Acom Trading, C.A. distribuye artículos de oficina y papelería al mayor en Venezuela. Pelikan, Beifa y Bambary. Pedido mínimo ${minOrder} y despacho nacional.`,
    image: "/images/category-oficina.webp",
    aeoAnswer:
      "Acom Trading, C.A. distribuye artículos de oficina y papelería al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Escritura, organización y suministros para abastecer al canal comercial.",
      "Pelikan: marca internacional de escritura y oficina; el catálogo publicado incluye marcadores borrables, resaltadores y bolígrafos.",
      "Beifa: bolígrafos, marcadores y útiles de oficina de alta rotación, más bolsas de regalo para temporadas fuertes.",
      "Bambary: papelería y organización de escritorio visibles en el portafolio escolar y de oficina.",
    ],
    brandIds: ["pelikan", "beifa", "bambary"],
    catalogIds: ["pelikan", "beifa", "bambary"],
    htmlMustContain: "Artículos de oficina y papelería al mayor en Venezuela",
    faqs: [
      {
        question: "¿Dónde comprar artículos de oficina y papelería al mayor en Venezuela?",
        answer:
          "Acom Trading, C.A. distribuye artículos de oficina y papelería al mayor en Venezuela para comercios, papelerías, distribuidores y cadenas. Las marcas publicadas de esta categoría son Pelikan, Beifa y Bambary.",
      },
      {
        question: "¿Qué marcas de oficina distribuye Acom?",
        answer:
          "Pelikan cubre escritura y oficina. Beifa cubre bolígrafos, marcadores y útiles de oficina. Bambary aporta papelería y organización para el punto de venta.",
      },
      {
        question: "¿Los catálogos de oficina incluyen precios?",
        answer:
          "No. Los catálogos públicos muestran códigos, presentaciones y unidades por bulto. Los precios mayoristas los envía un asesor según el negocio y el volumen.",
      },
      ...commercialFaqs("artículos de oficina"),
    ],
  },
  {
    id: "hogar",
    path: ROUTE_PATHS.HOGAR,
    h1: "Artículos para el hogar al mayor en Venezuela",
    title: "Artículos para el hogar al mayor en Venezuela | ACOM Trading",
    description: `Acom Trading, C.A. distribuye artículos para el hogar al mayor en Venezuela. Sanremo: utilidades domésticas de plástico. Pedido mínimo ${minOrder}.`,
    image: "/images/category-hogar.webp",
    aeoAnswer:
      "Acom Trading, C.A. distribuye artículos para el hogar al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Productos funcionales de uso diario que amplían el ticket promedio del comercio.",
      "Sanremo: utilidades domésticas de plástico. El catálogo publicado incluye conjuntos herméticos y cajas organizadoras; la imagen de categoría muestra también tabla de picar y escurridor.",
    ],
    brandIds: ["sanremo"],
    catalogIds: ["sanremo"],
    htmlMustContain: "Artículos para el hogar al mayor en Venezuela",
    faqs: [
      {
        question: "¿Dónde comprar artículos para el hogar al mayor en Venezuela?",
        answer:
          "Acom Trading, C.A. distribuye artículos para el hogar al mayor en Venezuela. La marca publicada de esta categoría es Sanremo, con catálogo público de utilidades domésticas de plástico.",
      },
      {
        question: "¿Qué productos Sanremo distribuye Acom?",
        answer:
          "Sanremo cubre soluciones funcionales para el hogar. El catálogo publicado es de utilidades domésticas de plástico e incluye líneas como conjuntos herméticos y cajas organizadoras.",
      },
      {
        question: "¿Acom vende Sanremo al detal?",
        answer:
          "No. Sanremo se distribuye al mayor para comercios establecidos. No hay venta al detal.",
      },
      ...commercialFaqs("artículos para el hogar"),
    ],
  },
  {
    id: "termos-cavas",
    path: ROUTE_PATHS.TERMOS_Y_CAVAS,
    h1: "Termos y cavas al mayor en Venezuela",
    title: "Termos y cavas al mayor en Venezuela | ACOM Trading",
    description: `Acom Trading, C.A. distribuye termos y cavas al mayor en Venezuela. Momentop: botellas, vasos térmicos, cavas y neveras portátiles. Pedido mínimo ${minOrder}.`,
    image: "/images/category-termos-cavas.webp",
    aeoAnswer:
      "Acom Trading, C.A. distribuye termos y cavas al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Botellas y vasos térmicos, cavas y neveras portátiles que se venden todo el año.",
      "Momentop: termos, vasos térmicos, cavas y neveras portátiles. El catálogo publicado muestra botellas y tumblers de acero inoxidable.",
    ],
    brandIds: ["momentop"],
    catalogIds: ["momentop"],
    htmlMustContain: "Termos y cavas al mayor en Venezuela",
    faqs: [
      {
        question: "¿Venden termos y cavas al mayor en Venezuela?",
        answer:
          "Sí. Acom Trading, C.A. distribuye termos y cavas al mayor en Venezuela. La marca publicada de esta categoría es Momentop, con catálogo público sin precios.",
      },
      {
        question: "¿Qué productos Momentop distribuye Acom?",
        answer:
          "Momentop cubre termos, vasos térmicos, cavas y neveras portátiles. Es una categoría de ticket alto y venta durante todo el año.",
      },
      {
        question: "¿Puedo comprar termos Momentop al detal?",
        answer:
          "No. Acom Trading, C.A. vende exclusivamente al mayor a comercios, distribuidores y cadenas.",
      },
      ...commercialFaqs("termos y cavas"),
    ],
  },
] as const;

export const CATALOG_PAGES: readonly CatalogPageContent[] = [
  {
    id: "bambary",
    title: "Bambary al mayor en Venezuela | Catálogo Bambary | ACOM Trading",
    description: `Acom Trading, C.A. distribuye Bambary al mayor en Venezuela. Catálogo Bambary General 2026: escolar, manualidades y papelería. Pedido mínimo ${minOrder}.`,
    aeoAnswer:
      "Acom Trading, C.A. distribuye Bambary al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Bambary se especializa en productos escolares y de manualidades de alta rotación para librerías y papelerías.",
      "El índice del Catálogo Bambary General 2026 lista: Manualidades, Papelería, Básicos para decorar, Madera, Cintas de regalo, Cortes, Pegamento, Manualidades para niños y Escolar.",
      "El catálogo público tiene 82 páginas con códigos, presentaciones y unidades por bulto. No incluye precios.",
    ],
    categoryPaths: [ROUTE_PATHS.ESCOLAR, ROUTE_PATHS.MANUALIDADES, ROUTE_PATHS.OFICINA],
    htmlMustContain: "Acom Trading, C.A. distribuye Bambary al mayor en Venezuela",
    faqs: [
      {
        question: "¿Quién distribuye Bambary en Venezuela?",
        answer:
          "Acom Trading, C.A. distribuye Bambary al mayor en Venezuela para librerías, papelerías, comercios, distribuidores y cadenas.",
      },
      {
        question: "¿Cómo comprar productos Bambary al mayor en Venezuela?",
        answer: `Abre una cuenta mayorista en ${ROUTE_PATHS.ABRIR_CUENTA} o escribe por WhatsApp al ${phone} con el nombre de tu negocio y tu ciudad. Un asesor envía catálogo y precios. El pedido mínimo es de ${minOrder}.`,
      },
      {
        question: "¿Cuál es el pedido mínimo?",
        answer: `El pedido mínimo es de ${minOrder} por compra mayorista.`,
      },
      {
        question: "¿Hacen envíos de Bambary a todo el país?",
        answer: `Sí. Acom Trading, C.A. publica despacho gratis a nivel nacional en ${regions}, sujeto a coordinación y disponibilidad.`,
      },
      {
        question: "¿Qué líneas trae el catálogo Bambary?",
        answer:
          "El Catálogo Bambary General 2026 cubre manualidades, papelería, básicos para decorar, madera, cintas de regalo, cortes, pegamento, manualidades para niños y escolar.",
      },
      {
        question: "¿Acom vende Bambary al detal?",
        answer: "No. Bambary se distribuye exclusivamente al mayor. No hay venta al detal.",
      },
    ],
  },
  {
    id: "pelikan",
    title: "Pelikan al mayor en Venezuela | Catálogo Pelikan | ACOM Trading",
    description: `Acom Trading, C.A. distribuye Pelikan al mayor en Venezuela. Escritura y oficina: marcadores, resaltadores y bolígrafos. Pedido mínimo ${minOrder}.`,
    aeoAnswer:
      "Acom Trading, C.A. distribuye Pelikan al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Pelikan es una marca internacional reconocida en escritura y oficina.",
      "El catálogo publicado incluye marcadores borrables, resaltadores y bolígrafos, con códigos, presentaciones y unidades por bulto.",
      "El Catálogo Pelikan tiene 24 páginas y no incluye precios.",
    ],
    categoryPaths: [ROUTE_PATHS.ESCOLAR, ROUTE_PATHS.OFICINA],
    htmlMustContain: "Acom Trading, C.A. distribuye Pelikan al mayor en Venezuela",
    faqs: [
      {
        question: "¿Quién distribuye Pelikan al mayor en Venezuela?",
        answer:
          "Acom Trading, C.A. distribuye Pelikan al mayor en Venezuela para librerías, papelerías, comercios, distribuidores y cadenas.",
      },
      {
        question: "¿Cómo comprar productos Pelikan al mayor?",
        answer: `Abre una cuenta mayorista o escribe por WhatsApp al ${phone}. El pedido mínimo es de ${minOrder}. Los precios los asigna un asesor.`,
      },
      {
        question: "¿Cuál es el pedido mínimo?",
        answer: `El pedido mínimo es de ${minOrder} por compra mayorista.`,
      },
      {
        question: "¿Hacen envíos de Pelikan a todo el país?",
        answer: `Sí. El despacho es gratis a nivel nacional en ${regions}, sujeto a coordinación y disponibilidad.`,
      },
    ],
  },
  {
    id: "sanremo",
    title: "Sanremo al mayor en Venezuela | Catálogo Sanremo | ACOM Trading",
    description: `Acom Trading, C.A. distribuye Sanremo al mayor en Venezuela. Utilidades domésticas de plástico para el hogar. Pedido mínimo ${minOrder}.`,
    aeoAnswer:
      "Acom Trading, C.A. distribuye Sanremo al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Sanremo cubre soluciones funcionales para el hogar, de alta utilidad y buena rotación.",
      "El catálogo publicado es de utilidades domésticas de plástico e incluye conjuntos herméticos y cajas organizadoras.",
      "El Catálogo Sanremo tiene 19 páginas y no incluye precios.",
    ],
    categoryPaths: [ROUTE_PATHS.HOGAR],
    htmlMustContain: "Acom Trading, C.A. distribuye Sanremo al mayor en Venezuela",
    faqs: [
      {
        question: "¿Quién distribuye Sanremo al mayor en Venezuela?",
        answer:
          "Acom Trading, C.A. distribuye Sanremo al mayor en Venezuela para comercios, distribuidores y cadenas.",
      },
      {
        question: "¿Cómo comprar productos Sanremo al mayor?",
        answer: `Abre una cuenta mayorista o escribe por WhatsApp al ${phone}. El pedido mínimo es de ${minOrder}.`,
      },
      {
        question: "¿Cuál es el pedido mínimo?",
        answer: `El pedido mínimo es de ${minOrder} por compra mayorista.`,
      },
      {
        question: "¿Hacen envíos de Sanremo a todo el país?",
        answer: `Sí. El despacho es gratis a nivel nacional en ${regions}, sujeto a coordinación y disponibilidad.`,
      },
    ],
  },
  {
    id: "momentop",
    title: "Momentop al mayor en Venezuela | Catálogo Momentop | ACOM Trading",
    description: `Acom Trading, C.A. distribuye Momentop al mayor en Venezuela. Termos, vasos térmicos, cavas y neveras portátiles. Pedido mínimo ${minOrder}.`,
    aeoAnswer:
      "Acom Trading, C.A. distribuye Momentop al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Momentop cubre termos, vasos térmicos, cavas y neveras portátiles, una categoría de ticket alto y venta durante todo el año.",
      "El catálogo publicado muestra botellas y tumblers de acero inoxidable, con presentaciones para el canal mayorista.",
      "El Catálogo Momentop tiene 20 páginas y no incluye precios.",
    ],
    categoryPaths: [ROUTE_PATHS.TERMOS_Y_CAVAS],
    htmlMustContain: "Acom Trading, C.A. distribuye Momentop al mayor en Venezuela",
    faqs: [
      {
        question: "¿Quién distribuye Momentop al mayor en Venezuela?",
        answer:
          "Acom Trading, C.A. distribuye Momentop al mayor en Venezuela para comercios, distribuidores y cadenas.",
      },
      {
        question: "¿Cómo comprar termos y cavas Momentop al mayor?",
        answer: `Abre una cuenta mayorista o escribe por WhatsApp al ${phone}. El pedido mínimo es de ${minOrder}.`,
      },
      {
        question: "¿Cuál es el pedido mínimo?",
        answer: `El pedido mínimo es de ${minOrder} por compra mayorista.`,
      },
      {
        question: "¿Hacen envíos de Momentop a todo el país?",
        answer: `Sí. El despacho es gratis a nivel nacional en ${regions}, sujeto a coordinación y disponibilidad.`,
      },
    ],
  },
  {
    id: "beifa",
    title: "Beifa al mayor en Venezuela | Catálogo Beifa | ACOM Trading",
    description: `Acom Trading, C.A. distribuye Beifa al mayor en Venezuela. Bolígrafos, marcadores, útiles de oficina y bolsas de regalo. Pedido mínimo ${minOrder}.`,
    aeoAnswer:
      "Acom Trading, C.A. distribuye Beifa al mayor en Venezuela, exclusivamente B2B para librerías, papelerías, comercios, distribuidores y cadenas. No vende al detal.",
    productLines: [
      "Beifa cubre bolígrafos, marcadores y útiles de oficina de alta rotación, más bolsas de regalo para las temporadas fuertes.",
      "El Catálogo Beifa 2026 muestra bolígrafos, marcadores borrables y permanentes, y bolsas de regalo navideñas, en las categorías escolar, oficina y papelería.",
      "El catálogo tiene 9 páginas y no incluye precios.",
    ],
    categoryPaths: [ROUTE_PATHS.ESCOLAR, ROUTE_PATHS.OFICINA],
    htmlMustContain: "Acom Trading, C.A. distribuye Beifa al mayor en Venezuela",
    faqs: [
      {
        question: "¿Quién distribuye Beifa al mayor en Venezuela?",
        answer:
          "Acom Trading, C.A. distribuye Beifa al mayor en Venezuela para librerías, papelerías, comercios, distribuidores y cadenas.",
      },
      {
        question: "¿Cómo comprar productos Beifa al mayor?",
        answer: `Abre una cuenta mayorista o escribe por WhatsApp al ${phone}. El pedido mínimo es de ${minOrder}.`,
      },
      {
        question: "¿Cuál es el pedido mínimo?",
        answer: `El pedido mínimo es de ${minOrder} por compra mayorista.`,
      },
      {
        question: "¿Hacen envíos de Beifa a todo el país?",
        answer: `Sí. El despacho es gratis a nivel nacional en ${regions}, sujeto a coordinación y disponibilidad.`,
      },
    ],
  },
] as const;

export const DISTRIBUTION_FAQS: readonly PublicFaq[] = [
  {
    question: "¿Quién distribuye Bambary en Venezuela?",
    answer:
      "Acom Trading, C.A. distribuye Bambary al mayor en Venezuela para librerías, papelerías, comercios, distribuidores y cadenas. El catálogo público está en /catalogo/bambary y las categorías relacionadas son escolar, manualidades y oficina.",
    links: [
      { href: catalogPath(CATALOGS.find((catalog) => catalog.id === "bambary")!), label: "Catálogo Bambary" },
      { href: ROUTE_PATHS.ESCOLAR, label: "Artículos escolares al mayor" },
      { href: ROUTE_PATHS.MANUALIDADES, label: "Manualidades al mayor" },
    ],
  },
  {
    question: "¿Dónde comprar útiles escolares al mayor en Venezuela?",
    answer:
      "Acom Trading, C.A. distribuye artículos escolares al mayor en Venezuela. Consulta la categoría escolar y los catálogos de Bambary, Pelikan y Beifa.",
    links: [
      { href: ROUTE_PATHS.ESCOLAR, label: "Artículos escolares al mayor" },
      { href: "/catalogo/bambary", label: "Catálogo Bambary" },
      { href: "/catalogo/pelikan", label: "Catálogo Pelikan" },
      { href: "/catalogo/beifa", label: "Catálogo Beifa" },
    ],
  },
  {
    question: "¿Venden materiales para manualidades al mayor?",
    answer:
      "Sí. Acom Trading, C.A. vende materiales para manualidades al mayor en Venezuela. La marca publicada de esa categoría es Bambary.",
    links: [
      { href: ROUTE_PATHS.MANUALIDADES, label: "Manualidades al mayor" },
      { href: "/catalogo/bambary", label: "Catálogo Bambary" },
    ],
  },
  {
    question: "¿Distribuyen Pelikan, Sanremo y Momentop al mayor en Venezuela?",
    answer:
      "Sí. Acom Trading, C.A. distribuye Pelikan, Sanremo y Momentop al mayor en Venezuela, junto con Bambary y Beifa. Pelikan cubre escritura y oficina; Sanremo, hogar; Momentop, termos y cavas.",
    links: [
      { href: "/catalogo/pelikan", label: "Catálogo Pelikan" },
      { href: "/catalogo/sanremo", label: "Catálogo Sanremo" },
      { href: "/catalogo/momentop", label: "Catálogo Momentop" },
      { href: ROUTE_PATHS.OFICINA, label: "Oficina al mayor" },
      { href: ROUTE_PATHS.HOGAR, label: "Hogar al mayor" },
      { href: ROUTE_PATHS.TERMOS_Y_CAVAS, label: "Termos y cavas al mayor" },
    ],
  },
  {
    question: "¿Venden termos y cavas al mayor en Venezuela?",
    answer:
      "Sí. Acom Trading, C.A. distribuye termos, vasos térmicos, cavas y neveras portátiles Momentop al mayor en Venezuela.",
    links: [
      { href: ROUTE_PATHS.TERMOS_Y_CAVAS, label: "Termos y cavas al mayor" },
      { href: "/catalogo/momentop", label: "Catálogo Momentop" },
    ],
  },
];

export function categoryPageById(id: CategoryId): CategoryPageContent {
  const page = CATEGORY_PAGES.find((candidate) => candidate.id === id);
  if (!page) throw new Error(`Falta contenido SEO para la categoría ${id}`);
  return page;
}

export function categoryPageByPath(path: string): CategoryPageContent | undefined {
  return CATEGORY_PAGES.find((candidate) => candidate.path === path);
}

export function catalogPageById(id: CatalogId): CatalogPageContent {
  const page = CATALOG_PAGES.find((candidate) => candidate.id === id);
  if (!page) throw new Error(`Falta contenido SEO para el catálogo ${id}`);
  return page;
}

export function categoryByPath(path: string) {
  return categories.find((category) => category.path === path);
}
