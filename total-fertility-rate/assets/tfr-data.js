// Single canonical data module for the Total Fertility Rate (TFR) Indonesia explainer.
// Sources:
// - Badan Pusat Statistik (BPS): SP1971, SP2010, Long Form SP2020 (LF SP2020), Susenas / BKKBN
window.TFR_DATA = {
  brand: {
    name: "Pitu Labs",
    handle: "@pitulabs",
    tagline: "Berhenti Kira-kira, Mulai dari Data",
    palette: {
      navy: "#063459",
      amber: "#FD9E07",
      ivory: "#FAFAF8",
      navySoft: "#EEF3F7",
      amberSoft: "#FFF4E0",
      slateText: "#4B5A68",
      red: "#C92A15",
      redSoft: "#FEE2E2",
      cobalt: "#1D4ED8",
      cobaltSoft: "#DBEAFE",
    },
  },
  replacementLevel: 2.1,
  naiveGuess: 2.0,
  extraMargin: 0.1,
  indonesiaHistory: {
    y1971: 5.61,
    y2010: 2.41,
    y2020: 2.18,
    current: 2.13,
    y1971Display: "5,61",
    y2010Display: "2,41",
    y2020Display: "2,18",
    currentDisplay: "~2,13",
  },
  provinces: {
    papuaPegunungan: {
      label: "Papua Pegunungan",
      tfr: 2.78,
      display: "2,78",
      source: "BPS",
      status: "Di atas batas 2,1",
    },
    dkiJakarta: {
      label: "DKI Jakarta",
      tfr: 1.75,
      display: "1,75",
      source: "BPS",
      status: "Di bawah batas 2,1",
    },
    supportingBelow: "DIY 1,84 · Jatim 1,95",
  },
  sourcesShort: "Sumber: BPS (SP1971–LF SP2020) & BKKBN",
};
