import html from "./startseite.html";

const SEITE = "/startseite/";

const headers = {
  "content-type": "text/html; charset=utf-8",
  // Die Seite ist für jeden Benutzer anders und darf nicht zwischengespeichert werden.
  "cache-control": "private, no-store",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "same-origin",
  "x-robots-tag": "noindex, nofollow",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/startseite") return Response.redirect(url.origin + SEITE + url.search, 301);
    if (url.pathname !== SEITE && url.pathname !== SEITE + "index.html") {
      return new Response("Nicht gefunden", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    let zugang;
    try {
      zugang = await env.AUTH.uebersicht(request.headers.get("cookie"), SEITE);
    } catch (err) {
      console.error(err);
      return new Response("Die Anmeldung ist gerade nicht erreichbar. Bitte in ein paar Minuten erneut versuchen.", {
        status: 503,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
      });
    }
    if (!zugang.ok) {
      return new Response(null, { status: 302, headers: { location: url.origin + zugang.location, "cache-control": "no-store" } });
    }
    const daten = JSON.stringify({ user: zugang.user, apps: zugang.apps }).replace(/</g, "\\u003c");
    return new Response(html.replace("/*DATEN*/null", () => daten), { headers });
  },
};
