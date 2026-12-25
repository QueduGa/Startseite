# Startseite

Startseite „Was willst du tun?“ mit 11 Kacheln als Einstieg zu den einzelnen Workern.
Cloudflare Worker, erreichbar unter **https://fk-d.app/startseite**.

## Kacheln ändern

In `src/startseite.html` die Liste `tiles` im Skript am Ende anpassen: Titel, Kurztext und Adresse.
Eine Kachel ohne `url` erscheint als freier Platz.

## Reihenfolge

Über „Anordnen“ legt jeder Nutzer seine eigene Reihenfolge fest. Sie liegt im `localStorage` des Browsers,
gilt also pro Gerät. Die Standard-Reihenfolge ist die der Liste `tiles`; neue Kacheln erscheinen am Ende.

## Einrichtung (einmalig)

1. Cloudflare-Dashboard → *Workers & Pages* → *Create* → *Import a repository*
2. Repository `QueduGa/Startseite` auswählen
3. Projektname: `startseite`, Deploy-Befehl: `npx wrangler deploy`, Build-Befehl leer lassen
4. Danach deployt jeder Merge auf `main` automatisch. Die Route `fk-d.app/startseite*` steht in `wrangler.jsonc`.

## Lokale Entwicklung

```
npm install
npx wrangler dev
# → http://localhost:8787/startseite/
```
