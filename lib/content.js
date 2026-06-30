import { Target, Users, Handshake, Megaphone } from "lucide-react";

export const C = {
  navy: "#18164B",
  navy2: "#221F5E",
  navy3: "#2C2972",
  sky: "#8AC6FF",
  lime: "#D8FF9D",
  orange: "#FF3700",
  pink: "#FFE0E9",
  paper: "#F5F5FF",
};

export const DOTS = [C.sky, C.lime, C.orange, C.pink];

export const ASSETS = {
  logoLightMark: "/images/logo-light-mark.png",
  logoDarkMark: "/images/logo-dark-mark.png",
  logoLightFull: "/images/logo-light-full.png",
  pattern: "/images/pattern.png",
  pattern2: "/images/pattern2.png",
  wanda: "/images/board/wanda.jpg",
  leny: "/images/board/leny.jpg",
  noel: "/images/board/noel.jpg",
  mayjo: "/images/board/mayjo.jpg",
  martin: "/images/board/martin.jpg",
  esomar: "/images/allies/esomar.png",
  adecc: "/images/allies/adecc.png",
  unibe: "/images/allies/unibe.png",
};

export const NAV_LINKS = [
  ["/", "Inicio"],
  ["/nosotros", "Nosotros"],
  ["/pilares", "Pilares"],
  ["/miembros", "Miembros"],
  ["/junta", "Junta"],
  ["/alianzas", "Alianzas"],
];

export const FOOTER_LINKS = [...NAV_LINKS, ["/contacto", "Contacto"]];

export const PILLARS = [
  ["Visibilidad", "Posicionamos la industria y damos a conocer el valor de la investigación de mercado y opinión.", C.sky, Target],
  ["Captación", "Sumamos nuevas agencias y talento al gremio que representa al sector en el país.", C.lime, Users],
  ["Alianza", "Construimos acuerdos que fortalecen a las empresas asociadas y a la población general.", C.orange, Handshake],
  ["Contenido", "Generamos y divulgamos conocimiento e información relevante para el mercado.", C.pink, Megaphone],
];

export const MEMBERS = [
  "Ipsos", "Venka", "Alpha Consulting", "Quantum", "La Sociedad Consulting",
  "ASISA", "SOLA Strategy", "VCR", "Tratarget", "Profit", "IMSA",
  "Horwath Consulting", "Mercaplan", "Quantum Analytics", "Media Xpress", "Lupa", "Ninja",
];

export const BOARD = [
  ["Wanda Montero", "Presidenta", "Ipsos", "wanda", C.sky],
  ["Leny Matos", "Vicepresidenta", "Venka", "leny", C.lime],
  ["Noel Flores", "Secretario", "Alpha Consulting", "noel", C.orange],
  ["Mayjo Gutiérrez", "Tesorera", "Quantum", "mayjo", C.pink],
  ["Martín Córdova", "Vocal", "La Sociedad Consulting", "martin", C.sky],
];

export const ALLIANCES = [
  [
    "esomar",
    "ESOMAR",
    "World Research",
    C.sky,
    "Organización mundial de agencias de investigación de mercados. En 2025, ADEIMO y ESOMAR suscribieron un acuerdo de colaboración: las agencias asociadas se comprometen a regir sus operaciones bajo el Código de Conducta Internacional ICC/ESOMAR, fortaleciendo la relación entre ambas instituciones y la divulgación de información relevante para la industria.",
  ],
  [
    "adecc",
    "ADECC",
    "Comunicación Comercial",
    C.orange,
    "Acuerdo de colaboración con la Asociación Dominicana de Empresas de Comunicación Comercial que permite compartir conocimiento, aprendizajes e información. Fortalece a las empresas de ambos gremios y a la población general, beneficiando a la industria del mercadeo y la publicidad dominicana.",
  ],
  [
    "unibe",
    "UNIBE",
    "Universidad Iberoamericana",
    C.lime,
    "Convenio con la Universidad Iberoamericana que, junto al Comité Académico de ADEIMO, favorece el desarrollo de iniciativas conjuntas para capacitar en investigación de mercados a todo aquel que busque fortalecer esta habilidad tan relevante hoy.",
  ],
];
