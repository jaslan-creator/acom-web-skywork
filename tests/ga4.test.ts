import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

import { trackLeadFormSubmit, trackPageView, trackWhatsappLeads } from "../src/lib/analytics.ts";

/**
 * GA4 se instala como el pixel: el snippet se EJECUTA, no se busca un texto.
 * `send_page_view: false` es el contrato contra el doble conteo: el config no
 * manda la visita, la manda `trackPageView` una vez por ruta.
 */

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

function gaScript(): string {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const ga = scripts.filter((s) => s.includes("G-XW6VNVLFK5"));
  assert.equal(ga.length, 1, "tiene que haber exactamente un <script> inline de GA4");
  return ga[0];
}

function runOn(hostname: string) {
  const inserted: string[] = [];
  const sandbox: Record<string, unknown> = {
    location: { hostname },
    document: {
      createElement: () => ({}),
      getElementsByTagName: () => [
        { parentNode: { insertBefore: (el: { src?: string }) => inserted.push(el.src ?? "") } },
      ],
    },
  };
  sandbox.window = sandbox;
  vm.runInNewContext(gaScript(), sandbox);
  const dataLayer = (sandbox.dataLayer as ArrayLike<ArrayLike<unknown>> | undefined) ?? [];
  return {
    inserted,
    gtag: sandbox.gtag,
    calls: Array.from(dataLayer, (args) => Array.from(args as ArrayLike<unknown>)),
  };
}

test("en producción y en los previews de este proyecto GA4 carga sin page_view automático", () => {
  for (const host of [
    "acomve.com",
    "www.acomve.com",
    "acom-web-skywork.vercel.app",
    "acom-web-skywork-git-cursor-ga4-61f8-jaslan.vercel.app",
  ]) {
    const { inserted, gtag, calls } = runOn(host);
    assert.equal(typeof gtag, "function", host);
    assert.deepEqual(inserted, ["https://www.googletagmanager.com/gtag/js?id=G-XW6VNVLFK5"], host);
    assert.equal(calls.length, 2, host);
    assert.equal(calls[0][0], "js", host);
    // El objeto nace dentro del vm: otro prototipo, así que no se compara el objeto entero.
    const config = calls[1][2] as { send_page_view?: boolean };
    assert.equal(calls[1][0], "config", host);
    assert.equal(calls[1][1], "G-XW6VNVLFK5", host);
    assert.equal(config.send_page_view, false, host);
    assert.equal(
      calls.some((call) => call.includes("page_view")),
      false,
      `${host}: el config no puede mandar page_view`,
    );
  }
});

test("fuera de producción y de los previews del proyecto no se descarga gtag.js", () => {
  for (const host of [
    "localhost",
    "127.0.0.1",
    "acomve.com.evil.example",
    "otro-proyecto.vercel.app",
    "not-acom-web-skywork.vercel.app",
  ]) {
    const { inserted, gtag, calls } = runOn(host);
    assert.equal(gtag, undefined, `${host}: gtag no puede existir`);
    assert.deepEqual(inserted, [], host);
    assert.deepEqual(calls, [], host);
  }
});

test("el CSP deja entrar a GA4 y a los dos hosts de Meta que la consola bloquea, y a nada más ancho", () => {
  const config = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
  const header = config.headers[0].headers.find(
    (item: { key: string }) => item.key === "Content-Security-Policy",
  );
  const sources = (directive: string) => {
    const part = header.value
      .split(";")
      .map((item: string) => item.trim())
      .find((item: string) => item.startsWith(`${directive} `));
    assert.ok(part, directive);
    return part.split(/\s+/).slice(1);
  };

  for (const host of ["https://www.googletagmanager.com", "https://*.googletagmanager.com"]) {
    assert.ok(sources("script-src").includes(host), host);
    assert.ok(sources("img-src").includes(host), host);
    assert.ok(sources("connect-src").includes(host), host);
  }
  for (const host of ["https://www.google-analytics.com", "https://*.google-analytics.com"]) {
    assert.ok(sources("img-src").includes(host), host);
    assert.ok(sources("connect-src").includes(host), host);
  }
  assert.ok(sources("connect-src").includes("https://*.analytics.google.com"));
  // Chrome no trata `*.analytics.google.com` como el apex. gtag.js manda el
  // /g/collect a ese apex, y el ping de signals a stats.g.doubleclick.net.
  for (const host of ["https://analytics.google.com", "https://stats.g.doubleclick.net"]) {
    assert.ok(sources("connect-src").includes(host), host);
  }
  // Hostnames exactos leídos de la consola de www.acomve.com. Un comodín
  // `*.a.run.app` o `*.on.aws` abriría cualquier servicio de esas plataformas.
  for (const host of [
    "https://mpc2-prod-24-is5qnl632q-uw.a.run.app",
    "https://mm-b87d1f4411634570a31077b00488b380.ecs.us-east-1.on.aws",
  ]) {
    assert.ok(sources("connect-src").includes(host), host);
  }
  const connect = sources("connect-src").join(" ");
  assert.equal(connect.includes("*.a.run.app"), false);
  assert.equal(connect.includes("*.on.aws"), false);
  assert.equal(connect.includes("*.ecs.us-east-1.on.aws"), false);

  // Lo que ya estaba permitido sigue permitido.
  for (const host of [
    "https://www.facebook.com",
    "https://connect.facebook.net",
    "https://vitals.vercel-insights.com",
    "https://*.vercel-insights.com",
    "https://www.zentralapp.ai",
  ]) {
    assert.ok(connect.includes(host), host);
  }
  assert.ok(sources("img-src").includes("https://catalogos.acomve.com"));
  assert.ok(sources("img-src").includes("https://www.facebook.com"));
  assert.ok(sources("frame-src").includes("https://forms.acom.com.ve"));
  assert.ok(sources("frame-src").includes("https://challenges.cloudflare.com"));
  assert.ok(sources("script-src").includes("https://connect.facebook.net"));
  assert.ok(sources("script-src").includes("https://challenges.cloudflare.com"));
  assert.ok(sources("style-src").includes("https://fonts.googleapis.com"));
  assert.ok(sources("font-src").includes("https://fonts.gstatic.com"));
});

