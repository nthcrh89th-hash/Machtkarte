# Inhaltsprüfbericht – Website „Der Process“

Stand: 04.12.2026 · Geprüft: Startseite, Machtkarte, Chronologie des Scheiterns und alle 13 Stationen mit 32 Besuchsschritten der Räume-Seite (`raeume/`).

## Quelle und Vorgehen

- **Textgrundlage:** Erstausgabe 1925 (Verlag Die Schmiede, Berlin), also die Ausgabe, auf die die Website verweist (`https://de.wikisource.org/wiki/Der_Prozess/N._Kapitel#Seite_P`).
- **Abruf:** Wikisource war in der Prüfumgebung nicht abrufbar (Fehler „url_not_found“ auf der Seite selbst, auch mit den Links des Nutzers). Gelesen wurde deshalb dieselbe Erstausgabe bei Projekt Gutenberg (eBook #69327, https://m.gutenberg.org/ebooks/69327.epub.noimages). Sie trägt die Seitenmarken [n] der Erstausgabe. Stichproben stimmen mit Wikisource überein, z. B. beginnt Kapitel 9 bei beiden auf S. 347.
- **Seitenangaben:** Alle Angaben unten beziehen sich auf die Seiten der Erstausgabe. Reclam-Seitenzahlen sind nicht angegeben, weil sie nicht überprüfbar waren.
- **Arbeitsteilung:** Vier Sonnet-Agenten haben vorgeprüft. Jede Stelle unten wurde danach von Claude selbst am Text nachgelesen. Verdachtsfälle der Agenten, die der Text widerlegt, sind als „korrekt“ vermerkt.
- **Nachprüfung im Browser:** Die Prüfung lief in Chrome ohne Bildschirm (Playwright), mit lokalem Server. three.js ist dort vom CDN gesperrt und wurde durch einen Platzhalter ersetzt. Die Seite läuft dann in ihrer Textansicht, mit allen Texten, Reitern und Quellenangaben, aber ohne 3D-Bild. Ausgelesen wurden alle 32 Schritte vor und nach der Korrektur und miteinander verglichen. Ergebnis: 0 Konsolenfehler, `node --test` 6/6.
- **Korrekturen in der Räume-Seite:** Die Quelle des Räume-Projekts liegt nicht im Repo. Die Korrekturen stehen deshalb in `werkzeuge/inhalt-korrekturen.mjs` und sind auf das gebaute Bundle angewandt. Nach jedem Neubau (`raeume-bauen.mjs`) muss das Skript erneut laufen, bis die Änderungen in der Quelle nachgezogen sind.

## Räume des Gerichts – je Besuchsschritt

Abkürzungen: **k** = korrekt · **F** = Fehler korrigiert · **D** = Deutungsspielraum, gekennzeichnet bzw. belassen · **o** = offen.

| # | Szene (Besuch) | Kap. · Seiten 1925 · Textanker | Befund | Änderung | Nachprüfung |
|---|---|---|---|---|---|
| 1 | Ein Fremder an K.s Bett (`verhaftung`) | 1 · S. 1–3 · „Wer sind Sie?“ (S. 2); „zog rasch seine Hosen an“ (S. 3); „die alte Frau, die ihm gegenüber wohnte“ (S. 1) | k. Der Mann (Franz) antwortet nicht auf K.s Frage. Inszenierung: K. im Nachthemd und Franz stehen sich im Zimmer gegenüber, die Nachbarin ist im Fenster gegenüber; K. ist als Beteiligter angelegt. | – | Text im Browser ✓; 3D-Bild o |
| 2 | Die Wächter im Wohnzimmer (`grubachs-wohnzimmer`) | 1 · S. 3–9 · „beim offenen Fenster mit einem Buch saß“ (S. 3); „Legitimationspapiere, die er suchte“ (S. 8); „sein Frühstück verzehrten“ (S. 9, Nebenzimmer) | k. Frühstück im Wohnzimmer der Vermieterin, Papiersuche in K.s eigenem Zimmer. Der Agenten-Verdacht, die Papiersuche gehöre woanders hin, ist widerlegt. | – | ✓ |
| 3 | Der Aufseher am Nachttisch (`befragung`) | 1 · S. 17–25 · „Das Nachttischchen … als Verhandlungstisch“ (S. 17); „drei junge Leute … Photographien“ (S. 17); „Sie werden wohl jetzt in die Bank gehn wollen?“ (S. 24); „Ihren Beruf zu erfüllen“ (S. 25) | k. Es wird verständlich, dass K. trotz der Verhaftung zur Bank gehen kann. Station 1 „verlangt Legitimationspapiere und einen Verhaftbefehl“ ist belegt (S. 9: „vor allem den Verhaftbefehl“). | – | ✓ |
| 4 | K. spielt die Befragung nach (`nacherzaehlung`) | 1 · S. 47–52 · „stellte das Tischchen in die Mitte … setzte sich dahinter“ (S. 47); „Ich bin der Aufseher“, „Josef K.“, „legte den Zeigefinger an den Mund“ (S. 48); „küßte sie auf den Mund und dann über das ganze Gesicht“, „nickte müde … halb abgewendet“ (S. 52) | **F.** „küsst sie ohne ihre Zustimmung“ stand als Romanhandlung da, ist aber eine Wertung, die der Text so nicht sagt. Die Rollenübernahme ist erkennbar: Im Code sitzt K. auf dem Platz des Aufsehers, der Aufseher fehlt, Bürstner steht mit der Pose „hushing“ daneben. | Neu: „…küsst sie auf den Mund und über das ganze Gesicht. Sie nickt müde und geht schon halb abgewendet in ihr Zimmer.“ Die Bewertung bleibt im Reiter „Gesellschaft“ als Deutung stehen. | ✓ neuer Text sichtbar |
| – | Auslassung Kap. 1 | 1 · S. 31–39 · „da er mit Frau Grubach sprechen“ | o. Das abendliche Gespräch mit Frau Grubach hat keinen eigenen Schritt. Das ist kein Fehler, aber eine Lücke in der Chronologie. | – | – |
| 5 | Auf der Suche nach dem Aufgang (`aufgaenge`) | 2 · S. 61–64 · „drei verschiedene Treppenaufgänge“ (S. 61); „erfand er einen Tischler Lanz“ (S. 62) | k. „Vier Wege“ im Raumtext stimmt: drei Aufgänge plus die Treppe, die K. nimmt. | – | ✓ |
| 6 | Die Frau am Waschbottich (`vorraum`) | 2 · S. 64 · „in einem Kübel Kinderwäsche“; „fünften Stockwerkes“ | k | – | ✓ |
| 7 | Die erste Untersuchung (`versammlung`) | 2 · S. 65–83 · „sehr niedrigen … Podium“ (S. 66); „Abzeichen“, „ihr seid ja alle Beamte“ (S. 82) | k. Saal voll, Untersuchungsrichter auf dem Podium, K. vor ihm. D: Das Stationsziel „durch seine Rede beherrschen“ ist zugespitzt, aber durch K.s Auftreten gedeckt; belassen. | – | ✓ |
| 8 | Ein Saal ohne Sitzung (`leerer-saal`) | 3 · S. 84–85 · „stillschweigend … wieder vorgeladen“ (S. 84); „Es war wirklich leer“, „lagen einige Bücher“ (S. 85) | k. Saalzustand im Code: leer, Bücher auf dem Podiumstisch. | – | ✓ |
| 9 | Die Wohnung der Gerichtsdienerfamilie (`wohnung`) | 3 · S. 85–86 · „mein Mann ist ja Gerichtsdiener“ (S. 85); „völlig eingerichtetes Wohnzimmer“ (S. 85–86); „an Sitzungstagen das Zimmer ausräumen“ (S. 86) | **F.** Seitenangabe „S. 86“ war zu eng; die Reihenfolge stimmt. | Seite 85–86 | ✓ Quellenlink „S. 85–86“ |
| 10 | Die Frau und der Student (`student`) | 3 · S. 100–102 · „Nein, nein, nur das nicht … Das wäre mein Verderben.“ (S. 100); „schmale hölzerne Treppe“ (S. 102) | k. o: K. selbst ist in dieser 3D-Variante nicht als Figur gesetzt (nur Student und Frau). | – | Text ✓; 3D o |
| 11 | Unter dem Dach (`wartegang`) | 3 · S. 108–125 · „Wollen Sie mitkommen?“ (Gerichtsdiener, S. 108); „Holzgitter“ (S. 109); „Angeklagte“ (S. 110); „die Luft so dumpf und schwer“ (Mädchen, S. 117); „Sie schwacher Mann“ (S. 123) | k. Im Code wird K. von Auskunftgeber und Mädchen gestützt. | – | ✓ |
| 12 | Warten im dunklen Zimmer (`warten`) | 4 · S. 128–132 · „auf dem Kanapee“ (S. 128); Brief (S. 128–129) | k | – | ✓ |
| 13 | Montag am gedeckten Tisch (`montag`) | 4 · S. 136–139 · „Dagegen gab es Sonntag ein Zeichen“ (S. 129); „im Auftrag meiner Freundin“ (S. 137); „der Hauptmann Lanz trat ein“ (S. 139) | **F.** Die Zeitangabe „Sonntag · späterer Besuch“ war missverständlich: Gespräch und Umzug sind am selben Sonntag. | „Sonntag · nach Montags Umzug“ | ✓ |
| 14 | Das veränderte Zimmer (`umzug`) | 4 · S. 141–142 · „Im Zimmer war niemand.“; „zwei Betten hintereinander“; „drei Sessel … mit Kleidern und Wäsche überhäuft“ | **F.** „Spätere Tage · nach dem Umzug“ war falsch; K. öffnet die Tür direkt nach dem Gespräch („während Fräulein Montag im Eßzimmer auf K. eingeredet hatte“, S. 141). | „Derselbe Sonntag · nach dem Gespräch“ | ✓ |
| 15 | Die Tür am Arbeitsweg (`entdeckung`) | 5 · S. 143–149 · „hörte er hinter einer Tür“ (S. 143); „Ich würde dich gut belohnen“ (S. 147); „ich lasse mich nicht bestechen“ (S. 149, Prügler) | k. Das Suchzitat im Reiter „Romanhandlung“ ist wörtlich. | – | ✓ |
| 16 | Rückzug ans Hoffenster (`hoffenster`) | 5 · S. 150–152 · „ein Diener und ein paar Schritte hinter ihm ein zweiter“ (S. 150); „es schreit nur ein Hund auf dem Hof“ (S. 151) | k. „sein Stoß gegen Franz“ (Reiter „Herrschaftskritik“) ist belegt: „stieß er den Franz“ (S. 150). | – | ✓ |
| 17 | Dieselbe Kammer (`wiederkehr`) | 5 · S. 154–155 · „Alles war unverändert“ (S. 154) | k | – | ✓ |
| 18 | Der Onkel in der Bank (`onkel`) | 6 · S. 156–163 · „Eines Nachmittags“, „Onkel Karl“ (S. 156) | k | – | ✓ |
| 19 | Beratung am Krankenbett (`beratung`) | 6 · S. 179–182 · „zeigte in eine dunkle Zimmerecke“ (S. 179); „nahm … die Herrschaft über das Gespräch an sich“ (S. 182) | k | – | ✓ |
| 20 | Mit Leni im Arbeitszimmer (`leni`) | 6 · S. 183–194 · „wie von zerbrechendem Porzellan“ (S. 183); „man muß das Geständnis machen“, „die will ich Ihnen selbst leisten“ (S. 187–188); „schrecklich geschadet“ (Onkel, S. 192) | **F** (Station 6, „Versuch“): „Leni, die ihm später Hilfe anbietet“ ist ungenau, denn sie bietet die Hilfe im selben Gespräch an. | „…die ihm Hilfe anbietet.“ | ✓ |
| 21 | Ein Wintervormittag im Bureau (`winter`) | 7 · S. 195–197 · „An einem Wintervormittag – draußen fiel Schnee“ (S. 195) | k | – | ✓ |
| 22 | Frühere Besprechungen bei Huld (`vertretung`) | 7 · S. 197–213 · „die erste Eingabe sei schon fast fertiggestellt“ (S. 197); „noch nicht überreicht“ (S. 213) | **F.** Die Website schrieb S. 197–198 die Aussage „noch nicht überreicht“ zu; dort steht aber „fast fertiggestellt“. | Text ergänzt: „…schon fast fertiggestellt; später heißt es, sie sei noch nicht überreicht.“ Seiten 197–213. | ✓ |
| 23 | Der Versuch am Schreibblock (`schreibblock`) | 7 · S. 219–222 · „dem Advokaten die Vertretung … am besten noch an diesem Abend, zu entziehen“ (S. 219); „einen Witz, der zum Verständnis eine Zeichnung erforderte“, „mit K.s Bleistift, den er ihm aus der Hand nahm“ (S. 221); „das ganze Leben …“ (S. 222) | **F** (zweifach): (a) Der Direktor-Stellvertreter zeichnete nicht „einen Börsenwitz“, sondern die Zeichnung zu einem gehörten Börsenwitz. (b) K.s Kündigungsabsicht (S. 219) fehlte. Sie steht im Roman vor Fabrikant und Titorelli. | (a) „…führte auf dem Block die Zeichnung zu einem Börsenwitz aus.“ (b) Station 8 „Versuch“ ergänzt um den Vorsatz, Huld möglichst am selben Abend die Vertretung zu entziehen; „Ergebnis“ ergänzt: Die Kündigung spricht er erst nach dem Besuch bei Titorelli aus. | ✓ |
| 24 | Zurück im Bankgeschäft (`bankgeschaeft`) | 7 · S. 223–235 (Szene bis S. 242) · „lud ihn schließlich ein, in sein Bureau“ (S. 226); „einen gewissen Titorelli“ (S. 235) | k. Station 8 „Noch im Dom sagt er, sie sei nicht fertig“ ist belegt: „Allerdings habe ich die Eingabe noch nicht fertig.“ (S. 370). | (Station 8 wie Zeile 23) | ✓ |
| 25 | Die Auskünfte des Malers (`maler`) | 7 · S. 266–284 · „Es gibt drei Möglichkeiten …“ (S. 266); „Ich weiß von keiner wirklichen Freisprechung“ (S. 268); „zeitweilig frei“ (S. 276); „im niedrigsten Prozeßstadium“ (S. 280) | k. Die drei Ausgänge sind richtig wiedergegeben. Für K.s Lage heißt das: Beide erreichbaren Wege (scheinbarer Freispruch, Verschleppung) beenden den Prozess nicht. Das trägt die Station mit „keine verlässliche endgültige Befreiung“. | Raumtext Atelier: **F** Kopierfehler „Bankkammer“ → „enge Dachkammer“ | ✓ |
| 26 | Der Ausgang hinter dem Bett (`kanzleiausgang`) | 7 · S. 287–289 · „Steigen Sie ohne Scheu auf das Bett“, „Es sind die Gerichtskanzleien“ (S. 287) | k | (Atelier wie Zeile 25) | ✓ |
| 27 | Begegnung mit Kaufmann Block (`block`) | 8 · S. 290–320 · „Endlich hatte sich K. doch entschlossen …“ (S. 290); „In der Küche …“ (S. 295); „Sie schlafen im Dienstmädchenzimmer?“ (S. 319) | k | – | ✓ |
| 28 | Kündigung und Blocks Unterwerfung (`kuendigung`) | 8 · S. 324–345 · „…daß ich Ihnen mit dem heutigen Tage meine Vertretung entziehe“ (S. 324); „Ich knie schon, mein Advokat“ (S. 338) | k. Die Reihenfolge Verteidigungsüberlegung (Kap. 7, S. 219–222) → Titorelli (Kap. 7) → Kündigung (Kap. 8) ist jetzt auf der Seite erkennbar. | – | ✓ |
| 29 | Ein Auftrag der Bank (`domauftrag`) | 9 · S. 347–354 | k | – | ✓ |
| 30 | Der Ruf von der Nebenkanzel (`kaplan`) | 9 · S. 364–391 · „der Italiener war aber noch nicht hier“ (S. 359); „Josef K.!“ (S. 368); „Hier konnte niemand sonst Einlaß erhalten …“ (S. 378); „Die Schrift ist unveränderlich …“ (S. 383); „Ich gehöre also zum Gericht“, „Das Gericht will nichts von dir …“ (S. 391) | k. Die Parabel wird nur als Türhüterlegende mit mehreren Auslegungen genannt; daran ist nichts falsch. D: Die psychoanalytische Deutung des Kaplans ist ausdrücklich als Lesart markiert. | – | ✓ |
| 31 | Die Abholung (`abholung`) | 10 · S. 392–396 · „In Gehröcken … Zylinderhüten“ (S. 392); Bürstner (S. 395) | k. Auslassung: Bürstners Erscheinen auf dem Weg (S. 395) ist nicht dargestellt. | **F** (Station 13, „Versuch“): „tötet sich aber nicht selbst“ deutete den Schluss als Unterlassen eines Suizids. Der Text spricht von der Pflicht, das Messer selbst zu fassen (S. 400). → „Das Messer selbst zu fassen, was er zuletzt für seine Pflicht hält, tut er nicht.“ | ✓ |
| 32 | Der letzte Weg (`steinbruch`) | 10 · S. 398–401 · „die Hand am Griff des Säbels“ (S. 398); „betteten seinen Kopf obenauf“ (S. 399); „ein Mensch, schwach und dünn in der Ferne und Höhe“, „Wie ein Hund!“ (S. 401) | k. Schuld und Spielraum bleiben offen; die Reiter formulieren das vorsichtig („keine eindeutige Schuld“). | (Station 13 wie Zeile 31) | ✓ |

## Übrige Seiten

| Seite | Element | Textanker | Befund | Änderung | Nachprüfung |
|---|---|---|---|---|---|
| Startseite | Tür „Chronologie des Scheiterns“ | `chronologie.js` (13 Stationen) | **F.** Stand „(10 Stationen)“ | „(13 Stationen)“ | ✓ im Browser |
| Startseite | Tür „Räume des Gerichts“ | `de` = 14 Räume, `ge` = 13 Stationen | k | – | ✓ |
| Machtkarte | Bürstner `handeln` und Beziehung K. → Bürstner | Kap. 1, S. 48–52 | **F.** „küsst sie gegen ihren Willen“ stand als Romanhandlung da (siehe Zeile 4). | „…spielt ihr den Aufseher vor und küsst sie beim Abschied auf Mund und Gesicht, nachdem sie ihn zum Gehen gedrängt hat.“ / „bedrängt sie (Kuss, nachdem sie ihn zum Gehen gedrängt hat)“ | `node --test` ✓ |
| Machtkarte | Zitate und Rollen | „Was kümmern uns denn die?“ (S. 10); „eine große Organisation“ (S. 79); „blätterte in dem Heft“ (S. 69); Wäsche (S. 5); „Schreibmaschinistin“ (S. 17); Leni „Geständnis“ (S. 187–188); „Onkel Karl“ (S. 156); Leni Pflegerin | k. o: „Was kümmern uns denn die?“ ruft laut Text „der große Wächter“; die Einträge zu Franz und Willem schreiben das Zurückweisen beiden zu. Das ist vertretbar, weil beide die Papiere abtun; nicht geändert. | – | – |
| Chronologie | 13 Stationen, Reihenfolge, Figurenverweise | Kapitelfolge 1925 | k | – | – |
| Chronologie | `termin` „ausgelacht“ / „Teil des Gerichts“ | „ein Gelächter“ (S. 69); „ihr seid ja alle Beamte“ (S. 82) | D. Zugespitzt, aber durch Text bzw. K.s Schluss gedeckt; aus den Notizen des Nutzers, belassen. | – | – |
| Chronologie | `dom` Deutung „Inszenierung des Gerichts“ | Kaplan: Er habe K. rufen lassen (Kap. 9) | D. Als Deutung markiert; belassen. | – | – |

## 3D-Inszenierung

**Methode:** Die Szenenbau-Funktionen aller 32 Besuche wurden in Node mit einem Aufnahme-Stub ausgeführt. Daraus ergeben sich exakte Figurenpositionen und Blickrichtungen. Für jeden Kamerastandpunkt wurde berechnet, welche Figuren im Bild liegen und welche verdeckt sind (FOV 49°, Bildformat 16:10 angenommen, Figuren als Zylinder; Möbel und Wände nicht eingerechnet). Die Figurenbeschriftungen stimmen in allen 32 Szenen.

**Ohne Befund:**
- **Verhaftung:** K. ist im Nachthemd als Beteiligter zu sehen und blickt zu Franz.
- **Befragung:** Der Aufseher sitzt am Nachttisch, K. steht ihm gegenüber, die drei Bankbeamten sind bei den Fotografien.
- **Nachspielen:** K. sitzt auf dem Platz des Aufsehers und ist als „Josef K.“ beschriftet. Der Aufseher fehlt, Bürstner legt den Finger an die Lippen.
- **Saalzustände:** voll mit Untersuchungsrichter (erste Untersuchung), leer mit Büchern (späterer Besuch), Student mit der getragenen Frau.
- **Kanzleien:** K. wird von Auskunftgeber und Mädchen gestützt.
- **Weitere Szenen:** Prügler, Kanzleidirektor im Dunkeln, Block kniend am Bett, Kaplan auf der kleinen Kanzel über K.
- **Wiederkehr:** Die Wächter sind bekleidet; das stimmt („die noch vollständig angezogenen Wächter“, S. 154). Der Vorschlag des Agenten, den Text zu ändern, ist damit widerlegt und wurde nicht umgesetzt.

**Korrigiert** (in `werkzeuge/inhalt-korrekturen.mjs`, Abschnitt „Inszenierung“):

| Nr | Besuch | Problem | Beleg | Änderung |
|---|---|---|---|---|
| I1 | abholung | K. im Sessel war in allen drei Standpunkten von einem der Herren verdeckt; der entscheidende Moment war nicht zu sehen. | „in einem Sessel in der Nähe der Türe“ (S. 392) | Herr 1 seitlich versetzt (x −1,58 → −0,6) |
| I2 | steinbruch | K. blickte von Haus und Fenster weg. | „Seine Blicke fielen auf das letzte Stockwerk“ (S. 400–401); Herren „nahe vor seinem Gesicht“ | K. samt Stein zum Fenster gedreht (yaw −0,11 → 3,03) |
| I3 | vorraum | Die Wäscherin stand mit dem Rücken zum Bottich, die Hände griffen ins Leere. | „in einem Kübel Kinderwäsche“ (S. 64) | Nur im Waschzustand hinter den Bottich gestellt |
| I4 | vorraum/wohnung | Der Standpunkt „Tür zum Saal“ zeigte nicht auf die Tür. | – | Blickziel des 3. Standpunkts auf die Tür |
| I5 | leerer-saal, student, versammlung | Der Reiter „Versammlung“ stand auch über dem leeren Saal; der Standpunkt „Podium“ ließ den Redner K. aus dem Bild. | S. 85 (leer) | Reiter dort „Saalmitte“; Podium-Blick zwischen Richter und K. |
| I6 | grubachs-wohnzimmer | Willem am Frühstückstisch war hinter K. verdeckt. | S. 9 | 2. Standpunkt nach rechts versetzt |
| I7 | umzug | Die Sessel mit Kleidern, der Kern der Szene, waren nie im Bild. | S. 141 | Eigener 3. Standpunkt „Sessel“ |
| I8 | verhaftung | Der Standpunkt „Am Bett“ schnitt Franz ab. | S. 1–2 | Blickziel leicht verschoben |
| I9 | beratung | Der Onkel verdeckte K. und Huld. | S. 179–182 | 2. Standpunkt seitlich |
| I10 | kanzleiausgang | Titorelli neben der Tür war nicht im Bild. | S. 287 | Standpunkte angepasst |
| I11 | block | Der Schlafplatz aus dem Besuchstext war nie im Bild. | S. 319 | 3. Standpunkt „Schlafplatz“ statt „Herd“ |
| I12 | kuendigung | Leni blickte ins Leere. | – | Zu Huld und Block gedreht |

**Nicht umgesetzt** (Empfehlung, Entscheidung beim Projekt):
- **Befragung:** Die zwei Wächter auf dem Koffer fehlen; sie sind belegt durch K.s Nachspiel „dort auf dem Koffer sitzen zwei Wächter“, S. 48. Sie zu ergänzen hieße, neue Geometrie einzufügen, die hier nicht angesehen werden kann.
- **Bureau:** In den fünf Bureau-Szenen ist K. nicht als Figur zu sehen (bewusste K.-Perspektive). Der Wintervormittag zeigt keinen Schnee.

**Nachprüfung:** Das Skript hat alle Ersetzungen genau einmal angewandt, die Syntax ist geprüft, und die Textansicht läuft unverändert (32 Schritte, 0 Fehler). **Das 3D-Bild selbst ist nicht im Browser verifiziert**, also weder Kamerablicke noch Standpunkt-Beschriftungen. Bei I2 sehen alle Kameras K. nun von hinten über den Stein zum Fenster; das bitte zuerst ansehen.

## Offen bzw. nicht im Browser verifiziert

1. **3D-Bild:** Kamerablick, Figurenposition und Sichtbarkeit wurden nur im Code geprüft, nicht im gerenderten Bild. Das liegt am gesperrten CDN und daran, dass Claude in Chrome nicht verbunden war. Bitte auf https://nthcrh89th-hash.github.io/Machtkarte/raeume/ im Browser ansehen, vor allem `verhaftung`, `befragung`, `nacherzaehlung`, `student`, `steinbruch`.
2. **Wikisource-Anker:** Ob `#Seite_P` auf Wikisource wirklich zur Seitenmarke springt, konnte nicht geprüft werden. Die Seiten selbst sind an der Erstausgabe bestätigt.
3. **Quelle des Räume-Projekts:** Die Korrekturen K1–K9 müssen in die Quelle (Kafka-Prozess-Quellprojekt) übernommen werden. Bis dahin nach jedem Neubau `node werkzeuge/inhalt-korrekturen.mjs` ausführen.
4. **Auslassungen ohne Fehler:** Gespräch mit Frau Grubach (Kap. 1), Bürstner auf dem letzten Weg (Kap. 10), Geistlicher, Aufseher und Kanzleidirektor ohne eigenen Knoten in der Machtkarte (späterer Projektteil).

## Zusammenfassung

**Wichtigste Korrekturen:**
- **Bürstner:** Die Abendszene wird jetzt ohne die Wertung „ohne ihre Zustimmung“ bzw. „gegen ihren Willen“ als Romanhandlung erzählt (Räume und Machtkarte).
- **Kapitel 4:** Die Zeitangaben stimmen wieder; Umzug, Gespräch mit Montag und das leere Zimmer liegen am selben Sonntag.
- **Kapitel 7:** Hulds Aussagen zur Eingabe sind richtig zugeordnet und mit Seiten belegt. Die Börsenwitz-Szene ist richtig beschrieben. K.s Kündigungsabsicht ist ergänzt, und zwar vor Titorelli.
- **Kapitel 10:** Der Schluss ist am Text formuliert (Pflicht, das Messer selbst zu fassen), statt als „tötet sich nicht selbst“.
- **Kleinere Fehler:** Seitenangabe Kap. 3, Kopierfehler „Bankkammer“, „Leni … später“, Stationenzahl auf der Startseite.

**Chronologie des Scheiterns:** Die Reihenfolge der 13 Stationen folgt der Erstausgabe 1925; keine Station ist falsch eingeordnet. Die Rückblicke in Kapitel 7 sind als „Rückblick“ gekennzeichnet. Wo die Lage sich wendet, ist das jetzt klarer:
1. **Kap. 1:** K. darf weiter zur Bank, ist aber verhaftet.
2. **Kap. 2:** Seine Rede bleibt ohne Folgen.
3. **Kap. 3:** Er bricht körperlich ein und braucht fremde Hilfe.
4. **Kap. 7:** Er nimmt sich vor, die Verteidigung selbst zu übernehmen und Huld zu kündigen. Bei Titorelli erfährt er, dass kein Weg zu einem wirklichen Freispruch führt.
5. **Kap. 8:** Er kündigt Huld, aber das Verfahren läuft weiter.
6. **Kap. 9:** Auch der Geistliche steht auf der Seite des Gerichts.
7. **Kap. 10:** Am Ende bleibt nur noch ein Rest von Widerstand.

K.s schwindender Handlungsspielraum ist so am Text belegt erkennbar. Offen bleibt nur die Darstellung im 3D-Bild.
