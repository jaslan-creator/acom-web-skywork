import { brands, categories, categoriesProse, coverage, type CategoryId } from "./index.ts";
import { CATALOG_PAGES, CATEGORY_PAGES, DISTRIBUTION_FAQS } from "./seoContent.ts";
import { BUSINESS_CONFIG, CATALOGS, CATALOG_TOTAL_PAGES, ROUTE_PATHS, catalogPath, type CatalogId } from "../lib/index.ts";

export const SITE_ORIGIN = "https://www.acomve.com";
export const CONTENT_UPDATED_AT = "2026-12-19";

/**
 * Fecha publicada de la política de privacidad.
 *
 * 🚨 NO se deriva de CONTENT_UPDATED_AT, aunque sea lo obvio. Esa constante es la frescura del
 * SITIO y alimenta el <lastmod> de las diez URLs: atarla acá haría que un retoque de texto en
 * /marcas re-fechara un documento legal, afirmando una revisión que nadie hizo. Esta se mueve
 * SOLO cuando cambia el texto legal. Mismo criterio para Términos el día que se toque.
 */
export const PRIVACY_UPDATED_AT = "Febrero 2026";

export type PublicRouteId =
  | "home"
  | "marcas"
  | "catalogo"
  | `catalogo-${CatalogId}`
  | CategoryId
  | "como-trabajamos"
  | "sobre-acom"
  | "abrir-cuenta"
  | "contacto"
  | "faq"
  | "terminos"
  | "privacidad";

export type PageSchemaType =
  | "WebPage"
  | "CollectionPage"
  | "AboutPage"
  | "ContactPage"
  | "FAQPage";

export interface AgentSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface PublicRouteDocument {
  id: PublicRouteId;
  path: string;
  slug: string;
  breadcrumbName: string;
  title: string;
  description: string;
  image: string;
  schemaType: PageSchemaType;
  htmlMustContain: string;
  agentMustContain: string;
  agentMarkdownPath: string;
  agentSections: readonly AgentSection[];
}

export interface PublicFaq {
  question: string;
  answer: string;
  links?: readonly { href: string; label: string }[];
}

const categoriesText = categoriesProse();
const brandsText = brands.map((brand) => brand.name).join(", ");
const catalogNamesText = CATALOGS.map((catalog) => catalog.title).join(", ");

export const FAQS: readonly PublicFaq[] = [
  {
    question: "¿Quién puede comprar en ACOM Trading?",
    answer:
      "ACOM Trading vende exclusivamente al mayor a librerías, papelerías, distribuidores, cadenas y otros comercios establecidos en Venezuela. No realiza ventas al detal.",
  },
  {
    question: "¿Qué categorías distribuye ACOM?",
    answer: `ACOM distribuye productos ${categoriesText}.`,
  },
  {
    question: "¿Qué marcas distribuye ACOM?",
    answer: `El portafolio publicado incluye ${brandsText}.`,
  },
  {
    question: "¿Dónde puedo consultar los precios mayoristas?",
    answer:
      "Los precios no se publican en la web. Un asesor asigna la lista de precios y las ofertas vigentes según el tipo de negocio y el volumen.",
  },
  {
    question: "¿Hay un catálogo público?",
    answer: `Sí. Hay ${CATALOGS.length} catálogos que se pueden consultar sin registro: ${catalogNamesText}. Tienen códigos, descripciones, presentaciones y unidades por bulto, pero no incluyen precios.`,
  },
  {
    question: "¿ACOM realiza despachos nacionales?",
    answer:
      "Sí. ACOM publica envío gratis a nivel nacional en las 9 regiones de Venezuela y coordina cada entrega con aliados logísticos según la ubicación y disponibilidad.",
  },
  {
    question: "¿Cómo abro una cuenta mayorista?",
    answer:
      "Completa el formulario de Abrir cuenta o escribe por WhatsApp con el nombre de tu negocio y tu ciudad. Un asesor revisará la solicitud y te indicará los siguientes pasos.",
  },
  {
    question: "¿Cuándo solicitan el RIF y el registro mercantil?",
    answer:
      "El RIF y el registro mercantil se solicitan durante el proceso de apertura de la cuenta, no en el formulario inicial de contacto.",
  },
  {
    question: "¿ACOM ofrece línea de crédito?",
    answer:
      "La línea de crédito se evalúa después de la apertura de la cuenta según el volumen, el historial y el comportamiento de pago. No está garantizada.",
  },
  {
    question: "¿Cuánto tarda ACOM en responder?",
    answer: `La expectativa publicada de respuesta es de ${BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION}.`,
  },
  {
    question: "¿Cómo funcionan las condiciones de pedido al mayor?",
    answer: `ACOM trabaja en distribución mayorista B2B para comercios y negocios establecidos. Las condiciones comerciales, incluida la referencia de pedido mínimo de $${BUSINESS_CONFIG.MIN_ORDER_USD} USD, se confirman con el asesor al abrir la cuenta.`,
  },
] as const;

