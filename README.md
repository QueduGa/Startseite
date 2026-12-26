# Startseite

Startseite „Was willst du tun?“ als Einstieg zu den einzelnen Workern.
Cloudflare Worker, erreichbar unter **https://fk-d.app/startseite**.

## Kacheln ändern

Die Kacheln kommen aus der [Benutzerverwaltung](https://fk-d.app/benutzerverwaltung), Bereich „Anwendungen“.
Jeder sieht nur die Anwendungen, für die er Zugang hat. Ohne Anmeldung leitet die Startseite zur Anmeldung weiter.
Der Worker braucht dafür den Worker `benutzerverwaltung` (Service Binding `AUTH`), der zuerst deployt sein muss.

## Reihenfolge

Über „Anordnen“ legt jeder Nutzer seine eigene Reihenfolge fest. Sie liegt im `localStorage` des Browsers,
gilt also pro Gerät. Die Standard-Reihenfolge ist die der Benutzerverwaltung; neue Kacheln erscheinen am Ende.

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