function installBrowser(pathname: string, search = "") {
  const fbq: unknown[][] = [];
  const gtag: unknown[][] = [];
  const beacons: string[] = [];
  globalThis.window = {
    fbq: (...args: unknown[]) => {
      fbq.push(args);
    },
    gtag: (...args: unknown[]) => {
      gtag.push(args);
    },
    location: {
      href: `https://www.acomve.com${pathname}${search}`,
      pathname,
      search,
    },
  } as unknown as Window & typeof globalThis;
  globalThis.document = { title: "ACOM Trading" } as Document;
  // `navigator` en Node es de solo lectura; se reemplaza el método, no el objeto.
  (navigator as Navigator & { sendBeacon: (url: string) => boolean }).sendBeacon = (url: string) => {
    beacons.push(url);
    return true;
  };
  return { fbq, gtag, beacons };
}

test("trackPageView manda una sola visita con la ruta actual", () => {
  const { gtag } = installBrowser("/preguntas-frecuentes", "?q=envio");
  trackPageView();
  assert.deepEqual(gtag, [
    [
      "event",
      "page_view",
      {
        page_title: "ACOM Trading",
        page_location: "https://www.acomve.com/preguntas-frecuentes?q=envio",
        page_path: "/preguntas-frecuentes?q=envio",
      },
    ],
  ]);
});

test("el clic de WhatsApp sigue mandando Lead a Meta y además generate_lead a GA4", () => {
  const { fbq, gtag, beacons } = installBrowser("/");
  let handler: ((event: { target: unknown }) => void) | undefined;
  globalThis.document = {
    title: "ACOM Trading",
    addEventListener: (_type: string, fn: (event: { target: unknown }) => void) => {
      handler = fn;
    },
    removeEventListener: () => {},
  } as unknown as Document;
  const stop = trackWhatsappLeads();
  handler?.({
    target: {
      closest: () => ({
        getAttribute: () => "https://wa.me/584244567154",
        textContent: "Hablar con un asesor",
      }),
    },
  });
  assert.equal(fbq.length, 1);
  assert.equal(fbq[0][0], "track");
  assert.equal(fbq[0][1], "Lead");
  assert.equal((fbq[0][2] as { content_category: string }).content_category, "whatsapp");
  assert.deepEqual(gtag, [["event", "generate_lead"]]);
  assert.deepEqual(beacons, ["/api/meta-event"]);
  stop();
});

test("si gtag lanza, el Lead de Meta y la copia del servidor igual salen", () => {
  const { fbq, beacons } = installBrowser("/");
  window.gtag = () => {
    throw new Error("ga blocked");
  };
  let handler: ((event: { target: unknown }) => void) | undefined;
  globalThis.document = {
    title: "ACOM Trading",
    addEventListener: (_type: string, fn: (event: { target: unknown }) => void) => {
      handler = fn;
    },
    removeEventListener: () => {},
  } as unknown as Document;
  trackWhatsappLeads();
  assert.doesNotThrow(() =>
    handler?.({
      target: {
        closest: () => ({
          getAttribute: () => "https://wa.me/584244567154",
          textContent: "WhatsApp",
        }),
      },
    }),
  );
  assert.equal(fbq[0][1], "Lead");
  assert.deepEqual(beacons, ["/api/meta-event"]);
});

test("el formulario manda CompleteRegistration a Meta y generate_lead con el nombre de la página", () => {
  const contacto = installBrowser("/contacto");
  trackLeadFormSubmit("question", { email: "ana@example.com" });
  assert.equal(contacto.fbq[0][1], "CompleteRegistration");
  assert.deepEqual(contacto.gtag, [["event", "generate_lead", { form_name: "contacto" }]]);

  const cuenta = installBrowser("/abrir-cuenta");
  trackLeadFormSubmit("account", { email: "ana@example.com" });
  assert.equal(cuenta.fbq[0][1], "CompleteRegistration");
  assert.deepEqual(cuenta.gtag, [["event", "generate_lead", { form_name: "abrir_cuenta" }]]);
});
