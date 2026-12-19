import { Link } from "react-router-dom";

import { CTAButton } from "@/components/CTAButton";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { brands, coverage } from "@/data/index";
import { categoryPageById } from "@/data/seoContent";
import type { CategoryId } from "@/data/index";
import { BUSINESS_CONFIG, ROUTE_PATHS } from "@/lib/index";

export default function Categoria({ categoryId }: { categoryId: CategoryId }) {
  const page = categoryPageById(categoryId);
  const pageBrands = brands.filter((brand) => page.brandIds.includes(brand.id));

  return (
    <article className="flex w-full flex-col">
      <PageHero
        image={page.image}
        eyebrow="Venta mayorista B2B"
        title={page.h1}
        subtitle={page.aeoAnswer}
      />

      <section className="border-b border-border py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold sm:text-3xl">Qué distribuimos en esta categoría</h2>
          <ul className="mt-6 space-y-3 text-lg leading-relaxed text-muted-foreground">
            {page.productLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-card py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold sm:text-3xl">Marcas y catálogos</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Los catálogos públicos muestran códigos, presentaciones y unidades por bulto. Los precios
            mayoristas los envía un asesor según el tipo de negocio y el volumen.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {pageBrands.map((brand) => (
              <li key={brand.id} className="rounded-2xl border border-border bg-background p-5">
                <h3 className="text-lg font-bold text-primary">{brand.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{brand.headline}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{brand.description}</p>
                {brand.catalogUrl && (
                  <Link
                    to={brand.catalogUrl}
                    className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
                  >
                    {brand.cta}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold sm:text-3xl">Condiciones mayoristas</h2>
          <ul className="mt-6 space-y-3 text-muted-foreground">
            <li>
              Pedido mínimo:{" "}
              <span className="font-mono font-semibold text-foreground">
                ${BUSINESS_CONFIG.MIN_ORDER_USD} USD
              </span>
              .
            </li>
            <li>
              Despacho gratis a nivel nacional en las {coverage.length} regiones de Venezuela, sujeto a
              coordinación y disponibilidad.
            </li>
            <li>Respuesta comercial en {BUSINESS_CONFIG.RESPONSE_TIME_EXPECTATION}.</li>
            <li>
              Venta exclusiva a librerías, papelerías, comercios, distribuidores y cadenas. No hay venta
              al detal.
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButton href={ROUTE_PATHS.ABRIR_CUENTA} icon={null}>
              Abrir cuenta
            </CTAButton>
            <CTAButton showIcon>Hablar por WhatsApp</CTAButton>
            <CTAButton href={ROUTE_PATHS.CONTACTO} variant="secondary" icon={null}>
              Contacto comercial
            </CTAButton>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 py-12 sm:py-16" aria-labelledby="categoria-faq-title">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 id="categoria-faq-title" className="text-2xl font-bold sm:text-3xl">
            Preguntas frecuentes de compradores mayoristas
          </h2>
          <div className="mt-6">
            <FaqList faqs={page.faqs} />
          </div>
        </div>
      </section>
    </article>
  );
}
