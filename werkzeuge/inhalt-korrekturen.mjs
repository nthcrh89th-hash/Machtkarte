// Inhaltliche Korrekturen der gebauten Räume-Seite (raeume/assets/app-*.js) nach dem Abgleich
// mit der Erstausgabe 1925 (siehe INHALTSPRUEFBERICHT.md).
// Die Quelle des Räume-Projekts liegt nicht im Repo. Nach einem Neubau mit raeume-bauen.mjs
// dieses Skript erneut ausführen, bis die Korrekturen in der Quelle selbst stehen:
//   node werkzeuge/inhalt-korrekturen.mjs
// Jede Ersetzung muss genau einmal passen; bereits angewandte Korrekturen werden übersprungen.
import fs from 'node:fs';
import path from 'node:path';

const KORREKTUREN = [
  // K1 · Kapitel 1, S. 52: Der Kuss wird erzählt, eine fehlende Zustimmung nicht. Wertung aus der Romanhandlung entfernt.
  ['Vor der Tür fasst er sie und küsst sie ohne ihre Zustimmung.',
   'Vor der Tür fasst er sie und küsst sie auf den Mund und über das ganze Gesicht. Sie nickt müde und geht schon halb abgewendet in ihr Zimmer.'],
  // K2 · Kapitel 3, S. 85–86: Gerichtsdiener, Wohnzimmer und Ausräumen stehen auf S. 85–86.
  ['An Sitzungstagen muss die Familie es ausräumen.",page:86}',
   'An Sitzungstagen muss die Familie es ausräumen.",page:85,through:86}'],
  // K3 · Kapitel 4, S. 129–141: Umzug, Gespräch mit Montag und Blick in Bürstners Zimmer am selben Sonntag.
  ['time:"Sonntag · späterer Besuch"', 'time:"Sonntag · nach Montags Umzug"'],
  ['time:"Spätere Tage · nach dem Umzug"', 'time:"Derselbe Sonntag · nach dem Gespräch"'],
  // K4 · Kapitel 6, S. 188: Leni bietet ihre Hilfe im selben Gespräch an, nicht später.
  ['begegnet Leni, die ihm später Hilfe anbietet.', 'begegnet Leni, die ihm Hilfe anbietet.'],
  // K5 · Kapitel 7, S. 197 und 213: erst „fast fertiggestellt“, später „noch nicht überreicht“.
  ['Nach Darstellung des Advokaten sei dessen erste Eingabe noch nicht überreicht. K. kann den Fortgang der Vertretung kaum überprüfen.",page:197,through:198}',
   'Nach Darstellung des Advokaten sei die erste Eingabe schon fast fertiggestellt; später heißt es, sie sei noch nicht überreicht. K. kann den Fortgang der Vertretung kaum überprüfen.",page:197,through:213}'],
  // K6 · Kapitel 7, S. 221: Er illustriert einen gehörten Börsenwitz mit K.s Bleistift.
  ['nahm ihm den Bleistift aus der Hand und zeichnete einen Börsenwitz auf den Block.',
   'nahm ihm den Bleistift aus der Hand und führte auf dem Block die Zeichnung zu einem Börsenwitz aus.'],
  // K7 · Kapitel 7, S. 219: Kündigungsabsicht steht vor Fabrikant und Titorelli; vollzogen wird sie erst in Kapitel 8 (S. 290, 324).
  ['strategy:"Er denkt über eine Darstellung seines ganzen Lebens nach und erinnert sich an den unterbrochenen Versuch am Schreibblock."',
   'strategy:"Er denkt über eine Darstellung seines ganzen Lebens nach und erinnert sich an den unterbrochenen Versuch am Schreibblock. Zugleich nimmt er sich vor, Huld möglichst noch am selben Abend die Vertretung zu entziehen."'],
  ['Noch im Dom sagt er, sie sei nicht fertig. Prozessgedanken belasten seinen Berufsalltag."',
   'Noch im Dom sagt er, sie sei nicht fertig. Die geplante Kündigung Hulds spricht er erst nach dem Besuch bei Titorelli aus. Prozessgedanken belasten seinen Berufsalltag."'],
  // K8 · Raum Atelier: Kopierfehler „Bankkammer“.
  ['verdichten die Bankkammer zur Wohn- und Arbeitswelt', 'verdichten die enge Dachkammer zur Wohn- und Arbeitswelt'],
  // K9 · Kapitel 10, S. 400: Der Text spricht von der Pflicht, das Messer selbst zu fassen; das wird benannt, nicht umgedeutet.
  ['Er zieht die Gruppe an einem Polizisten vorbei, tötet sich aber nicht selbst.',
   'Er zieht die Gruppe an einem Polizisten vorbei. Das Messer selbst zu fassen, was er zuletzt für seine Pflicht hält, tut er nicht.'],

  // ---- Inszenierung (Figuren, Blickrichtung, Kamerastandpunkte); per Code-Analyse ermittelt, 3D-Bild nicht gesehen ----
  // I1 · abholung, Kap. 10, S. 392 („in einem Sessel in der Nähe der Türe“): Herr 1 verdeckte K. in allen drei Kameras.
  ['for(let u of[-1.58,2.4]){let T=e.actor("herr-im-gehrock",u,3.3)', 'for(let u of[-.6,2.4]){let T=e.actor("herr-im-gehrock",u,3.3)'],
  // I2 · steinbruch, Kap. 10, S. 400–401 („Seine Blicke fielen auf das letzte Stockwerk“): K. blickte vom Fenster weg.
  ['n.actor("josef-k",.04,-4.3,{pose:"quarry",yaw:-.11})', 'n.actor("josef-k",.04,-4.3,{pose:"quarry",yaw:3.03})'],
  // I3 · vorraum, Kap. 2, S. 64 („in einem Kübel Kinderwäsche“): Wäscherin stand mit dem Rücken zum Bottich.
  ['s.actor("gerichtsdienerfrau",-1.17,-1.31,{pose:e?"alert":"washing"});return l.name="gerichtsdienerfrau",l.rotation.y=.48,',
   's.actor("gerichtsdienerfrau",e?-1.17:-1.45,e?-1.31:-2.7,{pose:e?"alert":"washing"});return l.name="gerichtsdienerfrau",l.rotation.y=e?.48:.1,'],
  // I4 · vorraum/wohnung: Standpunkt „Tür zum Saal“ zeigte nicht auf die Tür.
  ['points:[[.9,1.75,2.8],[.9,1.7,.5],[.9,1.65,-1.3]],target:[-1.15,1.15,-2.2],',
   'points:[[.9,1.75,2.8],[.9,1.7,.5],[.9,1.65,-1.3]],target:[-1.15,1.15,-2.2],targets:[[-1.15,1.15,-2.2],[-1.15,1.15,-2.2],[.9,1.3,-3.6]],'],
  // I5 · saal: Standpunkt „Podium“ zeigte K. (den Redner) nicht; Reiter „Versammlung“ im leeren Saal und in der Studentenszene falsch.
  ['target:[0,1.8,-5.5],labels:["Zugang","Versammlung","Podium"],visitViews:{student:{points:[[0,2,5.8],[.14,1.75,.14],[.7,1.67,-1.23]],target:[-.94,1.2,-2.62]}}',
   'target:[0,1.8,-5.5],targets:[[0,1.8,-5.5],[0,1.8,-5.5],[-1,1.8,-5.5]],labels:["Zugang","Versammlung","Podium"],visitViews:{student:{points:[[0,2,5.8],[.14,1.75,.14],[.7,1.67,-1.23]],target:[-.94,1.2,-2.62],labels:["Zugang","Saalmitte","Podium"]},"leerer-saal":{labels:["Zugang","Saalmitte","Podium"]}}'],
  // I6 · grubachs-wohnzimmer, Kap. 1, S. 9: Standpunkt „Wohnzimmer“ verdeckte Willem am Frühstückstisch hinter K.
  ['points:[[1.35,1.78,3.9],[1.2,1.65,.8],[.65,1.62,-1.3]],target:[-1.15,1.25,-3.65]',
   'points:[[1.35,1.78,3.9],[2.4,1.65,.9],[.65,1.62,-1.3]],target:[-1.15,1.25,-3.65]'],
  // I7 · umzug, Kap. 4, S. 141 („drei Sessel … mit Kleidern und Wäsche überhäuft“): Sessel lagen in keinem Standpunkt im Bild.
  ['visitViews:{befragung:df,nacherzaehlung:df}',
   'visitViews:{befragung:df,nacherzaehlung:df,umzug:{points:[[1.4,1.9,3.2],[1,1.8,.8],[.3,1.75,-1.2]],target:[0,1.2,-1.5],targets:[[0,1.2,-1.5],[0,1.2,-1.5],[-1.5,.9,3.9]],labels:["Eingang","Nachttisch","Sessel"]}}'],
  // I8 · verhaftung: Standpunkt „Am Bett“ schnitt Franz ab.
  ['targets:[[-.08,1.23,-1.4],[-1.17,1.24,-1.45],[2.65,1.05,-2.95]]', 'targets:[[-.08,1.23,-1.4],[-.45,1.24,-1.45],[2.65,1.05,-2.95]]'],
  // I9 · beratung, Kap. 6, S. 179–182: Standpunkt „Besucher“ – Onkel verdeckte K. und Huld.
  ['beratung:{target:[-.92,1.13,-3.03],targets:', 'beratung:{points:[[0,1.9,4.4],[-2.1,1.8,-.3],[.2,1.7,-2.5]],target:[-.92,1.13,-3.03],targets:'],
  // I10 · kanzleiausgang, Kap. 7, S. 287: Titorelli neben der Tür war nicht im Bild.
  ['kanzleiausgang:{start:2}', 'kanzleiausgang:{start:2,points:[[.5,1.85,3.6],[.3,1.75,.3],[1.3,1.85,.2]]}'],
  // I11 · block, Kap. 8, S. 319 (Dienstmädchenzimmer): Schlafplatz aus dem Besuchstext war nie im Bild.
  ['block:{target:[-2,1.25,-3.5],', 'block:{target:[-2,1.25,-3.5],targets:[[-2,1.25,-3.5],[-2,1.25,-3.5],[2.85,1.1,-4.9]],'],
  ['"Herd"]},kuendigung:', '"Schlafplatz"]},kuendigung:'],
  // I12 · kuendigung: Leni blickte ins Leere statt zu Huld und Block.
  ['e.actor("leni",-2.04,-1.64,{yaw:-.6})', 'e.actor("leni",-2.04,-1.64,{yaw:2.5})'],
];

// esbuild schreibt Nicht-ASCII-Zeichen als \xHH bzw. \uHHHH.
const kodiere = (s) => [...s].map((c) => {
  const n = c.codePointAt(0);
  if (n < 0x80) return c;
  if (n <= 0xff) return '\\x' + n.toString(16).toUpperCase().padStart(2, '0');
  return '\\u' + n.toString(16).padStart(4, '0');
}).join('');

const ordner = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'raeume', 'assets');
const datei = fs.readdirSync(ordner).find((f) => /^app-.*\.js$/.test(f));
let code = fs.readFileSync(path.join(ordner, datei), 'utf8');
let fehler = 0;
for (const [alt, neu] of KORREKTUREN) {
  const a = kodiere(alt), b = kodiere(neu);
  const anzahl = code.split(a).length - 1;
  if (anzahl === 1) { code = code.replace(a, b); console.log('angewandt:', alt.slice(0, 60)); }
  else if (anzahl === 0 && code.includes(b)) console.log('schon da: ', alt.slice(0, 60));
  else { console.error(`FEHLER (${anzahl}×):`, alt.slice(0, 60)); fehler++; }
}
fs.writeFileSync(path.join(ordner, datei), code);
process.exit(fehler ? 1 : 0);
