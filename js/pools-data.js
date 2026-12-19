// Kursorte, aufgeteilt nach Jahreszeit. Die Reihenfolge hier ist die Reihenfolge auf der
// Seite (Kapitel "Kursorte") und im Anfrageformular (Feld "Wunschort").
//
// Je Zeitraum:
// titel:    Überschrift über den Karten, z. B. "November bis März"
// kurz:     Kurzform für das Anfrageformular, z. B. "Nov. bis März"
// zuhause:  true = Karte "Bei dir zu Hause" erscheint in diesem Zeitraum
// orte:     Liste der Orte
//
// Je Ort:
// tag:     Wochentag (oder z. B. "Alle Kurse")
// ort:     Ort bzw. Stadtteil
// zusatz:  optional, z. B. die Stadt
// Optional je Ort (erscheint dann auf der Karte):
// mapsUrl:         Link zum Bad in Google Maps (in Google Maps auf "Teilen" klicken, Link kopieren)
// oeffnungszeiten: z. B. "Mo-Fr 6-21 Uhr, Sa-So 8-20 Uhr"
// eintritt:        z. B. "5,50 €"
const KURSORT_ZEITRAEUME = [
  {
    titel: "November bis März",
    kurz: "Nov. bis März",
    zuhause: true,
    orte: [
      { tag: "Dienstag", ort: "Neckarau", zusatz: "Mannheim" },
      { tag: "Mittwoch", ort: "Eppelheim" },
      { tag: "Donnerstag", ort: "Heddesheim" },
      { tag: "Freitag", ort: "Weinheim" },
      { tag: "Samstag", ort: "Rohrbach", zusatz: "Heidelberg" },
    ],
  },
  {
    titel: "April bis Oktober",
    kurz: "April bis Okt.",
    zuhause: false,
    orte: [
      { tag: "Alle Kurse", ort: "Seckenheim", zusatz: "Mannheim, beim Rathaus, Privatpool, ohne Badeintritt" },
    ],
  },
];
