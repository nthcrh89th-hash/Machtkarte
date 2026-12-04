// Inhalte der Zeitleiste „Chronologie des Scheiterns“. Keine Logik, kein Aussehen.
// Grundlage: Notizen des Nutzers „Chronologie des Scheiterns“ (13 Stationen, handschriftlich);
// Inhalte und Schlussfolgerungen daraus, nur in Rechtschreibung und Satzbau geglättet.
//
// Regeln:
// - stationen in der Reihenfolge des Romans (Kapitelfolge der üblichen Ausgaben).
// - figuren verweist auf knoten.id aus daten.js – Figuren werden nur dort beschrieben.
// - versuch / scheitern = Romanhandlung; deutung = Interpretation (wird auf der Seite markiert).
// - spielraum 0–5 = Einschätzung von K.s Handlungsspielraum; keine Angabe aus dem Roman.
// - Keine Seitenzahlen; Zitate nur so, wie der Nutzer sie in seinen Notizen notiert hat.

export default {
  nummer: '02',
  titel: 'Chronologie des Scheiterns',
  untertitel: 'K.s Versuche, seine Lage zu verbessern – und warum sie scheitern. Eine Station anklicken.',

  einleitung: [
    'Von der Verhaftung bis zur Hinrichtung scheitert Josef K. in dreizehn Stationen. Die Kurve zeigt, wie sein Handlungsspielraum sinkt. Die Stufen im Hintergrund entsprechen den Ebenen der Machtkarte.',
    'Fazit: K.s falsches Machtverständnis. Er denkt, dass er den Prozess wie ein Bankgeschäft regeln könne. Er glaubt an Logik, Recht und Hierarchie.',
    'Fazit: Die anonyme Macht des Gerichts. Das Gericht hat kein Gesicht, keine klaren Gesetze und keinen obersten Richter. Es ist eine unsichtbare Macht, die überall ist und nicht bekämpfbar ist.',
  ],

  legende: [
    'Höhe der Kurve = Einschätzung von K.s Handlungsspielraum (Deutung, keine Angabe im Roman).',
    'Figuren in einer Station anklicken → sie werden in der Machtkarte gezeigt.',
  ],

  stationen: [
    {
      id: 'verhaftung', titel: 'Verhaftung', kapitel: 'Verhaftung', spielraum: 4,
      figuren: ['gericht', 'franz', 'willem'],
      versuch: 'K. versucht, den Grund der Verhaftung zu erfahren, und hinterfragt die Legitimität der Wächter.',
      scheitern: 'Der Versuch bleibt erfolglos: K. erfährt weder den Grund der Verhaftung noch die Legitimation der Wächter.',
      deutung: 'K. sieht die Verhaftung jedoch noch als Scherz oder Fehler an.',
    },
    {
      id: 'termin', titel: 'Erster Termin', kapitel: 'Erste Untersuchung', spielraum: 4,
      figuren: ['richter', 'gericht'],
      versuch: 'K. hält im Gerichtssaal eine Rede, die die Undurchsichtigkeit des Gerichts kritisiert. Er versucht, die Zuhörer zu überzeugen.',
      scheitern: 'Die Zuhörer sind jedoch ein Teil des Gerichts. K. wird von den Zuhörern ausgelacht.',
      deutung: 'Illusion der Überlegenheit.',
    },
    {
      id: 'besuch', titel: 'Zweiter Besuch', kapitel: 'Im leeren Sitzungssaal – Der Student', spielraum: 3,
      figuren: ['frau', 'student', 'diener', 'richter'],
      versuch: 'K. versucht, die Frau des Gerichtsdieners zu überzeugen.',
      scheitern: 'Ein Student trägt sie weg zum Untersuchungsrichter.',
      deutung: 'K. kann es nicht verhindern.',
    },
    {
      id: 'kanzleien', titel: 'Kanzleien', kapitel: 'Die Kanzleien', spielraum: 2,
      figuren: ['gericht'],
      versuch: 'K. besucht die Kanzleien.',
      scheitern: 'Ihm wird schwindelig, die Ohnmacht wird körperlich erfahrbar. Er ist auf das Mädchen und den Auskunftgeber angewiesen.',
      deutung: 'Körperliche Ohnmacht.',
    },
    {
      id: 'buerstner', titel: 'Bürstner', kapitel: 'Die Freundin des Fräulein Bürstner', spielraum: 2,
      figuren: ['buerstner', 'k'],
      versuch: 'K. versucht, mit Fräulein Bürstner zu sprechen.',
      scheitern: 'Er scheitert damit, privat mit ihr zu sprechen.',
      deutung: 'Soziales Scheitern: K. wird aufgrund des Prozesses zunehmend isoliert.',
    },
    {
      id: 'waechter', titel: 'Wächter', kapitel: 'Der Prügler', spielraum: 2,
      figuren: ['franz', 'willem', 'pruegler', 'bank', 'gericht'],
      versuch: 'K. versucht, die Bestrafung der Wächter zu verhindern. Er will Franz und Willem durch Argumente und ein Geldangebot vor den Schlägen bewahren.',
      scheitern: 'Das Eingreifen verhindert die Gewalt nicht. Die Gerichtswelt ist sogar in der Bank präsent.',
      deutung: 'K. verdrängt seine Schuld, indem er die Tür zuschlägt.',
    },
    {
      id: 'leni', titel: 'Beim Advokaten', kapitel: 'Der Onkel – Leni', spielraum: 1,
      figuren: ['onkel', 'huld', 'leni'],
      versuch: 'K. lässt sich von Leni ablenken, während sein Onkel, der Advokat und der Kanzleidirektor über seine Angelegenheit sprechen.',
      scheitern: 'Der Onkel sagt zu ihm: „Du hast deiner Sache […] schrecklich geschadet.“',
      deutung: 'Kontrollverlust und Ablenkung.',
    },
    {
      id: 'verteidigung', titel: 'Verteidigung', kapitel: 'Advokat – Fabrikant – Maler', spielraum: 1,
      figuren: ['huld', 'k'],
      versuch: 'K. erwartet vergeblich, dass der Advokat den Prozess schnell und verlässlich zum Ende bringt.',
      scheitern: 'Die Vertretung verschafft ihm keine Kontrolle, die erste Eingabe bleibt unfertig, und K. wird zunehmend nervöser und misstrauischer. Es wird das Gegenteil von dem Gefühl von Kontrolle erzeugt.',
      deutung: 'Systemisches Scheitern: K. begreift die Ausweglosigkeit.',
    },
    {
      id: 'eingabe', titel: 'Eigene Eingabe', kapitel: 'Advokat – Fabrikant – Maler', spielraum: 2,
      figuren: ['huld', 'bank'],
      versuch: 'K. schreibt seine eigene Verteidigung, weil ihm der Advokat zu langsam ging. Er versucht damit, Kontrolle zurückzugewinnen. Er erwägt die Kündigung des Advokaten und versucht, selbst eine Eingabe zu verfassen.',
      scheitern: 'Diese Beschäftigung beeinträchtigt seine Bankarbeit. Als er zum Gerichtsmaler geht, verlässt er die Bank; der Direktor-Stellvertreter übernimmt seine Kunden.',
      deutung: 'Der Versuch, Kontrolle zurückzugewinnen, raubt K. seine Kräfte. Er verliert dadurch auch beruflich Stellung und Kontrolle.',
    },
    {
      id: 'titorelli', titel: 'Titorelli', kapitel: 'Advokat – Fabrikant – Maler', spielraum: 1,
      figuren: ['titorelli', 'gericht'],
      versuch: 'K. erkundigt sich beim Maler Titorelli nach Möglichkeiten, wie er den Prozess schnell abwickeln und damit beenden könnte.',
      scheitern: 'Titorelli erläutert die wirkliche Freisprechung, die scheinbare Freisprechung und die Verschleppung. K. sagt über die Verschleppung und die scheinbare Freisprechung: „Sie verhindern aber auch die wirkliche Freisprechung.“',
      deutung: 'Die Hoffnung auf eine endgültige Lösung schwindet: Titorelli kann auf einen wirklichen Freispruch keinen Einfluss nehmen.',
    },
    {
      id: 'kuendigung', titel: 'Kündigung', kapitel: 'Kaufmann Block – Kündigung des Advokaten', spielraum: 2,
      figuren: ['huld', 'block', 'leni'],
      versuch: 'K. entzieht dem Advokaten die Verteidigung. Dabei erlebt er auch, wie abhängig Kaufmann Block vom Advokaten ist und wie er erniedrigt wird.',
      scheitern: 'K. handelt hier selbstständig, und die Abhängigkeit vom Advokaten wird gelöst. Der Prozess löst sich jedoch nicht in Luft auf: Ein Freispruch oder ein Ende jeglicher Art ist noch nicht erreicht.',
      deutung: 'Block stellt in der Szene das Beispiel dar, was passieren kann, wenn man sich dauerhaft unterwirft und von einer Person abhängig ist. Er ist ein Spiegelbild der Ohnmacht.',
    },
    {
      id: 'dom', titel: 'Im Dom', kapitel: 'Im Dom', spielraum: 1,
      figuren: ['gericht', 'bank'],
      versuch: 'K. sucht Orientierung und einen Ausweg. Er wurde beauftragt, einem italienischen Geschäftsfreund der Bank Kunstdenkmäler im Dom zu zeigen.',
      scheitern: 'K. wartet vergeblich auf den Geschäftsfreund. Im Dom wird er vom Geistlichen gerufen und bekommt erzählt, dass es mit seinem Prozess schlecht stehe. Der Geistliche erzählt die Parabel „Vor dem Gesetz“. K. und der Geistliche haben verschiedene Ansichten bei der Auslegung, und K. verlässt am Ende den Dom, ohne eine Antwort gefunden zu haben. Der Geistliche hat zuvor erläutert, dass er zum Gericht gehöre und dass ein allmähliches Urteil gebildet werde.',
      deutung: 'Die Macht des Gerichts reicht bis in K.s Berufsleben hinein: Der angebliche Geschäftstermin war eine Inszenierung des Gerichts, um K. zu isolieren. Zudem steht der Geistliche auf der Kanzel, räumlich über K., und beansprucht die Wahrheit über das Gesetz. Das Gericht übt psychologischen Druck, Ungewissheit und verdeckte Gewalt aus. K. findet sich im dunklen Dom nicht zurecht und ist auf Hilfe, die Führung des Geistlichen, angewiesen. Er begreift die Parabel nicht als Warnung oder Aufforderung zur Reflexion, sondern diskutiert über die Moral des Türhüters. Er prüft seine eigene Schuld und Verantwortung nicht.',
    },
    {
      id: 'ende', titel: 'Hinrichtung', kapitel: 'Ende', spielraum: 0,
      figuren: ['gericht', 'k'],
      versuch: 'Am Vorabend seines 31. Geburtstags wird K. von zwei Männern aus seiner Wohnung abgeführt.',
      scheitern: 'K. widersetzt sich zuerst, geht dann aber mit und wird im Steinbruch mit einem Messer hingerichtet.',
      deutung: 'Totale Ohnmacht.',
    },
  ],
};
