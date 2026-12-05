// Zentrale Preisliste: Preise NUR hier ändern.
// Die Preiskarten unter "Preise", die Paket-Auswahl im Kontaktformular und die
// WhatsApp-Anfrage-Buttons werden beim Laden der Seite automatisch daraus erzeugt.
// Beträge in Euro; Nachkommastellen mit Punkt schreiben (z. B. 62.5 wird zu "62,50 €").
const PREISE = {
  kennenlern: {
    name: "Kennenlernstunde",
    dauerMinuten: 30,
    preis: 40,
  },
  privat: {
    name: "Privatunterricht",
    dauerMinuten: 45,
    preis: 85,
    zehnerkarte: 800,
    zehnerkarteErsparnis: 50,
  },
  duo: {
    name: "Duo-Unterricht",
    dauerMinuten: 45,
    // Optional moeglich: dauerBisMinuten: 50 ergaebe die Anzeige "45 bis 50 Minuten".
    preisProKind: 60,
    zehnerkarteProKind: 550,
    zehnerkarteErsparnisProKind: 50,
    kinder: 2, // Gesamtbeträge (120 € / 1.100 €) werden daraus automatisch berechnet
  },
};

// Aktionen rund um die Preise. Jede lässt sich mit aktiv: false abschalten.
// Sie verschwindet dann von der Seite, ohne dass am HTML etwas zu ändern ist.
const AKTIONEN = {
  // Hinweis auf der Duo-Karte: Ich suche ein passendes Partnerkind.
  // Duo bringt pro Zeitstunde deutlich mehr als Privatunterricht, deshalb
  // lohnt es sich, Eltern ohne Partnerkind aktiv abzuholen.
  duoVermittlung: {
    aktiv: true,
  },

  // Empfehlungsprämie als Rabatt in Euro, nicht als geschenkte Einheit: Eine
  // freie Stunde kostet bei vollem Kalender einen Termin, ein Rabatt nur Geld.
  // Ausgezahlt wird erst, wenn die geworbene Familie eine Zehnerkarte bucht,
  // damit die Prämie nicht schon bei der Kennenlernstunde anfällt.
  // ACHTUNG: Diese drei Beträge stehen auch in AGB Ziffer 6. Wer sie hier
  // ändert, muss die AGB mit ändern, sonst widersprechen sich beide Texte.
  // Abgeschaltet am 2026-12-05: Es melden sich ohnehin genug Familien.
  // Zum Wiedereinschalten aktiv auf true setzen, dann erscheint die Karte
  // wieder. AGB Ziffer 7 beschreibt die Prämie weiterhin.
  empfehlung: {
    aktiv: false,
    rabattWerbend: 30, // Euro für die erste Empfehlung
    rabattWerbendWeitere: 15, // Euro für jede weitere Empfehlung
    rabattGeworben: 20, // Euro für die neu geworbene Familie, immer gleich
  },

  // Geschenkgutschein über einen frei wählbaren Betrag.
  gutschein: {
    aktiv: true,
    mindestbetrag: 40,
  },
};

// Konditionen des Ferien-Intensivkurses. Sie gelten für alle Ferienzeiten
// gleich, deshalb stehen sie hier nur einmal.
//
// format:          Kurzbeschreibung, erscheint als erster Punkt auf der Karte
// dauerMinuten:    Länge einer Einheit
// preisProKind:    Euro je Kind und Einheit
// termineProWoche: zur Auswahl stehende Rhythmen
// ort, zusatz:     Unterrichtsort, gilt für alle Ferienzeiten
// ferienkarte:     true, wenn der Kurs als Ferienkarte gebucht wird
// zusehen:         true, wenn Eltern zuschauen können
// start:           wann der Kurs erstmals läuft
// vorverkauf:      ab wann es Karten gibt
// ausserhalbFerien: was außerhalb der Ferien gilt
const FERIEN_INTENSIV = {
  format: "Duo-Unterricht für zwei Kinder",
  dauerMinuten: 30,
  preisProKind: 30,
  termineProWoche: [2, 3],
  ort: "Seckenheim, Mannheim",
  zusatz: "Privatpool, ohne Badeintritt",
  ferienkarte: true,
  zusehen: true,
  start: "Start im April 2027 in den Osterferien",
  vorverkauf: "Tickets im Vorverkauf ab Mitte Dezember",
  ausserhalbFerien: "Die Intensivbetreuung gilt nur für die Dauer der Ferien. Außerhalb der Ferien findet der Unterricht einmal pro Woche statt.",
};

// Die Ferienzeiten selbst. Die Reihenfolge hier ist die Reihenfolge auf der
// Seite und im Reservierungsformular. Eine Ferienzeit streichen heißt: Eintrag
// löschen, dann verschwindet sie überall. Eine neue dazu: Eintrag ergänzen.
const FERIENKURSE = [
  { name: "Osterferien" },
  { name: "Pfingstferien" },
  { name: "Sommerferien" },
];