export const ALL_FAQS: readonly PublicFaq[] = [...FAQS, ...DISTRIBUTION_FAQS];

const commercialSummary = `Venta exclusiva al mayor B2B, envío gratis a las 9 regiones de Venezuela y respuesta en ${BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION}.`;

export const PUBLIC_ROUTES: readonly PublicRouteDocument[] = [
  {
    id: "home",
    path: ROUTE_PATHS.HOME,
    slug: "inicio",
    breadcrumbName: "Inicio",
    title: "ACOM Trading | Distribuidora mayorista en Venezuela",
    description: `Distribuidora mayorista B2B en Venezuela de productos ${categoriesText}. ${brandsText}. Envío gratis a las 9 regiones y respuesta en ${BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION}.`,
    image: "/images/hero.webp",
    schemaType: "WebPage",
    htmlMustContain: "Importamos y distribuimos marcas líderes",
    agentMustContain: "envío gratis a las 9 regiones",
    agentMarkdownPath: "/agent/pages/inicio.md",
    agentSections: [
      { heading: "Qué hace ACOM", paragraphs: [`Importa y distribuye productos ${categoriesText} para comercios y mayoristas en Venezuela.`] },
      { heading: "Condiciones esenciales", paragraphs: [commercialSummary] },
      { heading: "Marcas", paragraphs: [brandsText] },
    ],
  },
  {
    id: "marcas",
    path: ROUTE_PATHS.MARCAS,
    slug: "marcas",
    breadcrumbName: "Marcas",
    title: "Marcas mayoristas que distribuimos | ACOM Trading",
    description: `Portafolio mayorista de ${brandsText} para comercios en Venezuela. Consulta categorías, catálogos y acceso a precios.`,
    image: "/images/hero.webp",
    schemaType: "CollectionPage",
    htmlMustContain: "Marcas mayoristas",
    agentMustContain: brands[0].name,
    agentMarkdownPath: "/agent/pages/marcas.md",
    agentSections: [
      { heading: "Portafolio publicado", paragraphs: brands.map((brand) => `${brand.name}: ${brand.headline}`) },
      { heading: "Precios", paragraphs: ["Los precios mayoristas los proporciona un asesor según el negocio y el volumen."] },
    ],
  },
  {
    id: "catalogo",
    path: ROUTE_PATHS.CATALOGO,
    slug: "catalogo",
    breadcrumbName: "Catálogos",
    title: "Catálogos mayoristas | ACOM Trading",
    description: `Consulta gratis ${CATALOGS.length} catálogos mayoristas: ${CATALOGS.map((catalog) => catalog.title.replace("Catálogo ", "")).join(", ")}. Códigos y presentaciones, sin precios.`,
    image: "/images/category-escolar.webp",
    schemaType: "CollectionPage",
    htmlMustContain: "Catálogos mayoristas",
    agentMustContain: `${CATALOGS.length} catálogos`,
    agentMarkdownPath: "/agent/pages/catalogo.md",
    agentSections: [
      {
        heading: "Catálogos disponibles",
        paragraphs: [
          `${CATALOGS.length} catálogos, ${CATALOG_TOTAL_PAGES} páginas en total, acceso público y sin registro.`,
          ...CATALOGS.map((catalog) => `${catalog.title} (${catalog.pages} páginas): ${SITE_ORIGIN}${catalogPath(catalog)}`),
        ],
      },
      { heading: "Contenido", paragraphs: ["Incluyen códigos, descripciones, presentaciones y unidades por bulto. No incluyen precios."] },
    ],
  },
  ...CATALOGS.map((catalog): PublicRouteDocument => {
    const seo = CATALOG_PAGES.find((page) => page.id === catalog.id);
    if (!seo) throw new Error(`Falta contenido SEO para ${catalog.id}`);
    return {
      id: `catalogo-${catalog.id}`,
      path: catalogPath(catalog),
      slug: `catalogo-${catalog.id}`,
      breadcrumbName: catalog.title,
      title: seo.title,
      description: seo.description,
      image: "/images/category-escolar.webp",
      schemaType: "CollectionPage",
      htmlMustContain: seo.htmlMustContain,
      agentMustContain: seo.aeoAnswer,
      agentMarkdownPath: `/agent/pages/catalogo-${catalog.id}.md`,
      agentSections: [
        { heading: "Distribución mayorista", paragraphs: [seo.aeoAnswer, ...seo.productLines] },
        { heading: "Catálogo", paragraphs: [`${catalog.title}, ${catalog.pages} páginas, acceso público y sin registro.`] },
        { heading: "Contenido", paragraphs: ["Incluye códigos, descripciones, presentaciones y unidades por bulto. No incluye precios."] },
        ...seo.faqs.map((faq) => ({ heading: faq.question, paragraphs: [faq.answer] })),
      ],
    };
  }),
  ...CATEGORY_PAGES.map(
    (page): PublicRouteDocument => ({
      id: page.id,
      path: page.path,
      slug: page.path.slice(1),
      breadcrumbName: page.h1,
      title: page.title,
      description: page.description,
      image: page.image,
      schemaType: "CollectionPage",
      htmlMustContain: page.htmlMustContain,
      agentMustContain: page.aeoAnswer,
      agentMarkdownPath: `/agent/pages/${page.path.slice(1)}.md`,
      agentSections: [
        { heading: "Distribución mayorista", paragraphs: [page.aeoAnswer, ...page.productLines] },
        {
          heading: "Condiciones comerciales",
          paragraphs: [
            `Distribución mayorista B2B en Venezuela. Envío gratis a nivel nacional en las 9 regiones. Respuesta en ${BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION}.`,
          ],
        },
        ...page.faqs.map((faq) => ({ heading: faq.question, paragraphs: [faq.answer] })),
      ],
    }),
  ),
  {
    id: "como-trabajamos",
    path: ROUTE_PATHS.COMO_TRABAJAMOS,
    slug: "como-trabajamos",
    breadcrumbName: "Cómo trabajamos",
    title: "Cómo comprar al mayor con ACOM Trading",
    description: `Conoce el proceso mayorista de ACOM: contacto, evaluación del negocio, catálogo y precios, pedido y envío gratis a las 9 regiones de Venezuela.`,
    image: "/images/como-trabajamos.webp",
    schemaType: "WebPage",
    htmlMustContain: "Un proceso mayorista claro y eficiente",
    agentMustContain: "evaluación del negocio",
    agentMarkdownPath: "/agent/pages/como-trabajamos.md",
    agentSections: [
      { heading: "Proceso", paragraphs: ["Contacto inicial, evaluación del negocio, envío de catálogos y precios, pedido y despacho."] },
      { heading: "Crédito", paragraphs: ["La línea de crédito se evalúa; no está garantizada y depende del historial comercial."] },
    ],
  },
  {
    id: "sobre-acom",
    path: ROUTE_PATHS.SOBRE_ACOM,
    slug: "sobre-acom",
    breadcrumbName: "Sobre ACOM",
    title: "Sobre ACOM Trading | Distribución mayorista",
    description: `ACOM Trading importa y distribuye productos ${categoriesText} para el canal comercial venezolano.`,
    image: "/images/sobre-acom.webp",
    schemaType: "AboutPage",
    htmlMustContain: "Más que un proveedor",
    agentMustContain: "importación y distribución mayorista",
    agentMarkdownPath: "/agent/pages/sobre-acom.md",
    agentSections: [
      { heading: "Empresa", paragraphs: [`${BUSINESS_CONFIG.LEGAL_NAME} se dedica a la importación y distribución mayorista de productos ${categoriesText} en Venezuela. Sede: ${BUSINESS_CONFIG.ADDRESS}. Teléfono: ${BUSINESS_CONFIG.PHONE_DISPLAY}.`] },
      { heading: "Cobertura", paragraphs: ["Atiende nueve regiones comerciales con despacho nacional."] },
    ],
  },
  {
    id: "abrir-cuenta",
    path: ROUTE_PATHS.ABRIR_CUENTA,
    slug: "abrir-cuenta",
    breadcrumbName: "Abrir cuenta",
    title: "Abrir cuenta mayorista | ACOM Trading",
    description: `Solicita una cuenta mayorista de ACOM para tu comercio. Distribución B2B, envío gratis a todo el país y respuesta estimada en ${BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION}.`,
    image: "/images/hero.webp",
    schemaType: "WebPage",
    htmlMustContain: "Abre tu cuenta con Acom",
    agentMustContain: "RIF y registro mercantil",
    agentMarkdownPath: "/agent/pages/abrir-cuenta.md",
    agentSections: [
      { heading: "Requisitos", paragraphs: [`Negocio establecido y documentación comercial vigente. El RIF y registro mercantil se solicitan durante la apertura, no en el formulario inicial. Un asesor confirma las condiciones comerciales al abrir la cuenta.`] },
      { heading: "Acción humana", paragraphs: [`Formulario: ${SITE_ORIGIN}${ROUTE_PATHS.ABRIR_CUENTA}. WhatsApp: https://wa.me/${BUSINESS_CONFIG.WHATSAPP_PHONE}.`] },
    ],
  },
  {
    id: "contacto",
    path: ROUTE_PATHS.CONTACTO,
    slug: "contacto",
    breadcrumbName: "Contacto",
    title: "Contacto comercial | ACOM Trading",
    description: `Contacta al equipo comercial de ACOM para solicitar catálogos, precios y condiciones mayoristas en Venezuela. Respuesta en ${BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION}.`,
    image: "/images/hero.webp",
    schemaType: "ContactPage",
    htmlMustContain: "Conecta con nuestro equipo comercial",
    agentMustContain: BUSINESS_CONFIG.EMAIL,
    agentMarkdownPath: "/agent/pages/contacto.md",
    agentSections: [
      { heading: "Contacto", paragraphs: [`Correo: ${BUSINESS_CONFIG.EMAIL}. Teléfono: ${BUSINESS_CONFIG.PHONE_DISPLAY}.`] },
      { heading: "Dirección", paragraphs: [BUSINESS_CONFIG.ADDRESS] },
      { heading: "Tiempo de respuesta", paragraphs: [BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION] },
    ],
  },
  {
    id: "faq",
    path: ROUTE_PATHS.FAQ,
    slug: "preguntas-frecuentes",
    breadcrumbName: "Preguntas frecuentes",
    title: "Preguntas frecuentes mayoristas | ACOM Trading",
    description: "Respuestas sobre marcas, catálogos, precios, cobertura, apertura de cuenta, Bambary y categorías mayoristas con ACOM Trading.",
    image: "/images/hero.webp",
    schemaType: "FAQPage",
    htmlMustContain: "Preguntas frecuentes sobre comprar al mayor",
    agentMustContain: "¿Quién distribuye Bambary en Venezuela?",
    agentMarkdownPath: "/agent/pages/preguntas-frecuentes.md",
    agentSections: ALL_FAQS.map((faq) => ({ heading: faq.question, paragraphs: [faq.answer] })),
  },
  {
    id: "terminos",
    path: ROUTE_PATHS.TERMINOS,
    slug: "terminos-y-condiciones",
    breadcrumbName: "Términos y condiciones",
    title: "Términos y condiciones | ACOM Trading",
    description: `Condiciones de uso, compra mayorista, pagos, facturación, envíos, garantías y propiedad intelectual de ${BUSINESS_CONFIG.LEGAL_NAME}.`,
    image: "/images/hero.webp",
    schemaType: "WebPage",
    htmlMustContain: "Términos y Condiciones",
    agentMustContain: "venta es exclusivamente mayorista",
    agentMarkdownPath: "/agent/pages/terminos-y-condiciones.md",
    agentSections: [
      { heading: "Alcance", paragraphs: ["El servicio se dirige a comercios y empresas que cumplan los requisitos de ACOM."] },
      { heading: "Compra", paragraphs: ["La venta es exclusivamente mayorista a comercios y negocios establecidos. Las condiciones comerciales se confirman con el asesor al abrir la cuenta."] },
    ],
  },
  {
    id: "privacidad",
    path: ROUTE_PATHS.PRIVACIDAD,
    slug: "politica-de-privacidad",
    breadcrumbName: "Política de privacidad",
    title: "Política de privacidad | ACOM Trading",
    description: `Cómo ${BUSINESS_CONFIG.LEGAL_NAME} recopila, utiliza, protege y conserva los datos enviados mediante sus canales comerciales.`,
    image: "/images/hero.webp",
    schemaType: "WebPage",
    htmlMustContain: "Política de Privacidad",
    agentMustContain: "datos personales",
    agentMarkdownPath: "/agent/pages/politica-de-privacidad.md",
    agentSections: [
      { heading: "Datos", paragraphs: ["ACOM recopila la información necesaria para atender solicitudes y prestar sus servicios de distribución mayorista."] },
      { heading: "Derechos", paragraphs: [`Las consultas sobre datos personales se atienden en ${BUSINESS_CONFIG.EMAIL}.`] },
    ],
  },
] as const;

