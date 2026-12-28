export type MusicalStyle =
  | "flamenco"
  | "afroperuano"
  | "acustico"
  | "latino"
  | "directo-hibrido"
  | "viaje";

export type ExperienceLevel = "principiante" | "intermedio" | "profesional" | "infantil";

export type SoundProfile =
  | "flamenco-cuerdas"
  | "peruano-seco"
  | "dual-2en1"
  | "subwoofer-graves"
  | "electroacustico"
  | "bongos-congas"
  | "set-pedal";

export type BudgetTier = "under-90" | "90-160" | "160-280" | "over-280";

export interface RecommenderInstrument {
  id: string;
  name: string;
  brand: string;
  categoryLabel: string;
  styles: MusicalStyle[];
  levels: ExperienceLevel[];
  soundProfiles: SoundProfile[];
  budget: BudgetTier;
  priceHint: string;
  wood: string;
  snareSystem: string;
  acousticHighlight: string;
  whyChoose: string;
  reviewSlug: string;
  queryES: string;
  queryUS: string;
}

export const STYLE_OPTIONS: { value: MusicalStyle; label: string; hint: string }[] = [
  { value: "flamenco", label: "Flamenco y Rumba", hint: "Bulerías, tangos, sevillanas, rumba" },
  { value: "afroperuano", label: "Afroperuano y Criollo", hint: "Festejo, landó, vals, marinera" },
  { value: "acustico", label: "Acústico Pop / Rock", hint: "Unplugged, bares, sustituto de batería" },
  { value: "latino", label: "Salsa, Son y Latino", hint: "Bongós, congas, tumbao y martillo" },
  { value: "directo-hibrido", label: "Directo Amplificado / Híbrido", hint: "Escenario, iglesia, PA, capas electrónicas" },
  { value: "viaje", label: "Viaje y Práctica Compacta", hint: "Portátil, regazo, mochila o DIY" },
];

export const LEVEL_OPTIONS: { value: ExperienceLevel; label: string }[] = [
  { value: "principiante", label: "Principiante desde cero" },
  { value: "intermedio", label: "Estudiante / Intermedio" },
  { value: "profesional", label: "Profesional (Estudio y Directo)" },
  { value: "infantil", label: "Infantil / Cadete (6–13 años)" },
];

export const SOUND_OPTIONS: { value: SoundProfile; label: string }[] = [
  { value: "flamenco-cuerdas", label: "Flamenco con chasquido y bordón" },
  { value: "dual-2en1", label: "Convertible 2-en-1 (Peruano + Flamenco)" },
  { value: "peruano-seco", label: "Peruano seco puro (sin bordones)" },
  { value: "subwoofer-graves", label: "Subwoofer de graves profundos" },
  { value: "electroacustico", label: "Electroacústico / Híbrido amplificado" },
  { value: "bongos-congas", label: "Bongós o Congas de mano" },
  { value: "set-pedal", label: "Set con pedal de cajón / Stompbox" },
];

export const BUDGET_OPTIONS: { value: BudgetTier; label: string }[] = [
  { value: "under-90", label: "Económico (< 90 €/$)" },
  { value: "90-160", label: "Calidad-Precio (90 – 160 €/$)" },
  { value: "160-280", label: "Gama Media-Alta (160 – 280 €/$)" },
  { value: "over-280", label: "Nivel Profesional (+280 €/$)" },
];

