# Der Process – Macht, Ohnmacht, Scheitern

Interaktive Website zu Kafkas „Der Process“ (Deutsch-GK).

## Seiten
- `index.html` – Startseite mit Türen zu den Unterseiten (in sich geschlossen, kein Modul)
- `machtkarte.html` – Machtkarte; `machtkarte.html#figur-<id>` (z. B. `#figur-franz`) öffnet sie mit dieser Figur ausgewählt
- `chronologie.html` – Chronologie des Scheiterns (Zeitleiste); ein Klick auf eine Figur führt zu `machtkarte.html#figur-<id>`
- `seite.css` – gemeinsame Kopfleiste und Seitenrahmen beider Unterseiten
- `raeume/` – Räume des Gerichts: gebaute 3D-Fassung des Projekts „Der Prozess · eine räumliche Lektüre“ (nicht von Hand ändern). three.js 0.187.0 wird per Import-Map von jsDelivr geladen; `?room=bank` öffnet direkt die Bank.

Alte Links werden weitergeleitet: `index.html#machtkarte` → `machtkarte.html`, `index.html#zeitleiste` und `machtkarte.html#zeitleiste` → `chronologie.html`.

## Ansehen
Die Module brauchen einen Webserver (kein Doppelklick auf eine Unterseite):

    python3 -m http.server   # dann http://localhost:8000

## Inhalte ändern
- Unterseiten der Startseite: nur in `const UNTERSEITEN` ganz unten in `index.html` (Titel, Text, `href`; `href: null` = „in Vorbereitung“)
- `daten.js` – Ebenen, Figuren, Beziehungen der Machtkarte
- `chronologie.js` – Stationen der Zeitleiste (Figuren per id aus `daten.js`)
- Romanhandlung (`handeln`, `versuch`, `scheitern`) und Interpretation (`deutung`) bleiben getrennt.

## Räume neu bauen
Quelle ist das separate Räume-Projekt (Vite/TypeScript). Nach Änderungen dort:

    node werkzeuge/raeume-bauen.mjs <Ordner des Räume-Projekts> raeume

Das Skript bündelt mit esbuild, setzt die Import-Map für three.js und den Link „← Startseite“.
Danach die inhaltlichen Korrekturen aus der Textprüfung erneut anwenden, solange sie nicht in der Quelle stehen:

    node werkzeuge/inhalt-korrekturen.mjs

Prüfergebnisse: `INHALTSPRUEFBERICHT.md`.

## Prüfen
    node --test
