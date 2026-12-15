import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

import { trackLeadFormSubmit, trackMetaPageView, trackWhatsappLeads } from "../src/lib/analytics.ts";

/**
 * GA4 se instala como el pixel: el snippet se EJECUTA, no se busca un texto.
 * El config no apaga `send_page_view`: la carga la cuenta gtag y los cambios de
 * historial los cuenta la medición mejorada. Un page_view manual los doblaría.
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

test("en producción y en los previews el config de GA4 no apaga el page_view automático", () => {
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
    assert.equal(calls[1][0], "config", host);
    assert.equal(calls[1][1], "G-XW6VNVLFK5", host);
    assert.equal(calls[1][2], undefined, `${host}: send_page_view:false cortaría el historial`);
    assert.equal(
      calls.some((call) => call.includes("page_view")),
      false,
      `${host}: el snippet no manda un page_view propio`,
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

test("el PageView de un cambio de ruta comparte event_id con la Conversions API", () => {
  const bodies: string[] = [];
  const { fbq } = installBrowser("/contacto");
  (navigator as Navigator & { sendBeacon: (url: string, body?: string) => boolean }).sendBeacon = (url, body) => {
    assert.equal(url, "/api/meta-event");
    bodies.push(String(body));
    return true;
  };
  trackMetaPageView();
  assert.equal(fbq.length, 1);
  assert.equal(fbq[0][0], "track");
  assert.equal(fbq[0][1], "PageView");
  const eventId = (fbq[0][3] as { eventID: string }).eventID;
  assert.match(eventId, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
  assert.deepEqual(JSON.parse(bodies[0]), {
    eventName: "PageView",
    eventId,
    eventSourceUrl: "https://www.acomve.com/contacto",
  });
});

test("sin pixel no hay PageView ni en el navegador ni en el servidor", () => {
  const bodies: string[] = [];
  installBrowser("/");
  window.fbq = undefined;
  (navigator as Navigator & { sendBeacon: (url: string, body?: string) => boolean }).sendBeacon = (_url, body) => {
    bodies.push(String(body));
    return true;
  };
  trackMetaPageView();
  assert.deepEqual(bodies, []);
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
