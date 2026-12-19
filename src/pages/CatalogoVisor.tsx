import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { Link } from "react-router-dom";
import { CTAButton } from "@/components/CTAButton";
import { FaqList } from "@/components/FaqList";
import { Image } from "@/components/Image";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/index";
import { catalogPageById } from "@/data/seoContent";
import { BUSINESS_CONFIG, ROUTE_PATHS, catalogPageUrl, type Catalog } from "@/lib/index";
import { fadeInUp, springPresets } from "@/lib/motion";

/**
 * Viewer for ONE published catalog; App.tsx mounts it once per entry in CATALOGS, each on its
 * own URL, so every catalog is indexed and shareable on its own.
 *
 * 🚨 Why this page exists: until now there was not a SINGLE product anywhere on the site — no
 * catalog, no PDF, no list, no example. Categories and brands were described in prose, and the
 * portal that holds the real catalog is invite-only. A prospect had to message WhatsApp just to
 * find out whether we sell what they are looking for, and most do not. The catalog was already
 * rendered, uploaded and publicly readable; the only site that did not link it was ours.
 *
 * 🚨 One page at a time, on purpose: Bambary's 82 pages are ~5 MB together, and this is read on
 * Venezuelan mobile data. Each page is ~50 KB, and only the next one is prefetched.
 *
 * ⚠️ `catalog.pages` is hardcoded because the renderer's manifest is never uploaded (see the
 * comment on CATALOGS). If a future catalog has fewer pages, the viewer shows a visible
 * "could not load" state instead of a blank frame — which is why <Image> has an onError.
 */
export default function CatalogoVisor({ catalog }: { catalog: Catalog }) {
  const [page, setPage] = useState(1);
  const [failed, setFailed] = useState(false);

  const goTo = useCallback((next: number) => {
    setPage(Math.min(Math.max(next, 1), catalog.pages));
    setFailed(false);
  }, [catalog.pages]);

  // Prefetch the next page so paging forward feels instant without pulling all 82.
  useEffect(() => {
    if (page >= catalog.pages) return;
    const preload = new window.Image();
    preload.src = catalogPageUrl(catalog, page + 1);
  }, [catalog, page]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goTo(page + 1);
      if (event.key === "ArrowLeft") goTo(page - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [page, goTo]);

  const isFirst = page === 1;
  const isLast = page === catalog.pages;
  const seo = catalogPageById(catalog.id);
  const relatedCategories = categories.filter((category) => seo.categoryPaths.includes(category.path));

  return (
    <div className="flex w-full flex-col">
      <section className="border-b border-border py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl" initial="initial" animate="animate" variants={fadeInUp}>
            <Link
              to={ROUTE_PATHS.CATALOGO}
              className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-primary hover:text-primary/80"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Todos los catálogos
            </Link>
            <h1 className="mb-4 mt-1 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              {catalog.title}
            </h1>
            <p className="text-lg leading-relaxed text-foreground">{seo.aeoAnswer}</p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {catalog.pages} páginas con códigos, presentaciones y unidades por bulto.{" "}
              <span className="font-medium text-foreground">
                Los precios mayoristas te los envía tu asesor
              </span>
              , según el tipo de negocio y el volumen.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-border py-10 sm:py-14">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="text-2xl font-bold">Líneas publicadas de esta marca</h2>
          <ul className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
            {seo.productLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="mt-6 text-muted-foreground">
            Pedido mínimo:{" "}
            <span className="font-mono font-semibold text-foreground">${BUSINESS_CONFIG.MIN_ORDER_USD} USD</span>
            . Despacho gratis a nivel nacional en las 9 regiones de Venezuela. Respuesta en{" "}
            {BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION}.
          </p>
          {relatedCategories.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              {relatedCategories.map((category) => (
                <li key={category.id}>
                  <Link to={category.path} className="font-semibold text-primary hover:underline">
                    {category.label} al mayor
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <CTAButton href={ROUTE_PATHS.ABRIR_CUENTA} icon={null}>
              Abrir cuenta
            </CTAButton>
            <CTAButton showIcon>WhatsApp {BUSINESS_CONFIG.PHONE_DISPLAY}</CTAButton>
            <CTAButton href={ROUTE_PATHS.CONTACTO} variant="secondary" icon={null}>
              Contacto
            </CTAButton>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <Image
                key={page}
                src={catalogPageUrl(catalog, page)}
                alt={`${catalog.title}, página ${page} de ${catalog.pages}`}
                ratio={catalog.ratio}
                priority={page === 1}
                className="object-contain"
                onLoadError={() => setFailed(true)}
                errorFallback={
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <ImageOff className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
                    <p className="text-sm font-medium text-foreground">
                      No pudimos cargar la página {page}
                    </p>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Revisa tu conexión y vuelve a intentarlo, o pídele el catálogo a un asesor.
                    </p>
                  </div>
                }
              />
            </div>

            {/*
              Sticky: a page renders ~990 px tall at this width, so a static control bar sits below
              the fold on every screen and paging means scrolling down, clicking, scrolling up.
            */}
            <div className="sticky bottom-4 z-10 mt-5 flex items-center justify-between gap-3 rounded-full border border-border bg-background/90 px-3 py-2 shadow-lg backdrop-blur-sm">
              <Button
                variant="outline"
                className="min-h-11 gap-1.5 rounded-full"
                onClick={() => goTo(page - 1)}
                disabled={isFirst}
                aria-label="Página anterior"
              >
                <ChevronLeft className="h-4 w-4" />
                Anterior
              </Button>

              <p className="font-mono text-sm font-semibold text-muted-foreground" aria-live="polite">
                {page} <span className="font-normal">de</span> {catalog.pages}
              </p>

              <Button
                variant="outline"
                className="min-h-11 gap-1.5 rounded-full"
                onClick={() => goTo(page + 1)}
                disabled={isLast}
                aria-label="Página siguiente"
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {failed && (
              <p className="mt-4 text-center text-sm text-muted-foreground">
                ¿Sigue sin cargar?{" "}
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  className="font-medium text-primary underline underline-offset-2"
                >
                  Volver a la primera página
                </button>
                .
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 py-12 sm:py-16" aria-labelledby="catalogo-faq-title">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 id="catalogo-faq-title" className="text-2xl font-bold sm:text-3xl">
            Preguntas frecuentes
          </h2>
          <div className="mt-6">
            <FaqList faqs={seo.faqs} />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="relative overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground shadow-xl sm:rounded-[2rem] sm:p-10 lg:p-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={springPresets.gentle}
            viewport={{ once: true }}
          >
            <div className="relative z-10 flex flex-col items-center gap-6 text-center">
              <h2 className="max-w-2xl text-2xl font-bold sm:text-3xl md:text-4xl">
                ¿Te interesa algún producto de este catálogo?
              </h2>
              <p className="max-w-2xl text-lg text-primary-foreground/90">
                Escríbenos con los códigos y un asesor te envía precios mayoristas, disponibilidad y
                condiciones de despacho.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <CTAButton
                  href="/abrir-cuenta"
                  className="border-none bg-white text-primary shadow-xl hover:bg-white/90"
                  icon={null}
                >
                  Abrir cuenta
                </CTAButton>
                <CTAButton
                  className="border-2 border-white/60 bg-white/10 text-white hover:bg-white/20"
                  showIcon
                >
                  Pedir precios a un asesor
                </CTAButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