export const PUBLIC_SITE = {
  schemaVersion: "1.0",
  contentUpdatedAt: CONTENT_UPDATED_AT,
  organization: {
    name: "ACOM Trading",
    legalName: BUSINESS_CONFIG.LEGAL_NAME,
    /**
     * Descripción canónica de la empresa. Fuente ÚNICA: la consumen el nodo Organization del
     * JSON-LD y la línea de resumen de llms.txt, que hasta hoy la tenía escrita a mano en el
     * generador. Dos copias de la misma frase se separan sin que nada falle.
     */
    description: "Importador y distribuidor mayorista para comercios en Venezuela.",
    /**
     * Grafías con las que la empresa se nombra fuera de este sitio. No son invento: son las que
     * usan sus propias redes (`acom.ve`, `acom_ve`) y su razón social registrada.
     */
    alternateName: ["ACOM", "ACOM VE", "ACOM Trading Venezuela"],
    /**
     * RIF. Corroborado por dos fuentes independientes antes de publicarlo: la palabra del dueño y
     * `zentral-erp-sync/docs/runbooks/auditoria-padron-clientes.md`, que lista
     * «ACOM TRADING, C.A | J502296140». Un identificador fiscal publicado con una sola voz es
     * exactamente lo que no se puede desdecir después: queda indexado y cacheado por terceros.
     */
    taxId: "J-502296140",
    url: `${SITE_ORIGIN}/`,
    email: BUSINESS_CONFIG.EMAIL,
    telephone: BUSINESS_CONFIG.PHONE_DISPLAY,
    address: BUSINESS_CONFIG.ADDRESS,
    postalAddress: BUSINESS_CONFIG.POSTAL_ADDRESS,
    country: BUSINESS_CONFIG.COUNTRY,
    socialMedia: BUSINESS_CONFIG.SOCIAL_MEDIA,
  },
  commercialTerms: {
    audience: "Comercios y compradores mayoristas",
    minimumOrder: { amount: BUSINESS_CONFIG.MIN_ORDER_USD, currency: "USD" },
    pricing: "Los precios se asignan por asesor según el negocio y el volumen.",
    shipping: "Despachos gratis a nivel nacional, sujetos a coordinación y disponibilidad.",
    responseTime: BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION,
  },
  brands,
  categories,
  coverage,
  catalogs: CATALOGS.map((catalog) => ({
    name: catalog.title,
    brand: catalog.brandId,
    url: `${SITE_ORIGIN}${catalogPath(catalog)}`,
    pages: catalog.pages,
    public: true,
    includesPrices: false,
  })),
  contact: {
    page: `${SITE_ORIGIN}${ROUTE_PATHS.CONTACTO}`,
    openAccountPage: `${SITE_ORIGIN}${ROUTE_PATHS.ABRIR_CUENTA}`,
    email: BUSINESS_CONFIG.EMAIL,
    whatsapp: `https://wa.me/${BUSINESS_CONFIG.WHATSAPP_PHONE}`,
  },
  capabilities: {
    contentRetrieval: true,
    leadSubmission: false,
    checkout: false,
    humanHandoffRequired: true,
  },
} as const;

export function publicRouteByPath(pathname: string): PublicRouteDocument | undefined {
  return PUBLIC_ROUTES.find((route) => route.path === pathname);
}
