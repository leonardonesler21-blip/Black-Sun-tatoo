// Fonte unica per i dati dello studio (NAP). Usata in header, footer,
// pagina contatti e dati strutturati JSON-LD: deve restare coerente ovunque,
// è ciò che Google incrocia per il profilo Google Business.
//
// Campi marcati VERIFICARE: valori plausibili forniti dal committente ma da
// confermare prima del lancio (vedi README, sezione "Da verificare prima del go-live").

export const site = {
  name: "Black Sun Tattoo Studio",
  shortName: "Black Sun Tattoo",
  tagline: "Tatuaggi neotraditional a Bolzano",
  artist: "Nicola “El Tano”", // VERIFICARE
  style: "Neotraditional",
  url: "https://www.blacksuntattoostudio.it", // PLACEHOLDER: aggiornare con il dominio reale

  address: {
    streetAddress: "Corso Libertà 22/A", // VERIFICARE (alternativa raccolta: "Via A. Locatelli 2")
    postalCode: "39100",
    addressLocality: "Bolzano",
    addressRegion: "BZ",
    addressCountry: "IT",
  },

  phone: "+39 0471 181 1891", // VERIFICARE
  phoneHref: "tel:+390471181891",
  whatsapp: "+39 0471 181 1891", // VERIFICARE
  whatsappHref: "https://wa.me/390471181891",
  email: "blacksun.bolzano@gmail.com", // VERIFICARE

  hours: [
    { days: "Lunedì – Venerdì", time: "15:00 – 19:00" },
    { days: "Sabato", time: "10:00 – 13:00" },
    { days: "Domenica", time: "Chiuso" },
  ], // VERIFICARE

  social: {
    instagram: "https://www.instagram.com/blacksun_tattoo",
    instagramHandle: "@blacksun_tattoo",
    facebook: "https://www.facebook.com/Black%20Sun%20Tattoo%20Studio",
  },

  vatNumber: "[DA COMPLETARE: P.IVA / ragione sociale]",

  mapEmbedSrc:
    "https://www.google.com/maps?q=Corso+Libert%C3%A0+22%2FA,+39100+Bolzano+BZ&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Corso+Libert%C3%A0+22%2FA,+39100+Bolzano+BZ",

  geo: {
    // PLACEHOLDER: coordinate indicative del centro di Bolzano, da sostituire
    // con quelle esatte della sede una volta confermato l'indirizzo.
    latitude: 46.4983,
    longitude: 11.3548,
  },
};

export type ServiceId = "tatuaggi" | "trucco-permanente" | "piercing";

export const services: Array<{
  id: ServiceId;
  name: string;
  short: string;
  description: string[];
  expect: string[];
}> = [
  {
    id: "tatuaggi",
    name: "Tatuaggi",
    short: "Neotraditional e progetti custom, dal flash al pezzo unico.",
    description: [
      "Il cuore dello studio: tatuaggi neotraditional dal segno deciso e dai colori ad alto impatto, oppure progetti custom disegnati su misura per chi cerca un soggetto irripetibile.",
      "Ogni lavoro nasce da un confronto diretto con il cliente: idea, riferimenti, area del corpo e dimensioni vengono discussi prima di mettere ago su pelle.",
    ],
    expect: [
      "Consulenza preventiva, anche solo per valutare fattibilità e budget",
      "Disegno personalizzato per i progetti custom",
      "Colori atossici e anallergici certificati",
      "Materiale sterile monouso a norma di legge",
    ],
  },
  {
    id: "trucco-permanente",
    name: "Trucco permanente",
    short: "Sopracciglia, eyeliner e labbra con tecnica dermopigmentazione.",
    description: [
      "Trattamenti di dermopigmentazione per chi cerca un trucco sempre in ordine: sopracciglia definite, eyeliner, contorno e colore labbra.",
      "Tecnica e pigmenti pensati per un risultato naturale, valutato insieme in fase di consulenza.",
    ],
    expect: [
      "Colloquio iniziale per scegliere forma e tonalità",
      "Pigmenti certificati anallergici",
      "Indicazioni complete per il decorso post-trattamento",
    ],
  },
  {
    id: "piercing",
    name: "Piercing",
    short: "Foratura professionale con materiali sicuri e certificati.",
    description: [
      "Piercing eseguiti con strumentazione monouso e gioielli in materiali biocompatibili, per un risultato sicuro fin dalla prima seduta.",
    ],
    expect: [
      "Valutazione della zona e del gioiello più adatto",
      "Strumenti sterili monouso",
      "Istruzioni dettagliate per la cura della guarigione",
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/studio", label: "Studio" },
  { href: "/servizi", label: "Servizi" },
  { href: "/contatti", label: "Contatti" },
];