export const RECOMMENDER_CATALOG: RecommenderInstrument[] = [
  {
    id: "schlagwerk-cp404",
    name: "Schlagwerk 2inOne CP404 (Large)",
    brand: "Schlagwerk",
    categoryLabel: "Cajón Dual 2-en-1",
    styles: ["flamenco", "afroperuano", "acustico"],
    levels: ["intermedio", "profesional", "principiante"],
    soundProfiles: ["dual-2en1", "flamenco-cuerdas", "peruano-seco"],
    budget: "160-280",
    priceHint: "185 – 225 €/$",
    wood: "Tapa de haya · Chasis de abedul 8 capas",
    snareSystem: "40 espirales extraíbles en 1 segundo (2inOne)",
    acousticHighlight: "Separación quirúrgica entre grave seco y agudo crujiente",
    whyChoose:
      "Referencia mundial para alternar entre cajón flamenco con bordonera y cajón peruano seco tradicional sin herramientas.",
    reviewSlug: "schlagwerk-2inone-cp404",
    queryES: "Schlagwerk CP404 2inOne cajon",
    queryUS: "Schlagwerk CP404 2inOne Cajon",
  },
  {
    id: "meinl-mcaj100bk",
    name: "Meinl Headliner MCAJ100BK-MA (Maple)",
    brand: "Meinl Percussion",
    categoryLabel: "Cajón Flamenco / Acústico",
    styles: ["acustico", "flamenco"],
    levels: ["principiante", "intermedio"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "90-160",
    priceHint: "105 – 135 €/$",
    wood: "Tapa de arce (Maple) · Chasis MDF acústico",
    snareSystem: "Doble bordonera interna fija + esquinas ajustables",
    acousticHighlight: "Respuesta inmediata desde el primer golpe y bajo precio",
    whyChoose:
      "El superventas indiscutible para principiantes y acústicos pop/rock que buscan un cajón fiable y cómodo desde el día uno.",
    reviewSlug: "meinl-mcaj100bk-ma",
    queryES: "Meinl MCAJ100BK-MA Headliner cajon",
    queryUS: "Meinl MCAJ100BK-MA Headliner Snare Cajon",
  },
  {
    id: "meinl-sc100ab",
    name: "Meinl Snarecraft SC100AB (Baltic Birch)",
    brand: "Meinl Percussion",
    categoryLabel: "Cajón Acústico de Abedul",
    styles: ["acustico", "flamenco"],
    levels: ["intermedio", "principiante", "profesional"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "90-160",
    priceHint: "125 – 155 €/$",
    wood: "100% Abedul báltico · Tapa Almond Birch",
    snareSystem: "Doble bordonera fija de alta sensibilidad",
    acousticHighlight: "Esquinas redondeadas ergonómicas y grave cálido de abedul",
    whyChoose:
      "Salto directo a construcción 100% abedul báltico con una proyección mucho más orgánica que los chasis de MDF.",
    reviewSlug: "meinl-snarecraft-sc100ab",
    queryES: "Meinl Snarecraft SC100AB cajon abedul",
    queryUS: "Meinl Snarecraft SC100AB Baltic Birch Cajon",
  },
  {
    id: "j-leiva-zoco",
    name: "J. Leiva New Zoco 2.0",
    brand: "J. Leiva Percussion",
    categoryLabel: "Cajón Flamenco Español",
    styles: ["flamenco", "acustico"],
    levels: ["principiante", "intermedio"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "90-160",
    priceHint: "115 – 145 €/$",
    wood: "Abedul ruso laminado (Fabricado en Córdoba, España)",
    snareSystem: "2 cuerdas en V con afinación directa exterior D.T.S.",
    acousticHighlight: "Auténtico chasquido flamenco afinable sin llave Allen",
    whyChoose:
      "Fabricación artesanal española con tensores traseros directos a mano para regular el brillo en segundos.",
    reviewSlug: "j-leiva-zoco-2-0",
    queryES: "J Leiva Zoco 2.0 cajon flamenco",
    queryUS: "J Leiva Zoco flamenco cajon",
  },
  {
    id: "la-rosa-blackie",
    name: "La Rosa Percussion Blackie",
    brand: "La Rosa Percussion",
    categoryLabel: "Cajón Flamenco Artesanal",
    styles: ["flamenco", "acustico"],
    levels: ["intermedio", "profesional"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "160-280",
    priceHint: "180 – 220 €/$",
    wood: "Abedul 100% teñido a mano en negro mate",
    snareSystem: "Sistema ETS de cuerdas afinables + Bass Boost",
    acousticHighlight: "Agudo muy sensible al toque suave de dedos y grave redondo",
    whyChoose:
      "Uno de los cajones flamencos hechos en España más equilibrados para bulerías, tangos, acompañamiento al cante y grabación.",
    reviewSlug: "la-rosa-percussion-blackie",
    queryES: "La Rosa Percussion Blackie cajon flamenco",
    queryUS: "La Rosa Percussion Blackie flamenco cajon",
  },
  {
    id: "de-gregorio-chanela",
    name: "De Gregorio (DG) Chanela",
    brand: "De Gregorio",
    categoryLabel: "Cajón Flamenco Profesional",
    styles: ["flamenco", "acustico"],
    levels: ["profesional", "intermedio"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "over-280",
    priceHint: "290 – 340 €/$",
    wood: "Abedul báltico finlandés · Tapa fina 2.5 mm",
    snareSystem: "4 cuerdas en doble V con doble bordonera extraíble",
    acousticHighlight: "Sensibilidad extrema en ghost notes y máxima proyección",
    whyChoose:
      "Estándar de tablaos y estudios profesionales: responde incluso al roce más sutil de las yemas.",
    reviewSlug: "de-gregorio-chanela",
    queryES: "De Gregorio Chanela cajon flamenco",
    queryUS: "De Gregorio DG Chanela Cajon",
  },
  {
    id: "meinl-artisan-seguiriya",
    name: "Meinl Artisan Edition Seguiriya AE-CAJ7 (by Pepote)",
    brand: "Meinl Percussion",
    categoryLabel: "Cajón Luthier Gama Alta",
    styles: ["flamenco"],
    levels: ["profesional"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "over-280",
    priceHint: "420 – 490 €/$",
    wood: "Abedul báltico 11 capas · Tapa Canyon-Burl",
    snareSystem: "16 cuerdas verticales micro-bobinadas por Pepote",
    acousticHighlight: "Compresión acústica de estudio y tacto ergonómico curvo",
    whyChoose:
      "Construido a mano en España por el maestro José Pepote: máxima expresión dinámica en flamenco profesional.",
    reviewSlug: "meinl-artisan-seguiriya-aecaj7",
    queryES: "Meinl Artisan Edition Seguiriya AE-CAJ7",
    queryUS: "Meinl Artisan Edition Seguiriya Line Cajon",
  },
  {
    id: "gon-bops-alex-acuna",
    name: "Gon Bops Alex Acuña Special Edition Peruvian",
    brand: "Gon Bops",
    categoryLabel: "Cajón Peruano Profesional",
    styles: ["afroperuano", "acustico"],
    levels: ["profesional", "intermedio"],
    soundProfiles: ["peruano-seco"],
    budget: "over-280",
    priceHint: "285 – 350 €/$",
    wood: "Maderas seleccionadas (Mohena / Abedul) sin bordones",
    snareSystem: "Tradicional peruano puro (0 cuerdas, 0 bordoneras)",
    acousticHighlight: "Tono seco, maderoso y articulado para festejo y landó",
    whyChoose:
      "Diseñado con la leyenda peruana Alex Acuña para obtener el auténtico timbre criollo y afroperuano de concierto.",
    reviewSlug: "gon-bops-alex-acuna-peruvian-cajon",
    queryES: "Gon Bops Alex Acuna Peruvian cajon",
    queryUS: "Gon Bops Alex Acuna Special Edition Peruvian Cajon",
  },
  {
    id: "schlagwerk-la-peru",
    name: "Schlagwerk La Perú CP4005 (Beechwood)",
    brand: "Schlagwerk",
    categoryLabel: "Cajón Acústico de Cuerdas",
    styles: ["afroperuano", "flamenco", "acustico"],
    levels: ["profesional", "intermedio"],
    soundProfiles: ["flamenco-cuerdas", "peruano-seco"],
    budget: "160-280",
    priceHint: "235 – 275 €/$",
    wood: "Tapa de haya seleccionada · Cuerpo de gabón",
    snareSystem: "Cuerdas internas ajustables individualmente desde la base",
    acousticHighlight: "Timbre orgánico e icónico que definió el cajón europeo",
    whyChoose:
      "Ofrece un ataque seco y maderoso que se mueve con maestría entre el folclore peruano y el flamenco acústico.",
    reviewSlug: "schlagwerk-la-peru-cp4005",
    queryES: "Schlagwerk CP4005 La Peru cajon",
    queryUS: "Schlagwerk CP4005 La Peru Cajon",
  },
  {
    id: "sela-varios",
    name: "Sela Varios Cajon (Bordonera Extraíble)",
    brand: "Sela Percussion",
    categoryLabel: "Cajón Dual 2-en-1 Alemán",
    styles: ["afroperuano", "flamenco", "acustico"],
    levels: ["principiante", "intermedio"],
    soundProfiles: ["dual-2en1", "peruano-seco", "flamenco-cuerdas"],
    budget: "90-160",
    priceHint: "125 – 155 €/$",
    wood: "Chasis de abedul 11 capas (15 mm) · Hecho en Alemania",
    snareSystem: "Sela Snare System extraíble + Clap Corners ajustables",
    acousticHighlight: "Robusto, convertible a peruano en segundos y precio imbatible",
    whyChoose:
      "La puerta de entrada más económica y sólida a un auténtico sistema de bordonera desmontable fabricado en Alemania.",
    reviewSlug: "sela-varios-cajon",
    queryES: "Sela Varios cajon abedul",
    queryUS: "Sela Varios Birch Cajon",
  },
  {
    id: "sela-casela-pro",
    name: "Sela CaSela Pro (Snare On/Off)",
    brand: "Sela Percussion",
    categoryLabel: "Cajón Dual Profesional",
    styles: ["flamenco", "afroperuano", "acustico", "directo-hibrido"],
    levels: ["profesional", "intermedio"],
    soundProfiles: ["dual-2en1", "flamenco-cuerdas", "peruano-seco"],
    budget: "160-280",
    priceHint: "230 – 279 €/$",
    wood: "Abedul 11 capas · Tapa Thin Splash intercambiable",
    snareSystem: "Palanca lateral Snare On/Off instantánea en directo",
    acousticHighlight: "Cambia de sonido flamenco a peruano en medio de una canción",
    whyChoose:
      "Su palanca mecánica permite silenciar la bordonera con un dedo sin girar el cajón ni meter la mano por la boca.",
    reviewSlug: "sela-casela-pro",
    queryES: "Sela CaSela Pro cajon snare on off",
    queryUS: "Sela CaSela Pro Cajon",
  },
  {
    id: "lp-black-box",
    name: "Latin Percussion LP Black Box (LP1428NY)",
    brand: "Latin Percussion (LP)",
    categoryLabel: "Cajón Económico Versátil",
    styles: ["acustico", "afroperuano", "flamenco"],
    levels: ["principiante"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "under-90",
    priceHint: "75 – 89 €/$",
    wood: "Cuerpo ecológico acústico · Tapa de madera natural",
    snareSystem: "Bordonera fija optimizada para clara separación grave/agudo",
    acousticHighlight: "Excelente pegada por debajo de 90 €/$",
    whyChoose:
      "Mejor opción de entrada de gran marca cuando el presupuesto es ajustado pero no quieres un cajón de juguete.",
    reviewSlug: "lp-black-box-lp1428ny",
    queryES: "LP1428NY Latin Percussion Black Box cajon",
    queryUS: "Latin Percussion LP1428NY Black Box Cajon",
  },
  {
    id: "schlagwerk-cp403-medium",
    name: "Schlagwerk 2inOne CP403 Medium (45 cm)",
    brand: "Schlagwerk",
    categoryLabel: "Cajón Infantil / Estatura Baja",
    styles: ["flamenco", "afroperuano", "acustico"],
    levels: ["infantil", "principiante", "intermedio"],
    soundProfiles: ["dual-2en1", "peruano-seco", "flamenco-cuerdas"],
    budget: "160-280",
    priceHint: "165 – 195 €/$",
    wood: "Tapa de haya · Chasis de abedul 45 cm de altura",
    snareSystem: "40 espirales 2inOne extraíbles",
    acousticHighlight: "Altura ergonómica de 45 cm con sonido profesional real",
    whyChoose:
      "Ideal para jóvenes, niños desde 8 años o adultos de estatura baja que buscan comodidad lumbar sin sacrificar graves.",
    reviewSlug: "schlagwerk-2inone-cp403-medium",
    queryES: "Schlagwerk CP403 2inOne Medium cajon",
    queryUS: "Schlagwerk CP403 2inOne Medium Cajon",
  },
  {
    id: "la-rosa-basic",
    name: "La Rosa Percussion Basic / Junior",
    brand: "La Rosa Percussion",
    categoryLabel: "Cajón Iniciación / Junior",
    styles: ["flamenco", "acustico"],
    levels: ["principiante", "infantil"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "under-90",
    priceHint: "69 – 89 €/$",
    wood: "Abedul laminado con acabado natural",
    snareSystem: "Cuerda afinable en V de fácil regulación",
    acousticHighlight: "Sonido flamenco genuino en presupuesto de entrada",
    whyChoose:
      "Diseñado en España para conservatorios, academias de baile y primeros pasos en rumba y sevillanas.",
    reviewSlug: "la-rosa-percussion-basic",
    queryES: "La Rosa Percussion Basic cajon flamenco",
    queryUS: "La Rosa Percussion Basic Cajon",
  },
  {
    id: "roland-ec-10",
    name: "Roland EC-10 El Cajón (Híbrido Amplificado)",
    brand: "Roland",
    categoryLabel: "Cajón Híbrido Electroacústico",
    styles: ["directo-hibrido", "acustico", "flamenco"],
    levels: ["profesional", "intermedio"],
    soundProfiles: ["electroacustico"],
    budget: "over-280",
    priceHint: "499 – 560 €/$",
    wood: "Tapa de sapeli acústica + altavoz coaxial integrado",
    snareSystem: "Acústico + 30 kits electrónicos (pandereta, shaker, 808, caja)",
    acousticHighlight: "Autónomo con pilas AA, sensores independientes centro/borde",
    whyChoose:
      "El único cajón verdaderamente amplificado que superpone percusión electrónica sobre tu toque acústico real.",
    reviewSlug: "roland-ec-10-el-cajon",
    queryES: "Roland EC-10 El Cajon electronico",
    queryUS: "Roland EC-10 Electronic Layered Cajon",
  },
  {
    id: "meinl-pwc100b",
    name: "Meinl Pickup Woodcraft / Snarecraft Electroacústico",
    brand: "Meinl Percussion",
    categoryLabel: "Cajón Electroacústico con Preamp",
    styles: ["directo-hibrido", "acustico", "flamenco"],
    levels: ["intermedio", "profesional"],
    soundProfiles: ["electroacustico", "flamenco-cuerdas"],
    budget: "160-280",
    priceHint: "210 – 265 €/$",
    wood: "Abedul báltico · Pastillas piezoeléctricas integradas",
    snareSystem: "Bordoneras internas + control de volumen y tono con salida Jack 1/4\"",
    acousticHighlight: "Conecta directo a mesa PA o amplificador sin micrófonos",
    whyChoose:
      "Elimina acoples y tiempos de montaje en bares acústicos, iglesias y escenarios pequeños.",
    reviewSlug: "meinl-pwc100b-pickup-woodcraft",
    queryES: "Meinl Pickup Cajon electroacustico abedul",
    queryUS: "Meinl Pickup Snarecraft Woodcraft Cajon",
  },
  {
    id: "meinl-subcaj5wn",
    name: "Meinl Jumbo Bass Subwoofer Cajon (SUBCAJ5WN)",
    brand: "Meinl Percussion",
    categoryLabel: "Cajón Subwoofer Bass-Reflex",
    styles: ["acustico", "directo-hibrido"],
    levels: ["intermedio", "profesional"],
    soundProfiles: ["subwoofer-graves"],
    budget: "160-280",
    priceHint: "185 – 230 €/$",
    wood: "Tapa de nogal (Walnut) · Canal bass-reflex frontal",
    snareSystem: "Bordoneras internas + puerto de subgraves delantero",
    acousticHighlight: "Subgrave tipo bombo de 20\" proyectado hacia el público",
    whyChoose:
      "El rey para dúos acústicos y rock unplugged donde el cajón debe llenar todo el espectro grave de una batería.",
    reviewSlug: "meinl-subcaj5wn-jumbo-subwoofer",
    queryES: "Meinl SUBCAJ5WN Jumbo Bass Subwoofer cajon",
    queryUS: "Meinl SUBCAJ5WN Jumbo Bass Subwoofer Cajon",
  },
  {
    id: "meinl-jc50lnt",
    name: "Meinl Compact Jam Cajon (JC50LNT)",
    brand: "Meinl Percussion",
    categoryLabel: "Cajón Compacto de Viaje",
    styles: ["viaje", "acustico"],
    levels: ["principiante", "intermedio", "infantil"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "under-90",
    priceHint: "79 – 89 €/$",
    wood: "100% Abedul báltico europeo · Formato 38 cm",
    snareSystem: "Doble bordonera fija de respuesta rápida",
    acousticHighlight: "Ligero (~2.7 kg), ideal para mochila, playa y niños",
    whyChoose:
      "Proyección sorprendente en formato compacto que cabe en cualquier maletero y sirve tanto para viaje como para público juvenil.",
    reviewSlug: "meinl-jc50lnt-jam-cajon",
    queryES: "Meinl JC50LNT Compact Jam Cajon",
    queryUS: "Meinl JC50LNT Baltic Birch Jam Cajon",
  },
  {
    id: "meinl-topcaj1mb",
    name: "Meinl Slap-Top Cajon (TOPCAJ1MB)",
    brand: "Meinl Percussion",
    categoryLabel: "Cajón Ergonómico de Regazo",
    styles: ["viaje", "acustico"],
    levels: ["principiante", "intermedio"],
    soundProfiles: ["flamenco-cuerdas", "subwoofer-graves"],
    budget: "90-160",
    priceHint: "105 – 145 €/$",
    wood: "Tapa Makah-Burl en forma de T con puertos frontales",
    snareSystem: "Bordoneras en extremos laterales y grave central",
    acousticHighlight: "Se toca erguido sobre las rodillas sin agachar la espalda",
    whyChoose:
      "Solución definitiva para músicos con molestias lumbares o sesiones de viaje donde no quieres cargar un cajón de 50 cm.",
    reviewSlug: "meinl-topcaj1mb-slap-top",
    queryES: "Meinl TOPCAJ1MB Slap-Top Cajon",
    queryUS: "Meinl TOPCAJ1MB Slap-Top Cajon",
  },
  {
    id: "meinl-myo-caj",
    name: "Meinl Make Your Own Cajon Kit (MYO-CAJ)",
    brand: "Meinl Percussion",
    categoryLabel: "Kit DIY para Construir",
    styles: ["viaje", "acustico"],
    levels: ["principiante", "infantil"],
    soundProfiles: ["flamenco-cuerdas"],
    budget: "under-90",
    priceHint: "55 – 72 €/$",
    wood: "Paneles precortados de abedul báltico",
    snareSystem: "Bordonera incluida + cola y guía de montaje paso a paso",
    acousticHighlight: "Personalízalo con tu barniz, aceite o diseño propio",
    whyChoose:
      "Actividad perfecta para talleres, regalo creativo o aprender desde dentro cómo funciona la acústica de un cajón.",
    reviewSlug: "meinl-myo-caj-kit-construccion",
    queryES: "Meinl MYO-CAJ Make Your Own Cajon kit",
    queryUS: "Meinl MYO-CAJ Make Your Own Cajon Kit",
  },
  {
    id: "lp-aspire-lpa601",
    name: "Latin Percussion LP Aspire Wood Bongos (LPA601)",
    brand: "Latin Percussion (LP)",
    categoryLabel: "Bongós de Madera",
    styles: ["latino", "acustico"],
    levels: ["principiante", "intermedio"],
    soundProfiles: ["bongos-congas"],
    budget: "90-160",
    priceHint: "105 – 135 €/$",
    wood: "Roble de Siam (6¾\" y 8\") · Parches de cuero natural",
    snareSystem: "Aros ergonómicos EZ Curve + llave de afinación incluida",
    acousticHighlight: "Timbre auténtico de salsa, son y bachata a precio justo",
    whyChoose:
      "El par de bongós de madera más recomendado para aprender el patrón de martillo con afinación estable.",
    reviewSlug: "lp-aspire-bongos-lpa601",
    queryES: "Latin Percussion LPA601 Aspire bongos",
    queryUS: "Latin Percussion LPA601 Aspire Wood Bongos",
  },
  {
    id: "lp-gen2-lp201ax",
    name: "Latin Percussion LP Generation II Bongos (LP201AX-2)",
    brand: "Latin Percussion (LP)",
    categoryLabel: "Bongós Profesionales",
    styles: ["latino"],
    levels: ["profesional"],
    soundProfiles: ["bongos-congas"],
    budget: "over-280",
    priceHint: "320 – 385 €/$",
    wood: "Roble de Siam seleccionado (7¼\" y 8⅝\") · Aros Comfort Curve II",
    snareSystem: "Parches naturales seleccionados a mano y herrajes pesados",
    acousticHighlight: "Proyección aguda cortante que destaca en orquestas de salsa",
    whyChoose:
      "Estándar profesional presente en grabaciones históricas de música afrocubana y giras internacionales.",
    reviewSlug: "lp-generation-ii-bongos-lp201ax",
    queryES: "Latin Percussion LP201AX-2 Generation II bongos",
    queryUS: "Latin Percussion LP201AX-2 Generation II Bongos",
  },
  {
    id: "meinl-hb50bk",
    name: "Meinl Journey Series ABS Bongos (HB50BK)",
    brand: "Meinl Percussion",
    categoryLabel: "Bongós Económicos ABS",
    styles: ["latino", "viaje"],
    levels: ["principiante", "infantil"],
    soundProfiles: ["bongos-congas"],
    budget: "under-90",
    priceHint: "62 – 79 €/$",
    wood: "Cascos de plástico ABS irrompible (6½\" y 7½\")",
    snareSystem: "Parches de cuero de búfalo seleccionados y afinables",
    acousticHighlight: "Inmunes a humedad, playa y golpes de transporte",
    whyChoose:
      "Ideal para empezar en percusión latina o llevar de viaje sin preocuparte por deformaciones climáticas.",
    reviewSlug: "meinl-hb50bk-journey-bongos",
    queryES: "Meinl HB50BK Journey bongos",
    queryUS: "Meinl HB50BK Journey Series Bongos",
  },
  {
    id: "lp-aspire-congas-lpa646",
    name: "Latin Percussion LP Aspire Conga Set 10\" & 11\" (LPA646)",
    brand: "Latin Percussion (LP)",
    categoryLabel: "Set de Congas con Soporte",
    styles: ["latino", "afroperuano"],
    levels: ["principiante", "intermedio"],
    soundProfiles: ["bongos-congas"],
    budget: "over-280",
    priceHint: "390 – 460 €/$",
    wood: "Roble de Siam 2 capas · Incluye soporte doble ajustable",
    snareSystem: "Aros EZ Curve + parches de cuero natural de 10\" y 11\"",
    acousticHighlight: "Todo listo para practicar tumbao y guaguancó desde el primer día",
    whyChoose:
      "Paquete completo líder en Amazon que incluye el atril doble de altura regulable para tocar de pie.",
    reviewSlug: "lp-aspire-conga-set-lpa646",
    queryES: "LP Aspire LPA646 conga set soporte",
    queryUS: "Latin Percussion LPA646 Aspire Conga Set",
  },
  {
    id: "lp-compact-conga-lp825",
    name: "LP Giovanni Compact Conga 11\" (LP825)",
    brand: "Latin Percussion (LP)",
    categoryLabel: "Conga Compacta de Viaje",
    styles: ["latino", "viaje", "directo-hibrido"],
    levels: ["profesional", "intermedio"],
    soundProfiles: ["bongos-congas"],
    budget: "160-280",
    priceHint: "215 – 260 €/$",
    wood: "Chasis de aluminio fundido sin casco + parche sintético Evans",
    snareSystem: "Se monta sobre cualquier soporte de caja estándar",
    acousticHighlight: "Cabe en una mochila y entrega slap/abierto de nivel pro",
    whyChoose:
      "Imprescindible para percusionistas urbanos y estudios pequeños donde dos congas completas no caben.",
    reviewSlug: "lp-compact-conga-giovanni-lp825",
    queryES: "LP825 Giovanni Compact Conga 11",
    queryUS: "Latin Percussion LP825 Giovanni Compact Conga",
  },
  {
    id: "schlagwerk-cap100",
    name: "Schlagwerk CAP100 Remote Cajon Pedal",
    brand: "Schlagwerk",
    categoryLabel: "Pedal de Bombo para Cajón",
    styles: ["acustico", "directo-hibrido"],
    levels: ["intermedio", "profesional"],
    soundProfiles: ["set-pedal"],
    budget: "160-280",
    priceHint: "185 – 225 €/$",
    wood: "Base metálica + cable remoto de ultra baja fricción",
    snareSystem: "Maza blanda específica para cuidar la tapa armónica",
    acousticHighlight: "Convierte tu cajón en bombo y libera manos para shaker o hi-hat",
    whyChoose:
      "El pedal por cable más suave y fiable del mercado para construir un Cajon Drum Kit acústico sin latencia.",
    reviewSlug: "schlagwerk-cap100-pedal-cajon",
    queryES: "Schlagwerk CAP100 pedal cajon",
    queryUS: "Schlagwerk CAP100 Cajon Pedal",
  },
  {
    id: "lp-lp1500-pedal",
    name: "Latin Percussion LP1500 Cajon Pedal",
    brand: "Latin Percussion (LP)",
    categoryLabel: "Pedal Remoto para Cajón",
    styles: ["acustico", "directo-hibrido"],
    levels: ["principiante", "intermedio"],
    soundProfiles: ["set-pedal"],
    budget: "90-160",
    priceHint: "115 – 155 €/$",
    wood: "Chasis de acero con placa base universal para cualquier cajón",
    snareSystem: "Maza de espuma especial diseñada para emular el golpe de mano",
    acousticHighlight: "Excelente equilibrio entre respuesta rápida y precio contenido",
    whyChoose:
      "Muy valorado por bateristas que pasan a formato acústico y buscan un tacto familiar con maza suave.",
    reviewSlug: "lp-lp1500-cajon-pedal",
    queryES: "LP1500 Latin Percussion cajon pedal",
    queryUS: "Latin Percussion LP1500 Cajon Pedal",
  },
  {
    id: "ortega-horse-kick-pro",
    name: "Ortega Horse Kick Pro Digital Stompbox",
    brand: "Ortega Guitars",
    categoryLabel: "Stompbox Digital de Pie",
    styles: ["directo-hibrido", "acustico", "viaje"],
    levels: ["intermedio", "profesional", "principiante"],
    soundProfiles: ["set-pedal", "electroacustico"],
    budget: "160-280",
    priceHint: "165 – 199 €/$",
    wood: "Carcasa de madera maciza de sapeli antideslizante",
    snareSystem: "5 samples reales (Cajon Bass, Kick Drum, Cowbell, Cabasa, Tambourine)",
    acousticHighlight: "Acompañamiento rítmico con el pie para guitarristas y cajoneros",
    whyChoose:
      "Permite lanzar un bombo o grave de cajón muestreado directo a PA con sensibilidad a la fuerza de tu pisada.",
    reviewSlug: "ortega-horse-kick-pro-stompbox",
    queryES: "Ortega Horse Kick Pro stompbox",
    queryUS: "Ortega Horse Kick Pro Digital Stompbox",
  },
];

export function getRecommendedInstruments(criteria: {
  style: MusicalStyle;
  level: ExperienceLevel;
  sound: SoundProfile;
  budget: BudgetTier;
}): { item: RecommenderInstrument; score: number }[] {
  const scored = RECOMMENDER_CATALOG.map((item) => {
    let score = 0;
    if (item.styles.includes(criteria.style)) score += 35;
    if (item.soundProfiles.includes(criteria.sound)) score += 40;
    if (item.levels.includes(criteria.level)) score += 15;
    if (item.budget === criteria.budget) {
      score += 25;
    } else {
      const order: BudgetTier[] = ["under-90", "90-160", "160-280", "over-280"];
      const diff = Math.abs(order.indexOf(item.budget) - order.indexOf(criteria.budget));
      if (diff === 1) score += 10;
    }
    return { item, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
