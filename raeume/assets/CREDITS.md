# Figurenmodelle und Lizenzen

Die sechs GLB-Dateien enthalten bearbeitete MakeHuman-Bestandteile unter CC0 1.0.
[Beiliegender Lizenztext](../../asset-sources/makehuman-input/LICENSE.ASSETS.md) ·
[CC0 1.0 auf Deutsch](https://creativecommons.org/publicdomain/zero/1.0/legalcode.de)

| Bestandteil | Herkunft |
|---|---|
| Grundnetz `base.obj`, Körperformziele `caucasian-male-young.target` und `caucasian-female-young.target`, `default.mhskel` und `default_weights.mhw` | MakeHuman Community, Data Collection AB, Joel Palmius und Jonas Hauquier. [Quelldaten im verwendeten Stand](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data) |
| `low-poly.obj`, `low-poly.mhclo`, `brown_eye.png` (lokal `eyes.obj`, `eyes.mhclo`, `eyes.png`) | [MakeHuman-Augen im verwendeten Stand](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/eyes) |
| `male_elegantsuit01`, `female_elegantsuit01`, `shoes01`, `eyebrow001`, `young_caucasian_male` und `young_caucasian_female` | MakeHuman-Systempaket. [CC0-Assetliste](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) · [Originalarchiv](https://files2.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip) · [Assetlizenz](https://static.makehumancommunity.org/about/license.html) |
| Verkleinerte männliche Haut-, Schuh- und Brauentexturen | CC0-Bestandteile aus der früheren Projektdatei `src/assets/chamber-cast.glb`, Commit `e9d26b4` |
| Kopf- und Körperprofile, auf die Kopfhaut angepasste Frisuren, Stoffdetails, langer Rock, Strümpfe, Lederweste mit eingebetteter Naht- und Narbenstruktur, Soutanensaum und Kollar, Rute, Figurenfarben und Posen | Für dieses Projekt erstellte Bearbeitungen |

Der Exporter rechnet Dezimeter in Meter um, passt Kleidung über die
MHClO-Bindungsdaten an, entfernt verdeckte Hautflächen, reduziert das Skelett
und reduziert Geometrie und Texturen je nach Detailstufe. Die Sohlen liegen in
der Bind Pose bei y=0, die Vorderseite zeigt nach +Z. Posen entstehen im Browser
auf dem Skelett jeder Figur. Texturen sind in den GLBs eingebettet.

## GLBs neu erzeugen

Der Ordner `asset-sources/makehuman-input/` enthält Grundnetz, Körperformziele,
Rig, Gewichte und Augen. `asset-sources/makehuman-system-assets/` enthält die
für diesen Export benötigten Auszüge des CC0-Systempakets einschließlich
Kleidungsnetzen, Bindungsdateien und editierbaren Materialien. Die historische
`asset-sources/legacy-cast.glb` liefert die drei eingebetteten CC0-Texturen für
das männliche Modell, Schuhe und Brauen. Der Export benötigt keine Git-Historie.

Mit Python 3.12 aus dem Projektstamm in einer virtuellen Umgebung ausführen.
Der separate Ausgabeordner lässt die vorhandenen Laufzeitmodelle beim
Vergleich bestehen. Die Eingaben können beispielsweise als OBJ, MHClO oder
PNG bearbeitet werden. Die generierten Laufzeitmodelle können als glTF 2.0
in Blender importiert werden. Für einen Austausch danach Szenen, Posen und
Abstände erneut prüfen.

```sh
python -m pip install -r scripts/requirements-assets.txt
python scripts/build_characters.py --source asset-sources/makehuman-input \
  --system asset-sources/makehuman-system-assets \
  --legacy asset-sources/legacy-cast.glb --output .generierte-figuren
```
