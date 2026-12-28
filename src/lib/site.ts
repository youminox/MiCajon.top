export const SITE_DOMAIN = "MiCajon.top";
export const SITE_NAME = "MiCajon.top";
export const SITE_URL = "https://micajon.top";
export const SITE_TAGLINE =
  "Cajones Peruanos, Flamencos, Bongós, Congas y Percusión Acústica";
export const LAUNCH_DATE_ISO = "2026-12-28";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  description: string;
  accent: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "cajones-flamencos",
    name: "Cajones Flamencos Acústicos y Artesanales",
    shortName: "Cajones Flamencos",
    badge: "Cuerdas en V · Bordonera",
    description:
      "Análisis técnicos y rankings de cajones flamencos de abedul báltico, arce y madera artesanal de Meinl, Schlagwerk, La Rosa, J. Leiva, De Gregorio y Pepote.",
    accent: "#c8101a",
  },
  {
    id: "cajones-peruanos-2en1",
    name: "Cajones Peruanos, Afroperuanos y Convertibles 2-en-1",
    shortName: "Cajones Peruanos & 2-en-1",
    badge: "Madera Pura · Dual",
    description:
      "Cajones peruanos tradicionales secos sin bordones y modelos convertibles con bordonera extraíble 2inOne de Schlagwerk, Sela, Gon Bops, LP y Pearl.",
    accent: "#7a4a00",
  },
  {
    id: "cajones-electroacusticos-viaje",
    name: "Cajones Electroacústicos, Subwoofer, Compactos y Kits DIY",
    shortName: "Electroacústicos & Viaje",
    badge: "Amplificados · Portátiles",
    description:
      "Cajones híbridos amplificados Roland EC-10, cajas con pastilla piezoeléctrica, subwoofer bass-reflex, slap-top de regazo, modelos de viaje y kits para armar.",
    accent: "#0a2a9c",
  },
  {
    id: "bongos-percusion-latina",
    name: "Bongós Acústicos, Parches y Percusión Latina",
    shortName: "Bongós & Percusión",
    badge: "Macho y Hembra · Salsa",
    description:
      "Comparativas de bongós de roble de Siam y ABS de Latin Percussion (Aspire, Matador, Generation II), Meinl, Pearl y Gon Bops, junto con técnica de martillo y afinación.",
    accent: "#c8101a",
  },
  {
    id: "congas-tumbadoras",
    name: "Congas, Tumbadoras y Congas Compactas de Viaje",
    shortName: "Congas & Tumbadoras",
    badge: "Quinto · Conga · Tumba",
    description:
      "Sets de congas con soporte para iniciación y escenario, congas portátiles Giovanni Hidalgo y Pearl Travel Conga, parches Remo y técnica de tumbao.",
    accent: "#7a4a00",
  },
  {
    id: "pedales-percusion-pie",
    name: "Pedales de Bombo para Cajón y Percusión de Pie",
    shortName: "Pedales & Percusión Pie",
    badge: "Cable Remoto · Stompbox",
    description:
      "Pedales específicos para cajón de Schlagwerk, LP, Meinl, DW y Gibraltar, stompboxes digitales Ortega, panderetas de pie y configuración Cajon Drum Kit.",
    accent: "#0a2a9c",
  },
  {
    id: "microfonos-sonorizacion",
    name: "Micrófonos, Pastillas y Sonorización para Cajón",
    shortName: "Micrófonos & Audio",
    badge: "Boundary · Dinámicos · EQ",
    description:
      "Guías de microfonía boundary (Shure Beta 91A, Sennheiser e 901, Behringer BA 19A), dinámicos (SM57, Audix D6, AKG D112), preamps internos y mezcla en directo.",
    accent: "#c8101a",
  },
  {
    id: "fundas-escobillas-accesorios",
    name: "Fundas Acolchadas, Escobillas, Add-ons y Accesorios",
    shortName: "Fundas & Accesorios",
    badge: "Transporte · Timbre",
    description:
      "Mochilas acolchadas para cajón, escobillas de nylon y rods de madera, add-ons laterales con velcro (Heck Stick, Side Kick, castañuelas) y asientos antideslizantes.",
    accent: "#7a4a00",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
