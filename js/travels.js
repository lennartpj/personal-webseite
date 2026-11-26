// ============================================================
//  Wo ich schon überall war – einfach hier ergänzen!
// ============================================================
//
// 1) LÄNDER: werden auf der Karte orange eingefärbt.
//    Englischer Name (z. B. "Germany", "United States of America")
//    oder ISO-3-Code (z. B. "DEU", "USA") – beides geht.
//    Sehr kleine Länder (Monaco, Vatikan, Singapur …) sind auf der
//    Karte nicht als Fläche vorhanden – die einfach unten als Ort eintragen.
const visitedCountries = [
  "Germany",
  "United States of America",
  "Iceland",
  "Netherlands",
  "Spain",
  "Portugal",
  "Cuba",
];

// 2) ORTE (optional): erscheinen als Pin auf der Karte.
//    Koordinaten bekommst du z. B. per Rechtsklick in Google Maps.
//    "note" ist optional und erscheint beim Klick auf den Pin.
const visitedPlaces = [
  // Beispiel: { name: "Berlin", coords: [52.52, 13.405], note: "2023" },
  { name: "Berlin", coords: [52.52, 13.405] },
  { name: "Bremen", coords: [53.0793, 8.8017] },
  { name: "Münster", coords: [51.9607, 7.6261] },
  { name: "Frankfurt am Main", coords: [50.1109, 8.6821] },
  { name: "Oldenburg", coords: [53.1435, 8.2146] },
  { name: "Köln", coords: [50.9375, 6.9603] },
  { name: "Leipzig", coords: [51.3397, 12.3731] },
  { name: "Zwickau", coords: [50.7189, 12.4964] },
  { name: "New York", coords: [40.7128, -74.006] },
  { name: "Reykjavík", coords: [64.1466, -21.9426] },
  { name: "Barcelona", coords: [41.3874, 2.1686] },
  { name: "Valencia", coords: [39.4699, -0.3763] },
];
