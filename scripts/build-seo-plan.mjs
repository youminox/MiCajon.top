#!/usr/bin/env node
/**
 * Builds the 300-item Anti-Cannibalization SEO & ISR Vault Plan for MiCajon.top
 * - 160 Transactional (16 top-ranking, 82 single-product, 28 product-type, 16 brand, 18 vs-comparison)
 * - 140 Informational (real Google Trends / YouTube Spanish percussion topics, 0 images)
 * - 20 requiresImage:true (all transactional, all Day-1 indexed)
 * - 60 Day-1 indexed (20%, 2026-12-28, 7-8 per cluster) + 240 Vault (80%, 2/day across 120 days)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

const LAUNCH_DATE = "2026-12-28";

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// ============================================================================
// 1. 16 TOP-RANKING PILLARS (2 per cluster — ALL 16 requiresImage: true, Day 1)
// ============================================================================
const TOP_RANKINGS = [
  {
    cluster: "cajones-flamencos",
    slug: "mejores-cajones-flamencos-calidad-precio",
    primaryKeyword: "mejores cajones flamencos calidad precio",
    title: "Mejores Cajones Flamencos Calidad Precio en Amazon",
    amazonBrandsModels: ["Schlagwerk 2inOne CP404", "J. Leiva New Zoco 2.0", "Meinl Snarecraft SC100AB", "La Rosa Percussion Blackie", "De Gregorio Chanela"],
    uniqueVisualBrief: "Lineup of handcrafted birch and dark-stained Spanish flamenco cajons standing on a sunlit oak studio floor with subtle warm shadow depth",
  },
  {
    cluster: "cajones-flamencos",
    slug: "mejores-cajones-flamencos-principiantes",
    primaryKeyword: "mejores cajones flamencos para principiantes",
    title: "Mejores Cajones Flamencos para Principiantes desde Cero",
    amazonBrandsModels: ["Meinl Headliner MCAJ100BK-MA", "J. Leiva New Zoco 2.0", "La Rosa Percussion Basic", "Sela Primera", "LP Black Box LP1428NY"],
    uniqueVisualBrief: "Beginner acoustic flamenco cajon in matte black and natural maple frontplate next to a padded seat pad in a bright home music corner",
  },
  {
    cluster: "cajones-peruanos-2en1",
    slug: "mejores-cajones-peruanos-tradicionales",
    primaryKeyword: "mejores cajones peruanos tradicionales",
    title: "Mejores Cajones Peruanos Tradicionales y Afroperuanos",
    amazonBrandsModels: ["Gon Bops Alex Acuña Peruvian Cajon", "Schlagwerk La Perú CP4005", "Schlagwerk 2inOne CP404", "LP Americana Peruvian", "Sela Varios"],
    uniqueVisualBrief: "Authentic Peruvian cedar and mahogany acoustic cajon resting on warm terracotta floor tiles beside subtle hand percussion in natural afternoon light",
  },
  {
    cluster: "cajones-peruanos-2en1",
    slug: "mejores-cajones-2-en-1-bordonera-extraible",
    primaryKeyword: "mejores cajones 2 en 1 bordonera extraible",
    title: "Mejores Cajones 2 en 1 con Bordonera Extraíble",
    amazonBrandsModels: ["Schlagwerk 2inOne CP404", "Schlagwerk 2inOne Dark Oak CP408", "Sela CaSela Pro", "Sela Varios", "De Gregorio Bravo"],
    uniqueVisualBrief: "German birch 2-in-1 cajon angled slightly to reveal precision wooden craftsmanship and rear sound port inside a modern luthier studio",
  },
  {
    cluster: "cajones-electroacusticos-viaje",
    slug: "mejores-cajones-electroacusticos-amplificados",
    primaryKeyword: "mejores cajones electroacusticos amplificados",
    title: "Mejores Cajones Electroacústicos e Híbridos Amplificados",
    amazonBrandsModels: ["Roland EC-10 El Cajón", "Meinl Pickup Woodcraft PWC100B", "Meinl Pickup Vertical Subwoofer PSUBCAJ6B", "Roland EC-10M", "Meinl PA-CAJ"],
    uniqueVisualBrief: "Hybrid electro-acoustic cajon on a wooden live-club stage connected with a coiled instrument cable beside a compact acoustic monitor",
  },
  {
    cluster: "cajones-electroacusticos-viaje",
    slug: "mejores-cajones-viaje-compactos",
    primaryKeyword: "mejores cajones de viaje y compactos",
    title: "Mejores Cajones de Viaje, Compactos y Slap-Top",
    amazonBrandsModels: ["Meinl Compact Jam Cajon JC50LNT", "Meinl Slap-Top TOPCAJ1MB", "Schlagwerk Cajonito DC300", "J. Leiva Easy Cajon", "Meinl Travel Cajon TCAJ1BK"],
    uniqueVisualBrief: "Compact Baltic birch travel cajon and T-shaped slap-top cajon resting beside a canvas gig backpack on a sunlit wooden bench",
  },
  {
    cluster: "bongos-percusion-latina",
    slug: "mejores-bongos-calidad-precio",
    primaryKeyword: "mejores bongos calidad precio",
    title: "Mejores Bongós Calidad Precio en Amazon España y USA",
    amazonBrandsModels: ["LP Aspire Bongos LPA601", "Meinl Headliner HB100NT", "Meinl Journey HB50BK", "LP City LP601NY", "Pearl Primero PWB-100"],
    uniqueVisualBrief: "Pair of golden Siam oak wooden bongos with natural ivory rawhide heads and chrome rims resting on a warm timber studio table",
  },
  {
    cluster: "bongos-percusion-latina",
    slug: "mejores-bongos-profesionales-madera",
    primaryKeyword: "mejores bongos profesionales de madera",
    title: "Mejores Bongós Profesionales de Madera para Directo",
    amazonBrandsModels: ["LP Generation II LP201AX-2", "LP Matador M201", "Meinl Marathon Free Ride FWB190", "Gon Bops Fiesta Bongos", "Pearl Elite Bongos"],
    uniqueVisualBrief: "Professional dark-stained oak bongos with heavy-duty chrome lugs and hand-selected calfskin heads in a moody recording room",
  },
  {
    cluster: "congas-tumbadoras",
    slug: "mejores-congas-tumbadoras-sets",
    primaryKeyword: "mejores congas y tumbadoras en amazon",
    title: "Mejores Congas y Tumbadoras con Soporte en Amazon",
    amazonBrandsModels: ["LP Aspire Conga Set LPA646", "Meinl Headliner HC512", "LP Matador M752S", "LP City LP646NY", "Toca Synergy 2300"],
    uniqueVisualBrief: "Pair of tall natural-wood Latin congas mounted on a black double stand inside a warm sunlit rehearsal loft with timber floors",
  },
  {
    cluster: "congas-tumbadoras",
    slug: "mejores-congas-compactas-viaje",
    primaryKeyword: "mejores congas compactas de viaje",
    title: "Mejores Congas Compactas y Portátiles de Viaje",
    amazonBrandsModels: ["LP Giovanni Compact Conga LP825", "Pearl Travel Conga PTC-1175", "LP Compact Conga 11.75 LP826", "Meinl Travel Conga", "Remo Tubano"],
    uniqueVisualBrief: "Sleek shell-less compact travel conga mounted on a brushed chrome snare stand in a contemporary urban home music studio",
  },
  {
    cluster: "pedales-percusion-pie",
    slug: "mejores-pedales-para-cajon",
    primaryKeyword: "mejores pedales para cajon",
    title: "Mejores Pedales para Cajón: Cable Remoto y Directos",
    amazonBrandsModels: ["Schlagwerk CAP100 Cajon Pedal", "LP LP1500 Cajon Pedal", "Meinl Direct Drive TMCP", "DW 5000 DWCP5000CJ", "Gibraltar GCP"],
    uniqueVisualBrief: "Close-up editorial photograph of a brushed metal remote cajon bass pedal with soft foam beater mounted in front of a wooden cajon on stage",
  },
  {
    cluster: "pedales-percusion-pie",
    slug: "mejores-stompboxes-panderetas-pie",
    primaryKeyword: "mejores stompboxes y panderetas de pie",
    title: "Mejores Stompboxes y Panderetas de Pie para Acústico",
    amazonBrandsModels: ["Ortega Horse Kick Pro", "Meinl Foot Tambourine FJS2S-BK", "Meinl Foot Cabasa FCA5-L", "LP Foot Tambourine LP188", "Ortega Analog Stompbox"],
    uniqueVisualBrief: "Solid wooden percussion stompbox and black foot tambourine with bright steel jingles placed on dark hardwood studio planks",
  },
  {
    cluster: "microfonos-sonorizacion",
    slug: "mejores-microfonos-para-cajon",
    primaryKeyword: "mejores microfonos para cajon",
    title: "Mejores Micrófonos para Cajón en Directo y Estudio",
    amazonBrandsModels: ["Shure Beta 91A", "Sennheiser e 901", "Behringer BA 19A", "Shure SM57", "Audix D6"],
    uniqueVisualBrief: "Matte black half-cardioid boundary microphone resting beside the rear acoustic port of a handcrafted wooden cajon with an XLR cable in a studio",
  },
  {
    cluster: "microfonos-sonorizacion",
    slug: "mejores-microfonos-congas-bongos-percusion",
    primaryKeyword: "mejores microfonos para congas y bongos",
    title: "Mejores Micrófonos para Congas, Bongós y Percusión",
    amazonBrandsModels: ["Shure SM57", "Sennheiser e 604", "AKG D112 MkII", "Audix D6", "Behringer C-2"],
    uniqueVisualBrief: "Dynamic instrument microphones on low boom stands and clip-on percussion mics positioned cleanly above wooden congas and bongos",
  },
  {
    cluster: "fundas-escobillas-accesorios",
    slug: "mejores-fundas-mochilas-para-cajon",
    primaryKeyword: "mejores fundas y mochilas para cajon",
    title: "Mejores Fundas y Mochilas Acolchadas para Cajón",
    amazonBrandsModels: ["Meinl Deluxe Cajon Bag MDLXCJB", "Schlagwerk TA12 Cajon Backpack", "Meinl Standard MSTCJB", "LP Cajon Bag", "Gator GP-PC309"],
    uniqueVisualBrief: "Heavy-duty padded black nylon cajon backpack standing open next to a birch cajon inside an airy acoustic conservatory hallway",
  },
  {
    cluster: "fundas-escobillas-accesorios",
    slug: "mejores-escobillas-rods-accesorios-cajon",
    primaryKeyword: "mejores escobillas rods y accesorios para cajon",
    title: "Mejores Escobillas, Rods y Add-ons para Cajón",
    amazonBrandsModels: ["Meinl Cajon Brushes SB305", "Vic Firth VKB4 Bru-llet", "ProMark Hot Rods", "Schlagwerk Heck75", "Schlagwerk Side75"],
    uniqueVisualBrief: "Fan arrangement of polymer nylon cajon brushes, wooden dowel rods, velcro castanet add-ons, and foam seat pad on top of a birch cajon",
  },
];

// ============================================================================
// 2. 82 SINGLE-PRODUCT DEEP REVIEWS (4 flagship models get requiresImage: true)
// ============================================================================
const SINGLE_PRODUCTS = [
  // Cluster 1: Cajones Flamencos (14)
  { cluster: "cajones-flamencos", slug: "meinl-hcaj1nt-headliner", model: "Meinl Headliner HCAJ1NT", title: "Meinl Headliner HCAJ1NT: Análisis, Sonido y Opiniones", rivals: ["Meinl MCAJ100BK-MA", "LP Black Box LP1428NY", "J. Leiva New Zoco 2.0"] },
  {
    cluster: "cajones-flamencos",
    slug: "meinl-mcaj100bk-ma",
    model: "Meinl Headliner MCAJ100BK-MA",
    title: "Meinl MCAJ100BK-MA Headliner: Análisis y Opiniones",
    rivals: ["Meinl Snarecraft SC100AB", "Meinl HCAJ1NT", "La Rosa Basic"],
    requiresImage: true,
    uniqueVisualBrief: "Matte black cajon with warm natural maple wood frontplate photographed at a slight angle in a sunlit modern acoustic rehearsal space",
  },
  { cluster: "cajones-flamencos", slug: "meinl-snarecraft-sc100ab", model: "Meinl Snarecraft SC100AB", title: "Meinl Snarecraft SC100AB: Análisis de Abedul Báltico", rivals: ["Schlagwerk CP150 X-One", "Meinl MCAJ100BK-MA", "Sela Varios"] },
  { cluster: "cajones-flamencos", slug: "meinl-snarecraft-sc80ab", model: "Meinl Snarecraft SC80AB", title: "Meinl Snarecraft SC80AB: Reseña, Medidas y Sonido", rivals: ["Meinl Snarecraft SC100AB", "Meinl Compact Jam JC50LNT", "Schlagwerk CP403"] },
  { cluster: "cajones-flamencos", slug: "meinl-woodcraft-wcaj300nt", model: "Meinl Woodcraft WCAJ300NT", title: "Meinl Woodcraft WCAJ300NT: Análisis Profesional", rivals: ["Schlagwerk 2inOne CP404", "De Gregorio Bravo", "La Rosa Blackie"] },
  { cluster: "cajones-flamencos", slug: "meinl-artisan-seguiriya-aecaj7", model: "Meinl Artisan Seguiriya AE-CAJ7", title: "Meinl Artisan Seguiriya AE-CAJ7: Análisis by Pepote", rivals: ["De Gregorio Chanela", "Schlagwerk Super Agile CP580", "Pepote Estudio"] },
  { cluster: "cajones-flamencos", slug: "schlagwerk-cp150-x-one", model: "Schlagwerk X-One CP150", title: "Schlagwerk X-One CP150: Análisis y Opiniones Reales", rivals: ["Sela Primera", "Meinl Snarecraft SC100AB", "J. Leiva New Zoco 2.0"] },
  { cluster: "cajones-flamencos", slug: "schlagwerk-cp580-super-agile", model: "Schlagwerk Super Agile CP580", title: "Schlagwerk Super Agile CP580 Silver Lining: Análisis", rivals: ["Schlagwerk 2inOne CP404", "De Gregorio Chanela", "Sela CaSela Pro"] },
  { cluster: "cajones-flamencos", slug: "la-rosa-percussion-blackie", model: "La Rosa Percussion Blackie", title: "La Rosa Percussion Blackie: Análisis Flamenco Español", rivals: ["J. Leiva New Zoco 2.0", "De Gregorio Bravo", "Schlagwerk 2inOne CP404"] },
  { cluster: "cajones-flamencos", slug: "la-rosa-percussion-basic", model: "La Rosa Percussion Basic", title: "La Rosa Percussion Basic: Opiniones para Iniciación", rivals: ["Meinl MCAJ100BK-MA", "Sela Primera", "J. Leiva New Zoco 2.0"] },
  { cluster: "cajones-flamencos", slug: "j-leiva-zoco-2-0", model: "J. Leiva New Zoco 2.0", title: "J. Leiva New Zoco 2.0: Análisis y Sistema D.T.S.", rivals: ["La Rosa Blackie", "Meinl Snarecraft SC100AB", "Schlagwerk CP150"] },
  { cluster: "cajones-flamencos", slug: "j-leiva-medina", model: "J. Leiva Medina", title: "J. Leiva Medina: Análisis Técnico, Sonido y Opiniones", rivals: ["J. Leiva New Zoco 2.0", "La Rosa Blackie", "De Gregorio Bravo"] },
  { cluster: "cajones-flamencos", slug: "de-gregorio-chanela", model: "De Gregorio DG Chanela", title: "De Gregorio Chanela: Análisis del Cajón Flamenco Pro", rivals: ["De Gregorio Bravo", "Meinl Artisan AE-CAJ7", "Schlagwerk CP580"] },
  { cluster: "cajones-flamencos", slug: "de-gregorio-bravo", model: "De Gregorio DG Bravo", title: "De Gregorio Bravo: Análisis, Especificaciones y Pros", rivals: ["De Gregorio Chanela", "La Rosa Blackie", "Schlagwerk 2inOne CP404"] },

  // Cluster 2: Cajones Peruanos y 2-en-1 (12)
  {
    cluster: "cajones-peruanos-2en1",
    slug: "schlagwerk-2inone-cp404",
    model: "Schlagwerk 2inOne CP404",
    title: "Schlagwerk 2inOne CP404: Análisis Completo y Opiniones",
    rivals: ["Schlagwerk 2inOne CP408", "Sela CaSela Pro", "Meinl Snarecraft SC100AB"],
    requiresImage: true,
    uniqueVisualBrief: "Pale European beechwood frontplate cajon with rounded birch corners photographed in crisp studio daylight on dark walnut flooring",
  },
  { cluster: "cajones-peruanos-2en1", slug: "schlagwerk-2inone-cp408-dark-oak", model: "Schlagwerk 2inOne Dark Oak CP408", title: "Schlagwerk 2inOne Dark Oak CP408: Análisis y Timbre", rivals: ["Schlagwerk 2inOne CP404", "Schlagwerk 2inOne CP432", "Sela CaSela Pro"] },
  { cluster: "cajones-peruanos-2en1", slug: "schlagwerk-2inone-cp403-medium", model: "Schlagwerk 2inOne Medium CP403", title: "Schlagwerk 2inOne CP403 Medium 45 cm: Análisis", rivals: ["Schlagwerk 2inOne CP404", "Meinl Snarecraft SC80AB", "La Rosa Basic"] },
  { cluster: "cajones-peruanos-2en1", slug: "schlagwerk-2inone-deluxe-cp432", model: "Schlagwerk 2inOne Deluxe Makassar CP432", title: "Schlagwerk 2inOne Deluxe CP432 Makassar: Análisis", rivals: ["Schlagwerk 2inOne CP408", "Schlagwerk La Perú CP4005", "De Gregorio Chanela"] },
  { cluster: "cajones-peruanos-2en1", slug: "schlagwerk-la-peru-cp4005", model: "Schlagwerk La Perú CP4005", title: "Schlagwerk La Perú CP4005: Análisis del Clásico Acústico", rivals: ["Schlagwerk 2inOne CP404", "Gon Bops Alex Acuña", "De Gregorio Bravo"] },
  { cluster: "cajones-peruanos-2en1", slug: "sela-primera-cajon", model: "Sela Primera Cajon", title: "Sela Primera: Análisis del Cajón Alemán Económico", rivals: ["Schlagwerk X-One CP150", "Sela Varios", "Meinl MCAJ100BK-MA"] },
  { cluster: "cajones-peruanos-2en1", slug: "sela-varios-cajon", model: "Sela Varios Cajon", title: "Sela Varios: Análisis con Bordonera Extraíble", rivals: ["Sela CaSela Pro", "Schlagwerk 2inOne CP404", "Meinl Snarecraft SC100AB"] },
  { cluster: "cajones-peruanos-2en1", slug: "sela-casela-pro", model: "Sela CaSela Pro Snare On/Off", title: "Sela CaSela Pro: Análisis del Sistema Snare On/Off", rivals: ["Schlagwerk 2inOne CP404", "Sela Varios", "Schlagwerk CP580"] },
  { cluster: "cajones-peruanos-2en1", slug: "gon-bops-alex-acuna-peruvian-cajon", model: "Gon Bops Alex Acuña Peruvian Cajon", title: "Gon Bops Alex Acuña Peruvian Cajon: Análisis Criollo", rivals: ["Schlagwerk La Perú CP4005", "LP Americana LP1433", "Schlagwerk 2inOne CP404"] },
  { cluster: "cajones-peruanos-2en1", slug: "lp-black-box-lp1428ny", model: "LP Black Box LP1428NY", title: "Latin Percussion LP Black Box LP1428NY: Análisis", rivals: ["Meinl MCAJ100BK-MA", "Pearl Primero PBC-507", "La Rosa Basic"] },
  { cluster: "cajones-peruanos-2en1", slug: "lp-americana-angled-lp1433", model: "LP Americana Angled LP1433", title: "LP Americana Angled LP1433: Análisis Ergonómico", rivals: ["Gon Bops Alex Acuña", "Schlagwerk 2inOne CP404", "Meinl Woodcraft WCAJ300NT"] },
  { cluster: "cajones-peruanos-2en1", slug: "pearl-primero-box-cajon-pbc507", model: "Pearl Primero Box Cajon PBC-507", title: "Pearl Primero Box Cajon PBC-507: Análisis y Pros", rivals: ["LP Black Box LP1428NY", "Meinl HCAJ1NT", "Meinl SUBCAJ5WN"] },

  // Cluster 3: Cajones Electroacústicos, Subwoofer, Viaje y Kits DIY (12)
  {
    cluster: "cajones-electroacusticos-viaje",
    slug: "roland-ec-10-el-cajon",
    model: "Roland EC-10 El Cajón",
    title: "Roland EC-10 El Cajón: Análisis del Híbrido Amplificado",
    rivals: ["Roland EC-10M", "Meinl Pickup Woodcraft PWC100B", "Meinl PSUBCAJ6B"],
    requiresImage: true,
    uniqueVisualBrief: "Hybrid acoustic-electronic sapeli wood cajon with top control panel knobs glowing softly on an intimate acoustic stage",
  },
  { cluster: "cajones-electroacusticos-viaje", slug: "roland-ec-10m-mic-processor", model: "Roland EC-10M Mic Processor", title: "Roland EC-10M: Análisis del Procesador y Micrófono", rivals: ["Roland EC-10 El Cajón", "Meinl PA-CAJ", "Shure Beta 91A"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "meinl-subcaj5wn-jumbo-subwoofer", model: "Meinl Jumbo Bass Subwoofer SUBCAJ5WN", title: "Meinl Jumbo Bass Subwoofer SUBCAJ5WN: Análisis", rivals: ["Meinl PSUBCAJ6B", "Pearl Boom Box", "Meinl Woodcraft WCAJ300NT"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "meinl-pwc100b-pickup-woodcraft", model: "Meinl Pickup Woodcraft PWC100B", title: "Meinl Pickup Woodcraft PWC100B: Análisis Amplificado", rivals: ["Roland EC-10 El Cajón", "Meinl PSUBCAJ6B", "Meinl PA-CAJ"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "meinl-psubcaj6b-pickup-subwoofer", model: "Meinl Pickup Subwoofer PSUBCAJ6B", title: "Meinl Pickup Vertical Subwoofer PSUBCAJ6B: Análisis", rivals: ["Meinl SUBCAJ5WN", "Meinl PWC100B", "Roland EC-10"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "meinl-jc50lnt-jam-cajon", model: "Meinl Compact Jam Cajon JC50LNT", title: "Meinl Compact Jam Cajon JC50LNT: Análisis Portátil", rivals: ["Schlagwerk Cajonito DC300", "Meinl Snarecraft SC80AB", "Meinl Travel TCAJ1BK"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "meinl-topcaj1mb-slap-top", model: "Meinl Slap-Top TOPCAJ1MB", title: "Meinl Slap-Top TOPCAJ1MB: Análisis de Cajón de Regazo", rivals: ["Meinl Compact Jam JC50LNT", "LP Americana LP1433", "Meinl Travel TCAJ1BK"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "meinl-tcaj1bk-travel-cajon", model: "Meinl Travel Cajon TCAJ1BK", title: "Meinl Travel Cajon Pad TCAJ1BK: Opiniones y Práctica", rivals: ["Schlagwerk Cajonito DC300", "Meinl Compact Jam JC50LNT", "Meinl Slap-Top TOPCAJ1MB"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "schlagwerk-dc300-cajonito", model: "Schlagwerk DC300 Cajonito", title: "Schlagwerk DC300 Cajonito: Análisis Ultra Compacto", rivals: ["Meinl Compact Jam JC50LNT", "Meinl Travel TCAJ1BK", "J. Leiva Easy Cajon"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "j-leiva-easy-cajon-plegable", model: "J. Leiva Easy Cajon", title: "J. Leiva Easy Cajon Desmontable: Análisis de Viaje", rivals: ["Meinl Compact Jam JC50LNT", "Schlagwerk DC300 Cajonito", "J. Leiva New Zoco 2.0"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "meinl-myo-caj-kit-construccion", model: "Meinl MYO-CAJ Make Your Own Kit", title: "Meinl MYO-CAJ Kit DIY: Análisis y Montaje Paso a Paso", rivals: ["Sela Quick Assembly Kit SE 001", "Meinl MCAJ100BK-MA", "La Rosa Basic"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "sela-quick-assembly-cajon-kit", model: "Sela Quick Assembly Kit SE 001", title: "Sela Quick Assembly Cajon Kit SE 001: Análisis DIY", rivals: ["Meinl MYO-CAJ Kit", "Sela Primera", "Sela Varios"] },

  // Cluster 4: Bongós y Percusión Latina (10)
  {
    cluster: "bongos-percusion-latina",
    slug: "lp-aspire-bongos-lpa601",
    model: "LP Aspire Wood Bongos LPA601",
    title: "LP Aspire Bongos LPA601: Análisis, Afinación y Pros",
    rivals: ["Meinl Headliner HB100NT", "LP City LP601NY", "LP Matador M201"],
    requiresImage: true,
    uniqueVisualBrief: "Siam oak wooden bongos with curved black powder-coated rims and creamy natural rawhide heads placed on a sunlit studio bench",
  },
  { cluster: "bongos-percusion-latina", slug: "lp-generation-ii-bongos-lp201ax", model: "LP Generation II Bongos LP201AX-2", title: "LP Generation II Bongos LP201AX-2: Análisis Pro", rivals: ["LP Matador M201", "Meinl Marathon FWB190", "Gon Bops Fiesta Bongos"] },
  { cluster: "bongos-percusion-latina", slug: "lp-matador-wood-bongos-m201", model: "LP Matador Wood Bongos M201", title: "LP Matador Wood Bongos M201: Análisis y Sonido", rivals: ["LP Generation II LP201AX-2", "LP Aspire LPA601", "Meinl Marathon FWB190"] },
  { cluster: "bongos-percusion-latina", slug: "lp-city-wood-bongos-lp601ny", model: "LP City Wood Bongos LP601NY", title: "LP City Wood Bongos LP601NY: Opiniones para Empezar", rivals: ["LP Aspire LPA601", "Meinl Journey HB50BK", "LP Discovery LP601D"] },
  { cluster: "bongos-percusion-latina", slug: "lp-discovery-bongos-lp601d", model: "LP Discovery Bongos LP601D", title: "LP Discovery Bongos LP601D: Análisis en Composite", rivals: ["Meinl Journey HB50BK", "LP City LP601NY", "LP Aspire LPA601"] },
  { cluster: "bongos-percusion-latina", slug: "meinl-hb50bk-journey-bongos", model: "Meinl Journey ABS Bongos HB50BK", title: "Meinl Journey HB50BK: Análisis de Bongós ABS", rivals: ["LP Discovery LP601D", "Meinl Headliner HB100NT", "LP City LP601NY"] },
  { cluster: "bongos-percusion-latina", slug: "meinl-hb100nt-headliner-bongos", model: "Meinl Headliner Bongos HB100NT", title: "Meinl Headliner HB100NT: Análisis de Bongós Madera", rivals: ["LP Aspire LPA601", "Meinl Journey HB50BK", "Pearl Primero PWB-100"] },
  { cluster: "bongos-percusion-latina", slug: "meinl-fwb190-marathon-free-ride-bongos", model: "Meinl Marathon Free Ride FWB190", title: "Meinl Marathon Free Ride FWB190: Análisis Técnico", rivals: ["LP Matador M201", "LP Generation II LP201AX-2", "Meinl HB100NT"] },
  { cluster: "bongos-percusion-latina", slug: "pearl-primero-bongos-pwb100", model: "Pearl Primero Oak Bongos PWB-100", title: "Pearl Primero Bongos PWB-100: Análisis y Opiniones", rivals: ["LP Aspire LPA601", "Meinl Headliner HB100NT", "Gon Bops Fiesta"] },
  { cluster: "bongos-percusion-latina", slug: "gon-bops-fiesta-bongos", model: "Gon Bops Fiesta Wood Bongos", title: "Gon Bops Fiesta Bongos: Análisis de Madera de Mango", rivals: ["LP Aspire LPA601", "LP Matador M201", "Pearl Primero PWB-100"] },

  // Cluster 5: Congas y Tumbadoras (8)
  { cluster: "congas-tumbadoras", slug: "lp-aspire-conga-set-lpa646", model: "LP Aspire Conga Set LPA646", title: "LP Aspire Conga Set 10 y 11 LPA646: Análisis", rivals: ["Meinl Headliner HC512", "LP City LP646NY", "Toca Synergy 2300"] },
  { cluster: "congas-tumbadoras", slug: "lp-city-conga-set-lp646ny", model: "LP City Conga Set LP646NY", title: "LP City Conga Set LP646NY: Análisis Económico", rivals: ["LP Aspire LPA646", "Meinl Headliner HC555", "Toca Synergy 2300"] },
  { cluster: "congas-tumbadoras", slug: "lp-matador-congas-m752s", model: "LP Matador Wood Congas M752S", title: "LP Matador Congas M752S: Análisis Gama Media-Alta", rivals: ["LP Aspire LPA646", "Meinl Marathon Classic", "LP Classic LP559X"] },
  { cluster: "congas-tumbadoras", slug: "lp-compact-conga-giovanni-lp825", model: "LP Giovanni Compact Conga LP825", title: "LP Giovanni Compact Conga 11 LP825: Análisis", rivals: ["Pearl Travel Conga PTC-1175", "LP Aspire LPA646", "LP Compact 11.75 LP826"] },
  { cluster: "congas-tumbadoras", slug: "meinl-hc512-headliner-conga-set", model: "Meinl Headliner Conga Set HC512", title: "Meinl Headliner Conga Set 11 y 12 HC512: Análisis", rivals: ["LP Aspire LPA646", "Meinl Headliner HC555", "LP Matador M752S"] },
  { cluster: "congas-tumbadoras", slug: "meinl-hc555-headliner-conga-set", model: "Meinl Headliner Conga Set HC555", title: "Meinl Headliner 10 y 11 HC555: Análisis y Cestas", rivals: ["Meinl Headliner HC512", "LP Aspire LPA646", "LP City LP646NY"] },
  { cluster: "congas-tumbadoras", slug: "pearl-travel-conga-ptc1175", model: "Pearl Travel Conga PTC-1175", title: "Pearl Travel Conga 11.75 PTC-1175: Análisis Viaje", rivals: ["LP Giovanni Compact Conga LP825", "LP Aspire LPA646", "Meinl HC512"] },
  { cluster: "congas-tumbadoras", slug: "toca-synergy-conga-set-2300", model: "Toca Synergy Conga Set 2300", title: "Toca Synergy Conga Set 2300: Análisis con Soporte", rivals: ["LP City LP646NY", "LP Aspire LPA646", "Meinl HC555"] },

  // Cluster 6: Pedales de Cajón y Percusión de Pie (8)
  { cluster: "pedales-percusion-pie", slug: "schlagwerk-cap100-pedal-cajon", model: "Schlagwerk CAP100 Cajon Pedal", title: "Schlagwerk CAP100 Pedal de Cajón: Análisis y Latencia", rivals: ["LP LP1500 Cajon Pedal", "Meinl Direct Drive TMCP", "DW 5000 DWCP5000CJ"] },
  { cluster: "pedales-percusion-pie", slug: "lp-lp1500-cajon-pedal", model: "LP LP1500 Cajon Pedal", title: "Latin Percussion LP1500 Pedal para Cajón: Análisis", rivals: ["Schlagwerk CAP100", "Meinl Direct Drive TMCP", "Gibraltar GCP"] },
  { cluster: "pedales-percusion-pie", slug: "meinl-tmcp-direct-drive-cajon-pedal", model: "Meinl Direct Drive Cajon Pedal TMCP", title: "Meinl Direct Drive TMCP: Análisis de Tracción Directa", rivals: ["Schlagwerk CAP100", "LP LP1500", "Gibraltar GCP"] },
  { cluster: "pedales-percusion-pie", slug: "dw-5000-cajon-pedal-dwcp5000cj", model: "DW 5000 Cajon Pedal DWCP5000CJ", title: "DW 5000 Cajon Pedal DWCP5000CJ: Análisis Profesional", rivals: ["Schlagwerk CAP100", "LP LP1500", "Meinl TMCP"] },
  { cluster: "pedales-percusion-pie", slug: "gibraltar-gcp-cajon-pedal", model: "Gibraltar GCP Cajon Pedal", title: "Gibraltar GCP Pedal de Correa para Cajón: Análisis", rivals: ["LP LP1500", "Schlagwerk CAP100", "Meinl TMCP"] },
  { cluster: "pedales-percusion-pie", slug: "ortega-horse-kick-pro-stompbox", model: "Ortega Horse Kick Pro Stompbox", title: "Ortega Horse Kick Pro: Análisis Stompbox Digital", rivals: ["Ortega Analog Stompbox", "Meinl Foot Tambourine", "Roland EC-10M"] },
  { cluster: "pedales-percusion-pie", slug: "meinl-fjs2s-bk-foot-tambourine", model: "Meinl Foot Tambourine FJS2S-BK", title: "Meinl Foot Tambourine FJS2S-BK: Análisis de Pie", rivals: ["LP Foot Tambourine LP188", "Meinl Foot Cabasa FCA5-L", "Ortega Horse Kick Pro"] },
  { cluster: "pedales-percusion-pie", slug: "meinl-fca5-l-foot-cabasa", model: "Meinl Foot Cabasa FCA5-L", title: "Meinl Foot Cabasa FCA5-L: Análisis con Pedal", rivals: ["Meinl Foot Tambourine FJS2S-BK", "Ortega Horse Kick Pro", "LP LP1500"] },

  // Cluster 7: Micrófonos y Sonorización (9)
  { cluster: "microfonos-sonorizacion", slug: "shure-beta-91a-cajon", model: "Shure Beta 91A", title: "Shure Beta 91A para Cajón: Análisis de Referencia", rivals: ["Sennheiser e 901", "Behringer BA 19A", "Audix D6"] },
  { cluster: "microfonos-sonorizacion", slug: "shure-sm57-cajon-percusion", model: "Shure SM57", title: "Shure SM57 en Cajón, Bongós y Congas: Análisis Real", rivals: ["Sennheiser e 604", "Shure Beta 91A", "Audix D6"] },
  { cluster: "microfonos-sonorizacion", slug: "sennheiser-e-901-cajon", model: "Sennheiser e 901", title: "Sennheiser e 901 en Cajón: Análisis Boundary Pro", rivals: ["Shure Beta 91A", "Behringer BA 19A", "AKG D112 MkII"] },
  { cluster: "microfonos-sonorizacion", slug: "behringer-ba-19a-cajon", model: "Behringer BA 19A", title: "Behringer BA 19A para Cajón: Análisis Calidad-Precio", rivals: ["Shure Beta 91A", "Sennheiser e 901", "Shure SM57"] },
  { cluster: "microfonos-sonorizacion", slug: "audix-d6-cajon-graves", model: "Audix D6", title: "Audix D6 en Cajón: Análisis de Subgraves en Directo", rivals: ["AKG D112 MkII", "Shure Beta 91A", "Sennheiser e 602-II"] },
  { cluster: "microfonos-sonorizacion", slug: "akg-d112-mkii-cajon", model: "AKG D112 MkII", title: "AKG D112 MkII para Cajón: Análisis del Clásico Grave", rivals: ["Audix D6", "Shure Beta 91A", "Behringer BA 19A"] },
  { cluster: "microfonos-sonorizacion", slug: "sennheiser-e-604-congas-bongos", model: "Sennheiser e 604", title: "Sennheiser e 604 con Pinza para Congas y Bongós", rivals: ["Shure SM57", "Audix D2", "Behringer BA 19A"] },
  { cluster: "microfonos-sonorizacion", slug: "meinl-pa-caj-preamp-pickup", model: "Meinl PA-CAJ Preamp Pickup", title: "Meinl PA-CAJ Preamp para Cajón: Análisis y Montaje", rivals: ["AKG C411 PP", "Roland EC-10M", "Behringer BA 19A"] },
  { cluster: "microfonos-sonorizacion", slug: "akg-c411-pp-pastilla-contacto", model: "AKG C411 PP", title: "AKG C411 PP Pastilla de Contacto para Cajón: Análisis", rivals: ["Meinl PA-CAJ", "Shure Beta 91A", "Roland EC-10M"] },

  // Cluster 8: Fundas, Escobillas, Add-ons y Accesorios (9)
  { cluster: "fundas-escobillas-accesorios", slug: "meinl-mdlx-cjb-funda-deluxe-cajon", model: "Meinl Deluxe Cajon Bag MDLXCJB", title: "Meinl Deluxe Cajon Bag MDLXCJB: Análisis Acolchado", rivals: ["Schlagwerk TA12 Backpack", "Meinl Standard MSTCJB", "Gator GP-PC309"] },
  { cluster: "fundas-escobillas-accesorios", slug: "schlagwerk-ta12-mochila-cajon", model: "Schlagwerk TA12 Cajon Backpack", title: "Schlagwerk TA12 Mochila para Cajón: Análisis", rivals: ["Meinl Deluxe MDLXCJB", "LP Cajon Bag", "Gator GP-PC309"] },
  { cluster: "fundas-escobillas-accesorios", slug: "schlagwerk-heck75-heck-stick", model: "Schlagwerk Heck75 Heck Stick", title: "Schlagwerk Heck75 Heck Stick: Análisis Add-on Lateral", rivals: ["Schlagwerk Side75", "Meinl Cajon Castanet WC1-L", "Meinl Foot Tambourine"] },
  { cluster: "fundas-escobillas-accesorios", slug: "schlagwerk-side75-side-kick", model: "Schlagwerk Side75 Side Kick", title: "Schlagwerk Side75 Side Kick: Análisis Efecto Clave", rivals: ["Schlagwerk Heck75", "Meinl Cajon Castanet", "Meinl Foot Cabasa"] },
  { cluster: "fundas-escobillas-accesorios", slug: "meinl-sb305-escobillas-cajon", model: "Meinl Cajon Brushes SB305", title: "Meinl Cajon Brushes SB305: Análisis de Escobillas", rivals: ["Vic Firth VKB4 Bru-llet", "ProMark Hot Rods", "Vater Cajon Brush"] },
  { cluster: "fundas-escobillas-accesorios", slug: "vic-firth-vkb4-cajon-bru-llet", model: "Vic Firth VKB4 Cajon Bru-llet", title: "Vic Firth VKB4 Cajon Bru-llet: Análisis Escobilla-Maza", rivals: ["Meinl SB305 Brushes", "ProMark Hot Rods", "Schlagwerk CAP100"] },
  { cluster: "fundas-escobillas-accesorios", slug: "promark-hot-rods-cajon", model: "ProMark Hot Rods para Cajón", title: "ProMark Hot Rods en Cajón: Análisis de Baquetas Rods", rivals: ["Meinl SB305 Brushes", "Vic Firth VKB4", "Meinl Jumbo Bass SB307"] },
  { cluster: "fundas-escobillas-accesorios", slug: "schlagwerk-sp20-cajon-pad", model: "Schlagwerk SP20 / SP60 Cajon Pad", title: "Schlagwerk SP20 y SP60 Cajon Pad: Análisis de Asiento", rivals: ["Meinl CAJ-PAD", "Meinl Deluxe MDLXCJB", "Schlagwerk TA12"] },
  { cluster: "fundas-escobillas-accesorios", slug: "remo-tucked-fiberskyn-parche-bongo-conga", model: "Parches Remo Tucked Fiberskyn", title: "Parches Remo Fiberskyn Tucked para Bongós y Congas", rivals: ["Remo Skyndeep", "LP Rawhide Heads", "Meinl Buffalo Heads"] },
];

// ============================================================================
// 3. 28 PRODUCT-TYPE COMMERCIAL GUIDES (Specific subcategories, zero overlap)
// ============================================================================
const PRODUCT_TYPES = [
  { cluster: "cajones-flamencos", slug: "cajones-flamencos-menos-de-100-euros", kw: "cajones flamencos menos de 100 euros", title: "Mejores Cajones Flamencos por Menos de 100 €/$", models: ["LP Black Box LP1428NY", "La Rosa Basic", "Meinl Compact Jam JC50LNT", "Sela Primera"] },
  { cluster: "cajones-flamencos", slug: "cajones-flamencos-profesionales-abedul", kw: "cajones flamencos profesionales de abedul", title: "Cajones Flamencos Profesionales de Abedul Báltico", models: ["De Gregorio Chanela", "Meinl Artisan Seguiriya AE-CAJ7", "La Rosa Blackie", "Schlagwerk CP580"] },
  { cluster: "cajones-flamencos", slug: "cajones-infantiles-ninos-junior", kw: "cajones flamencos infantiles para ninos", title: "Mejores Cajones Infantiles y Junior para Niños", models: ["Meinl Nino951", "Schlagwerk 2inOne CP403", "La Rosa Junior", "Meinl Compact Jam JC50LNT"] },
  { cluster: "cajones-flamencos", slug: "cajones-cuerdas-afinables-vs-bordonera-modelos", kw: "cajones con cuerdas afinables en v", title: "Mejores Cajones con Cuerdas Afinables en V en Amazon", models: ["J. Leiva New Zoco 2.0", "La Rosa Blackie", "De Gregorio Chanela", "Schlagwerk La Perú CP4005"] },
  { cluster: "cajones-flamencos", slug: "cajones-tapa-inclinada-ergonomicos", kw: "cajones ergonomicos tapa inclinada", title: "Cajones Ergonómicos de Tapa Inclinada para Espalda", models: ["LP Americana Angled LP1433", "Meinl Slap-Top TOPCAJ1MB", "Meinl Ergonomic Cajon", "Schlagwerk CP580"] },
  { cluster: "cajones-peruanos-2en1", slug: "cajones-peruanos-madera-cedro-mohena", kw: "cajones peruanos de madera cedro y mohena", title: "Cajones Peruanos de Madera Pura (Sin Bordón) en Amazon", models: ["Gon Bops Alex Acuña Peruvian", "Schlagwerk La Perú CP4005", "LP Americana Peruvian", "Schlagwerk 2inOne CP404"] },
  { cluster: "cajones-peruanos-2en1", slug: "cajones-bordonera-desmontable-snare-on-off", kw: "cajones con palanca snare on off", title: "Cajones con Palanca Snare On/Off para Directo", models: ["Sela CaSela Pro", "Schlagwerk 2inOne CP404", "Sela Varios", "De Gregorio Bravo"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "cajones-subwoofer-graves-profundos", kw: "cajones subwoofer graves profundos", title: "Mejores Cajones Subwoofer Bass-Reflex para Graves", models: ["Meinl Jumbo Bass SUBCAJ5WN", "Meinl Pickup Subwoofer PSUBCAJ6B", "Pearl Boom Box", "Meinl Woodcraft WCAJ300NT"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "cajones-slap-top-tocar-en-piernas", kw: "cajones slap top de regazo", title: "Mejores Cajones Slap-Top para Tocar en las Piernas", models: ["Meinl Slap-Top TOPCAJ1MB", "Meinl Pickup Slap-Top PTOPCAJ4MH-M", "LP Slaptop", "Meinl Travel TCAJ1BK"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "kits-construir-cajon-madera-diy", kw: "kits para construir cajon flamenco diy", title: "Mejores Kits DIY para Construir tu Propio Cajón", models: ["Meinl MYO-CAJ Kit", "Sela Quick Assembly Kit SE 001", "Schlagwerk CBA2S MyCajon Kit"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "packs-cajon-con-funda-y-pad", kw: "packs cajon con funda acolchada y asiento", title: "Mejores Packs de Cajón con Funda y Asiento en Amazon", models: ["Meinl MCAJ100BK-MA + Funda", "Schlagwerk CP404 + TA12 + SP20", "Sela Varios Pack", "J. Leiva New Zoco 2.0 Pack"] },
  { cluster: "bongos-percusion-latina", slug: "bongos-principiantes-baratos", kw: "bongos baratos para principiantes", title: "Mejores Bongós Baratos para Principiantes (< 80 €/$)", models: ["Meinl Journey HB50BK", "LP Discovery LP601D", "LP City LP601NY", "Meinl Headliner HB100NT"] },
  { cluster: "bongos-percusion-latina", slug: "bongos-fibra-abs-resistentes-humedad", kw: "bongos de abs y fibra resistentes", title: "Bongós de ABS y Fibra Resistentes a Humedad y Viaje", models: ["Meinl Journey HB50BK", "LP Discovery LP601D", "Meinl Free Ride Fiberglass", "Toca Synergy ABS"] },
  { cluster: "bongos-percusion-latina", slug: "soportes-atriles-para-bongos", kw: "soportes y atriles para bongos", title: "Mejores Soportes y Atriles de Pie para Bongós", models: ["LP Aspire Bongo Stand LPA245", "Meinl Headliner Bongo Stand THBS", "Gibraltar 5716 Bongo Stand", "LP Camlock Bongo Stand"] },
  { cluster: "bongos-percusion-latina", slug: "parches-repuesto-bongos-cuero-sinteticos", kw: "parches de repuesto para bongos", title: "Parches de Repuesto para Bongós: Cuero vs Remo", models: ["Remo Tucked Fiberskyn 7.15 y 8.5", "Remo Skyndeep Bongo", "LP Aspire Rawhide Heads", "Meinl Buffalo Heads"] },
  { cluster: "congas-tumbadoras", slug: "congas-principiantes-con-soporte", kw: "congas para principiantes con soporte", title: "Mejores Congas para Principiantes con Soporte Incluido", models: ["LP Aspire LPA646", "LP City LP646NY", "Meinl Headliner HC555", "Toca Synergy 2300"] },
  { cluster: "congas-tumbadoras", slug: "soportes-fundas-para-congas", kw: "soportes dobles y fundas para congas", title: "Mejores Soportes Dobles, Cestas y Fundas para Congas", models: ["LP Aspire Double Conga Stand", "Meinl Steely II Conga Stand", "Meinl Professional Conga Bag", "LP Conga Gig Bag"] },
  { cluster: "congas-tumbadoras", slug: "parches-repuesto-congas-quinto-tumba", kw: "parches de repuesto para congas", title: "Parches de Repuesto para Congas (10, 11, 11.75 y 12.5\")", models: ["Remo Fiberskyn Tucked Conga", "Remo Symmetry Skyndeep", "LP Hand Picked Rawhide", "Meinl True Skin Buffalo"] },
  { cluster: "pedales-percusion-pie", slug: "pedales-cajon-cable-vs-traccion-directa", kw: "pedales cajon cable remoto vs traccion directa", title: "Pedales de Cajón por Cable vs Tracción Directa", models: ["Schlagwerk CAP100", "Meinl Direct Drive TMCP", "LP LP1500", "DW 5000 DWCP5000CJ"] },
  { cluster: "pedales-percusion-pie", slug: "mazas-espuma-goma-pedal-cajon", kw: "mazas blandas para pedal de cajon", title: "Mazas Blandas de Espuma y Goma para Pedal de Cajón", models: ["Meinl CPB1 Soft Foam Beater", "LP Cajon Beater", "Schlagwerk Beater", "Vic Firth Cajon Beater"] },
  { cluster: "pedales-percusion-pie", slug: "sets-acusticos-cajon-pedal-hihat", kw: "cajon drum kit set acustico", title: "Cómo Armar un Cajon Drum Kit: Set Completo en Amazon", models: ["Schlagwerk CAP100", "Meinl HCS 13 Hi-Hat", "Meinl SB305 Brushes", "Schlagwerk Heck75"] },
  { cluster: "microfonos-sonorizacion", slug: "microfonos-boundary-superficie-cajon", kw: "microfonos boundary de superficie para cajon", title: "Mejores Micrófonos Boundary de Superficie para Cajón", models: ["Shure Beta 91A", "Sennheiser e 901", "Behringer BA 19A", "Audix ADX60"] },
  { cluster: "microfonos-sonorizacion", slug: "microfonos-baratos-grabar-cajon-casa", kw: "microfonos baratos para grabar cajon", title: "Mejores Micrófonos Baratos para Cajón (< 80 €/$)", models: ["Behringer BA 19A", "Behringer C-2 Par Estéreo", "Shure PGA52", "Audio-Technica ATR2100x"] },
  { cluster: "microfonos-sonorizacion", slug: "amplificadores-acusticos-para-cajon", kw: "amplificadores portatiles para cajon acustico", title: "Mejores Amplificadores Acústicos y Portátiles para Cajón", models: ["Roland Street Cube EX", "Bose S1 Pro+", "Fishman Loudbox Mini", "Behringer MPA40BT"] },
  { cluster: "microfonos-sonorizacion", slug: "soportes-pinzas-cables-xlr-microfono-cajon", kw: "soportes bajos y pinzas microfono cajon", title: "Pies Bajos, Pinzas de Boca y Cables XLR para Cajón", models: ["K&M 25950 Low Mic Stand", "Meinl Cajon Mic Mount", "Cordial XLR Neutrik", "Sennheiser MZH 604"] },
  { cluster: "fundas-escobillas-accesorios", slug: "fundas-rigidas-mochilas-impermeables-cajon", kw: "fundas impermeables acolchadas para cajon", title: "Fundas Impermeables y Reforzadas para Viajar con Cajón", models: ["Meinl Deluxe MDLXCJB", "Schlagwerk TA12 Backpack", "Gator GP-PC309", "Protection Racket Cajon Case"] },
  { cluster: "fundas-escobillas-accesorios", slug: "castanuelas-panderetas-velcro-para-cajon", kw: "castanuelas y panderetas velcro para cajon", title: "Castañuelas, Jingles y Add-ons con Velcro para Cajón", models: ["Schlagwerk Heck75", "Schlagwerk Side75", "Meinl Cajon Castanet WC1-L", "LP Cajon Castanet"] },
  { cluster: "fundas-escobillas-accesorios", slug: "shakers-huevitos-maracas-cajoneros", kw: "shakers de dedo y percusion menor cajon", title: "Shakers de Dedo, Motion Shakers y Cencerros para Cajón", models: ["Meinl Motion Shaker MS-BK", "Meinl Finger Jingles FJS1A", "LP Egg Shakers", "LP Black Beauty Cowbell"] },
];

// ============================================================================
// 4. 16 BRAND COMMERCIAL HUBS
// ============================================================================
const BRANDS = [
  { cluster: "cajones-flamencos", slug: "cajones-meinl-percussion", brand: "Meinl Percussion", title: "Cajones Meinl Percussion: Comparativa de Todas las Gamas", models: ["Meinl MCAJ100BK-MA", "Meinl Snarecraft SC100AB", "Meinl Woodcraft WCAJ300NT", "Meinl SUBCAJ5WN", "Meinl Artisan AE-CAJ7"] },
  { cluster: "cajones-peruanos-2en1", slug: "cajones-schlagwerk", brand: "Schlagwerk", title: "Cajones Schlagwerk: Guía de Series X-One, 2inOne y La Perú", models: ["Schlagwerk CP150", "Schlagwerk 2inOne CP404", "Schlagwerk CP408", "Schlagwerk La Perú CP4005", "Schlagwerk CP580"] },
  { cluster: "cajones-peruanos-2en1", slug: "cajones-latin-percussion-lp", brand: "Latin Percussion (LP)", title: "Cajones Latin Percussion (LP): Comparativa de Modelos", models: ["LP Black Box LP1428NY", "LP Aspire Cajon", "LP Americana LP1433", "LP Festivo", "LP Matador Cajon"] },
  { cluster: "cajones-flamencos", slug: "cajones-la-rosa-percussion", brand: "La Rosa Percussion", title: "Cajones La Rosa Percussion: Gamas y Cuál Comprar", models: ["La Rosa Basic", "La Rosa Blackie", "La Rosa Junior", "La Rosa Studio", "La Rosa Cobre"] },
  { cluster: "cajones-flamencos", slug: "cajones-j-leiva", brand: "J. Leiva Percussion", title: "Cajones J. Leiva: Guía de Modelos Zoco, Medina y Alma", models: ["J. Leiva New Zoco 2.0", "J. Leiva Medina", "J. Leiva Alma", "J. Leiva Omeya", "J. Leiva Easy Cajon"] },
  { cluster: "cajones-flamencos", slug: "cajones-de-gregorio-dg", brand: "De Gregorio (DG)", title: "Cajones De Gregorio (DG): Tokayo, Bravo y Chanela", models: ["De Gregorio Tokayo", "De Gregorio Compass", "De Gregorio Bravo", "De Gregorio Chanela", "De Gregorio Yaqui"] },
  { cluster: "cajones-peruanos-2en1", slug: "cajones-sela-percussion", brand: "Sela Percussion", title: "Cajones Sela Percussion: Primera, Varios y CaSela Pro", models: ["Sela Primera", "Sela Varios", "Sela CaSela Pro", "Sela Quick Assembly Kit", "Sela Wave"] },
  { cluster: "cajones-flamencos", slug: "cajones-pepote-percusion", brand: "Pepote Percusión", title: "Cajones Pepote: Artesanía Flamenca de Básico a Pro", models: ["Pepote Básico", "Pepote Jaleo", "Pepote Estudio", "Meinl Artisan Seguiriya by Pepote"] },
  { cluster: "cajones-peruanos-2en1", slug: "cajones-percusion-gon-bops", brand: "Gon Bops", title: "Gon Bops en Amazon: Cajones Peruanos, Bongós y Congas", models: ["Gon Bops Alex Acuña Peruvian", "Gon Bops Fiesta Cajon", "Gon Bops Fiesta Bongos", "Gon Bops Tumbao Congas"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "cajones-percusion-pearl", brand: "Pearl Percussion", title: "Pearl Percussion: Cajones Primero, Boom Box y Travel Conga", models: ["Pearl Primero PBC-507", "Pearl Boom Box PCJ-633BB", "Pearl Travel Conga PTC-1175", "Pearl Primero Bongos PWB-100"] },
  { cluster: "pedales-percusion-pie", slug: "cajones-stompbox-ortega", brand: "Ortega Guitars Percussion", title: "Ortega Percussion: Cajones de Abedul y Stompboxes", models: ["Ortega Horse Kick Pro", "Ortega Analog Stompbox", "Ortega Birch Cajon", "Ortega Cajon Pedal"] },
  { cluster: "bongos-percusion-latina", slug: "bongos-latin-percussion-lp", brand: "LP Bongós", title: "Bongós Latin Percussion (LP): Aspire, Matador y Gen II", models: ["LP Discovery LP601D", "LP City LP601NY", "LP Aspire LPA601", "LP Matador M201", "LP Generation II LP201AX-2"] },
  { cluster: "congas-tumbadoras", slug: "bongos-congas-meinl-percussion", brand: "Meinl Percusión Latina", title: "Bongós y Congas Meinl: Series Journey, Headliner y Marathon", models: ["Meinl Journey HB50BK", "Meinl Headliner HB100NT", "Meinl Marathon FWB190", "Meinl HC512", "Meinl HC555"] },
  { cluster: "congas-tumbadoras", slug: "percusion-toca-tycoon", brand: "Toca y Tycoon Percussion", title: "Congas y Bongós Toca y Tycoon: Comparativa en Amazon", models: ["Toca Synergy 2300 Congas", "Toca Synergy Bongos", "Tycoon Supremo Congas", "Tycoon Master Bongos"] },
  { cluster: "microfonos-sonorizacion", slug: "microfonos-shure-percusion", brand: "Shure Percusión", title: "Micrófonos Shure para Cajón y Percusión: Guía Completa", models: ["Shure Beta 91A", "Shure SM57", "Shure Beta 52A", "Shure PGA52", "Shure SM81"] },
  { cluster: "microfonos-sonorizacion", slug: "microfonos-sennheiser-audix-percusion", brand: "Sennheiser y Audix", title: "Micrófonos Sennheiser y Audix para Cajón y Congas", models: ["Sennheiser e 901", "Sennheiser e 604", "Sennheiser e 602-II", "Audix D6", "Audix ADX60"] },
];

// ============================================================================
// 5. 18 HEAD-TO-HEAD VS COMPARISONS
// ============================================================================
const VS_COMPARISONS = [
  { cluster: "cajones-peruanos-2en1", slug: "schlagwerk-2inone-cp404-vs-meinl-snarecraft-sc100", kw: "schlagwerk 2inone cp404 vs meinl snarecraft sc100", title: "Schlagwerk 2inOne CP404 vs Meinl Snarecraft SC100", models: ["Schlagwerk 2inOne CP404", "Meinl Snarecraft SC100AB", "Sela Varios"] },
  { cluster: "cajones-flamencos", slug: "meinl-hcaj1nt-vs-meinl-mcaj100bk-ma", kw: "meinl hcaj1nt vs mcaj100bk-ma", title: "Meinl HCAJ1NT vs MCAJ100BK-MA: ¿Cuál Comprar?", models: ["Meinl Headliner HCAJ1NT", "Meinl Headliner MCAJ100BK-MA", "Meinl Snarecraft SC100AB"] },
  { cluster: "cajones-flamencos", slug: "la-rosa-blackie-vs-j-leiva-zoco-2-0", kw: "la rosa blackie vs j leiva zoco 2.0", title: "La Rosa Blackie vs J. Leiva New Zoco 2.0: Comparativa", models: ["La Rosa Percussion Blackie", "J. Leiva New Zoco 2.0", "De Gregorio Bravo"] },
  { cluster: "cajones-flamencos", slug: "de-gregorio-chanela-vs-de-gregorio-bravo", kw: "de gregorio chanela vs bravo", title: "De Gregorio Chanela vs DG Bravo: ¿Merece la Diferencia?", models: ["De Gregorio Chanela", "De Gregorio Bravo", "Meinl Artisan AE-CAJ7"] },
  { cluster: "cajones-peruanos-2en1", slug: "schlagwerk-2inone-cp404-vs-schlagwerk-la-peru-cp4005", kw: "schlagwerk 2inone cp404 vs la peru cp4005", title: "Schlagwerk 2inOne CP404 vs La Perú CP4005: Duelo", models: ["Schlagwerk 2inOne CP404", "Schlagwerk La Perú CP4005", "Schlagwerk CP408"] },
  { cluster: "cajones-peruanos-2en1", slug: "sela-primera-vs-schlagwerk-cp150-x-one", kw: "sela primera vs schlagwerk cp150 x-one", title: "Sela Primera vs Schlagwerk X-One CP150: Iniciación", models: ["Sela Primera", "Schlagwerk X-One CP150", "Meinl MCAJ100BK-MA"] },
  { cluster: "cajones-peruanos-2en1", slug: "sela-varios-vs-sela-casela-pro", kw: "sela varios vs sela casela pro", title: "Sela Varios vs Sela CaSela Pro: Palanca vs Extraíble", models: ["Sela Varios", "Sela CaSela Pro", "Schlagwerk 2inOne CP404"] },
  { cluster: "cajones-peruanos-2en1", slug: "lp-black-box-lp1428ny-vs-meinl-snarecraft", kw: "lp black box vs meinl snarecraft", title: "LP Black Box LP1428NY vs Meinl Snarecraft: Comparativa", models: ["LP Black Box LP1428NY", "Meinl Snarecraft SC100AB", "Meinl MCAJ100BK-MA"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "roland-ec-10-vs-roland-ec-10m", kw: "roland ec-10 vs roland ec-10m", title: "Roland EC-10 vs Roland EC-10M: ¿Cajón o Procesador?", models: ["Roland EC-10 El Cajón", "Roland EC-10M", "Meinl Pickup Woodcraft PWC100B"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "meinl-subwoofer-subcaj5wn-vs-pearl-boom-box", kw: "meinl subwoofer subcaj5wn vs pearl boom box", title: "Meinl Subwoofer SUBCAJ5WN vs Pearl Boom Box: Graves", models: ["Meinl Jumbo Bass SUBCAJ5WN", "Pearl Boom Box PCJ-633BB", "Meinl PSUBCAJ6B"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "meinl-myo-caj-vs-sela-quick-assembly-kit", kw: "meinl myo-caj vs sela quick assembly kit", title: "Meinl MYO-CAJ vs Sela Quick Assembly Kit: Mejor DIY", models: ["Meinl MYO-CAJ Kit", "Sela Quick Assembly Kit SE 001", "Sela Primera"] },
  { cluster: "bongos-percusion-latina", slug: "lp-aspire-lpa601-vs-meinl-headliner-hb100-bongos", kw: "lp aspire lpa601 vs meinl headliner hb100", title: "LP Aspire LPA601 vs Meinl Headliner HB100: Bongós", models: ["LP Aspire LPA601", "Meinl Headliner HB100NT", "LP City LP601NY"] },
  { cluster: "bongos-percusion-latina", slug: "lp-matador-m201-vs-lp-generation-ii-lp201ax-bongos", kw: "lp matador m201 vs lp generation ii lp201ax", title: "LP Matador M201 vs LP Generation II LP201AX-2", models: ["LP Matador M201", "LP Generation II LP201AX-2", "Meinl Marathon FWB190"] },
  { cluster: "congas-tumbadoras", slug: "lp-aspire-lpa646-vs-meinl-headliner-hc512-congas", kw: "lp aspire lpa646 vs meinl headliner hc512", title: "LP Aspire LPA646 vs Meinl Headliner HC512: Congas", models: ["LP Aspire LPA646", "Meinl Headliner HC512", "LP City LP646NY"] },
  { cluster: "congas-tumbadoras", slug: "lp-compact-conga-lp825-vs-pearl-travel-conga", kw: "lp compact conga lp825 vs pearl travel conga", title: "LP Compact Conga LP825 vs Pearl Travel Conga PTC-1175", models: ["LP Giovanni Compact Conga LP825", "Pearl Travel Conga PTC-1175", "LP Aspire LPA646"] },
  { cluster: "pedales-percusion-pie", slug: "schlagwerk-cap100-vs-lp1500-pedal-cajon", kw: "schlagwerk cap100 vs lp1500 pedal cajon", title: "Schlagwerk CAP100 vs LP1500: Mejor Pedal de Cajón", models: ["Schlagwerk CAP100", "LP LP1500 Cajon Pedal", "Meinl Direct Drive TMCP"] },
  { cluster: "microfonos-sonorizacion", slug: "shure-beta-91a-vs-sennheiser-e-901-cajon", kw: "shure beta 91a vs sennheiser e 901 cajon", title: "Shure Beta 91A vs Sennheiser e 901 para Cajón", models: ["Shure Beta 91A", "Sennheiser e 901", "Behringer BA 19A"] },
  { cluster: "microfonos-sonorizacion", slug: "shure-beta-91a-vs-behringer-ba-19a-cajon", kw: "shure beta 91a vs behringer ba 19a cajon", title: "Shure Beta 91A vs Behringer BA 19A: ¿Compensa el Precio?", models: ["Shure Beta 91A", "Behringer BA 19A", "Shure SM57"] },
];

// ============================================================================
// 6. 140 INFORMATIONAL TREND-BASED GUIDES (0 images, distributed across 8 clusters)
// ============================================================================
const INFORMATIONALS = [
  // Cluster 1: cajones-flamencos (20)
  { cluster: "cajones-flamencos", slug: "diferencia-cajon-peruano-y-cajon-flamenco", kw: "diferencia entre cajon peruano y cajon flamenco", title: "Diferencia entre Cajón Peruano y Cajón Flamenco", rec: ["Schlagwerk 2inOne CP404", "J. Leiva New Zoco 2.0"] },
  { cluster: "cajones-flamencos", slug: "como-paco-de-lucia-llevo-el-cajon-al-flamenco", kw: "historia cajon flamenco paco de lucia rubem dantas", title: "Cómo Paco de Lucía y Rubem Dantas Llevaron el Cajón al Flamenco", rec: ["Schlagwerk La Perú CP4005"] },
  { cluster: "cajones-flamencos", slug: "como-tocar-rumba-flamenca-y-catalana-en-cajon", kw: "como tocar rumba flamenca en cajon", title: "Cómo Tocar Rumba Flamenca y Catalana en Cajón Paso a Paso", rec: ["J. Leiva New Zoco 2.0"] },
  { cluster: "cajones-flamencos", slug: "como-tocar-tangos-flamencos-en-cajon", kw: "como tocar tangos flamencos en cajon", title: "Cómo Tocar Tangos Flamencos en Cajón: Acentos y Cierres", rec: ["La Rosa Percussion Blackie"] },
  { cluster: "cajones-flamencos", slug: "como-tocar-bulerias-en-cajon-flamenco-12-tiempos", kw: "como tocar bulerias en cajon flamenco", title: "Cómo Tocar Bulerías en Cajón Flamenco: El Reloj de 12 Tiempos", rec: ["De Gregorio Chanela"] },
  { cluster: "cajones-flamencos", slug: "como-tocar-alegrias-y-solea-por-bulerias-cajon", kw: "como tocar alegrias en cajon flamenco", title: "Cómo Tocar Alegrías y Soleá por Bulerías en el Cajón", rec: ["La Rosa Percussion Blackie"] },
  { cluster: "cajones-flamencos", slug: "como-tocar-sevillanas-en-cajon-flamenco", kw: "como tocar sevillanas en cajon flamenco", title: "Cómo Tocar Sevillanas en Cajón Flamenco: Las 4 Coplas", rec: ["J. Leiva New Zoco 2.0"] },
  { cluster: "cajones-flamencos", slug: "como-tocar-tanguillos-cadiz-y-colombianas-cajon", kw: "como tocar tanguillos de cadiz en cajon", title: "Cómo Tocar Tanguillos de Cádiz y Colombianas en Cajón", rec: ["J. Leiva Medina"] },
  { cluster: "cajones-flamencos", slug: "como-tocar-fandangos-de-huelva-en-cajon", kw: "como tocar fandangos de huelva en cajon", title: "Cómo Tocar Fandangos de Huelva y Verdiales en Cajón", rec: ["La Rosa Basic"] },
  { cluster: "cajones-flamencos", slug: "como-tocar-seguiriyas-y-solea-en-cajon", kw: "como tocar seguiriyas y solea en cajon", title: "Cómo Tocar Seguiriyas y Soleá en el Cajón con Respeto al Cante", rec: ["Meinl Artisan Seguiriya AE-CAJ7"] },
  { cluster: "cajones-flamencos", slug: "llamada-cierre-y-remate-en-cajon-flamenco", kw: "llamadas cierres y remates cajon flamenco", title: "Qué Es una Llamada, Cierre y Remate en el Cajón Flamenco", rec: ["De Gregorio Bravo"] },
  { cluster: "cajones-flamencos", slug: "como-acompanar-guitarra-flamenca-y-palmas-cajon", kw: "acompanar guitarra flamenca con cajon", title: "Cómo Acompañar Guitarra Flamenca y Palmas sin Tapar al Cantaor", rec: ["La Rosa Blackie"] },
  { cluster: "cajones-flamencos", slug: "patrones-palmas-flamencas-aplicados-al-cajon", kw: "palmas flamencas sordas y claras en cajon", title: "Patrones de Palmas Flamencas Sordas y Claras en el Cajón", rec: ["J. Leiva New Zoco 2.0"] },
  { cluster: "cajones-flamencos", slug: "como-afinar-cajon-flamenco-llave-allen", kw: "como afinar un cajon flamenco", title: "Cómo Afinar un Cajón Flamenco de Cuerdas Paso a Paso", rec: ["J. Leiva New Zoco 2.0"] },
  { cluster: "cajones-flamencos", slug: "como-eliminar-zumbido-trasteo-cuerdas-cajon", kw: "como quitar zumbido cuerdas cajon flamenco", title: "Cómo Eliminar el Zumbido o Trasteo Excesivo de las Cuerdas", rec: ["De Gregorio Bravo"] },
  { cluster: "cajones-flamencos", slug: "como-cambiar-cuerda-rota-cajon-flamenco", kw: "como cambiar cuerda rota cajon flamenco", title: "Cómo Cambiar una Cuerda Rota Dentro de un Cajón Flamenco", rec: ["De Gregorio Chanela"] },
  { cluster: "cajones-flamencos", slug: "cuerdas-en-v-vs-bordonera-snare-cajon", kw: "cuerdas en v vs bordonera cajon diferencias", title: "Cuerdas en V vs Bordonera de Caja en el Cajón: Diferencias", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "cajones-flamencos", slug: "como-ajustar-tornillos-superiores-clap-corners-cajon", kw: "ajustar tornillos tapa cajon clap corners", title: "Cómo Ajustar los Tornillos Superiores (Clap Corners) sin Rajar", rec: ["Sela Varios"] },
  { cluster: "cajones-flamencos", slug: "compas-de-amalgama-flamenco-explicado-facil", kw: "compas de amalgama flamenco cajon", title: "Compás de Amalgama Flamenco (6/8 + 3/4) Explicado Fácil", rec: ["La Rosa Blackie"] },
  { cluster: "cajones-flamencos", slug: "como-acompanar-baile-flamenco-escobilla-desplante", kw: "como acompanar baile flamenco con cajon", title: "Cómo Acompañar Baile Flamenco: Escobilla, Subida y Desplante", rec: ["Meinl Artisan AE-CAJ7"] },

  // Cluster 2: cajones-peruanos-2en1 (20)
  { cluster: "cajones-peruanos-2en1", slug: "historia-cajon-afroperuano-patrimonio-cultural", kw: "historia del cajon peruano origen", title: "Historia del Cajón Afroperuano: Origen y Patrimonio Cultural", rec: ["Gon Bops Alex Acuña Peruvian"] },
  { cluster: "cajones-peruanos-2en1", slug: "como-tocar-el-cajon-desde-cero-primeros-30-dias", kw: "como tocar el cajon para principiantes desde cero", title: "Cómo Tocar el Cajón desde Cero: Plan de Primeros 30 Días", rec: ["Meinl MCAJ100BK-MA"] },
  { cluster: "cajones-peruanos-2en1", slug: "como-tocar-festejo-peruano-en-cajon", kw: "como tocar festejo peruano en cajon", title: "Cómo Tocar Festejo Peruano en Cajón: Patrón Base en 6/8", rec: ["Gon Bops Alex Acuña Peruvian"] },
  { cluster: "cajones-peruanos-2en1", slug: "como-tocar-lando-afroperuano-en-cajon", kw: "como tocar lando peruano en cajon", title: "Cómo Tocar Landó Afroperuano en Cajón: Cadencia y Síncopa", rec: ["Schlagwerk La Perú CP4005"] },
  { cluster: "cajones-peruanos-2en1", slug: "como-tocar-vals-criollo-peruano-en-cajon", kw: "como tocar vals criollo peruano en cajon", title: "Cómo Tocar Vals Criollo Peruano en Cajón (Compás 3/4)", rec: ["Gon Bops Alex Acuña Peruvian"] },
  { cluster: "cajones-peruanos-2en1", slug: "como-tocar-marinera-nortena-y-limena-en-cajon", kw: "como tocar marinera en cajon peruano", title: "Cómo Tocar Marinera Norteña y Limeña en el Cajón Peruano", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "cajones-peruanos-2en1", slug: "como-tocar-zamacueca-e-inga-en-cajon", kw: "como tocar zamacueca en cajon afroperuano", title: "Cómo Tocar Zamacueca e Ingá en el Cajón Afroperuano", rec: ["Gon Bops Alex Acuña Peruvian"] },
  { cluster: "cajones-peruanos-2en1", slug: "cajon-peruano-quijada-cajita-ensamble-criollo", kw: "instrumentos percusion afroperuana cajon quijada cajita", title: "Cajón, Quijada de Burro y Cajita: El Ensamble Afroperuano", rec: ["Schlagwerk La Perú CP4005"] },
  { cluster: "cajones-peruanos-2en1", slug: "postura-correcta-sentarse-en-cajon-sin-dolor-espalda", kw: "postura correcta para tocar el cajon", title: "Postura Correcta al Sentarse en el Cajón sin Dolor Lumbar", rec: ["LP Americana LP1433"] },
  { cluster: "cajones-peruanos-2en1", slug: "como-sacar-golpe-grave-limpio-en-cajon", kw: "como hacer el golpe grave en cajon", title: "Cómo Sacar un Golpe Grave Limpio y Redondo en el Cajón", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "cajones-peruanos-2en1", slug: "como-hacer-golpe-agudo-chasquido-slap-cajon", kw: "como hacer golpe agudo slap en cajon", title: "Cómo Ejecutar el Golpe Agudo o Chasquido (Slap) sin Fatiga", rec: ["Meinl Snarecraft SC100AB"] },
  { cluster: "cajones-peruanos-2en1", slug: "golpes-fantasma-ghost-notes-relleno-cajon", kw: "golpes fantasma ghost notes en cajon", title: "Golpes Fantasma (Ghost Notes): El Secreto del Groove en Cajón", rec: ["Sela CaSela Pro"] },
  { cluster: "cajones-peruanos-2en1", slug: "maderas-para-cajones-abedul-haya-cedro-mdf", kw: "mejores maderas para cajon flamenco y peruano", title: "Maderas para Cajones (Abedul, Haya, Cedro, MDF): Cómo Suenan", rec: ["Meinl Woodcraft WCAJ300NT"] },
  { cluster: "cajones-peruanos-2en1", slug: "partes-de-un-cajon-acustico-y-resonancia-helmholtz", kw: "partes de un cajon peruano y flamenco", title: "Partes de un Cajón Acústico y Física de su Boca Trasera", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "cajones-peruanos-2en1", slug: "grosor-de-tapa-cajon-2-5mm-3mm-3-5mm", kw: "grosor tapa armonica cajon diferencias", title: "Grosor de la Tapa del Cajón (2.5, 3 y 3.5 mm): Cuál Conviene", rec: ["De Gregorio Chanela"] },
  { cluster: "cajones-peruanos-2en1", slug: "medidas-estandar-cajon-adulto-y-nino", kw: "medidas estandar de un cajon peruano y flamenco", title: "Medidas Estándar de un Cajón según tu Estatura y Edad", rec: ["Schlagwerk 2inOne CP403"] },
  { cluster: "cajones-peruanos-2en1", slug: "tecnica-talon-tapa-cajon-pitch-bend", kw: "tecnica del talon en el cajon peruano", title: "Técnica del Talón sobre la Tapa del Cajón (Modulación de Tono)", rec: ["Gon Bops Alex Acuña Peruvian"] },
  { cluster: "cajones-peruanos-2en1", slug: "conviene-inclinar-cajon-hacia-atras-al-tocar", kw: "es malo inclinar el cajon al tocar", title: "¿Conviene Inclinar el Cajón Hacia Atrás al Tocar? Riesgos", rec: ["LP Americana LP1433"] },
  { cluster: "cajones-peruanos-2en1", slug: "cajon-cubano-de-rumba-vs-cajon-peruano", kw: "cajon cubano de rumba vs cajon peruano", title: "Cajón Cubano de Rumba vs Cajón Peruano: Diferencias Reales", rec: ["Schlagwerk La Perú CP4005"] },
  { cluster: "cajones-peruanos-2en1", slug: "percusionistas-historicos-cajon-peruano-flamenco", kw: "mejores cajoneros historia peru y espana", title: "Maestros Históricos del Cajón en Perú y España que Debes Oír", rec: ["Gon Bops Alex Acuña Peruvian"] },

  // Cluster 3: cajones-electroacusticos-viaje (18)
  { cluster: "cajones-electroacusticos-viaje", slug: "cajon-acustico-vs-electroacustico-vs-hibrido", kw: "cajon acustico vs electroacustico diferencias", title: "Cajón Acústico vs Electroacústico vs Híbrido: Cuál Elegir", rec: ["Roland EC-10 El Cajón", "Meinl Pickup Woodcraft PWC100B"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-construir-cajon-peruano-flamenco-planos-medidas", kw: "como hacer un cajon flamenco casero planos medidas", title: "Cómo Construir un Cajón Casero: Planos, Medidas y Maderas", rec: ["Meinl MYO-CAJ Kit"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-instalar-bordonera-dentro-cajon-peruano", kw: "como poner bordonera a un cajon peruano", title: "Cómo Instalar una Bordonera Dentro de un Cajón Peruano", rec: ["Sela Quick Assembly Kit SE 001"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-convertir-cajon-acustico-en-electroacustico", kw: "como electrificar un cajon acustico con pastilla", title: "Cómo Convertir un Cajón Acústico en Electroacústico Paso a Paso", rec: ["Meinl PA-CAJ"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "barniz-o-aceite-para-kit-diy-cajon", kw: "que barniz usar para un cajon de madera diy", title: "Qué Barniz o Aceite Usar al Montar un Kit DIY de Cajón", rec: ["Meinl MYO-CAJ Kit"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "por-que-agujero-cajon-va-detras-o-delante", kw: "por que el agujero del cajon esta atras o adelante", title: "Por Qué la Boca del Cajón Va Detrás (y Cuándo Va Delante)", rec: ["Meinl Jumbo Bass SUBCAJ5WN"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-tocar-pop-rock-y-funk-4-4-en-cajon", kw: "ritmos pop rock y funk en cajon 4 4", title: "Cómo Tocar Pop, Rock Acústico y Funk en 4/4 con el Cajón", rec: ["Meinl Snarecraft SC100AB"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-tocar-musica-worship-alabanza-en-cajon", kw: "como tocar cajon en iglesia alabanza worship", title: "Cómo Tocar Cajón en Alabanza / Worship Acústico en Iglesia", rec: ["Meinl Pickup Woodcraft PWC100B"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-tocar-chacarera-y-zamba-en-cajon", kw: "como tocar chacarera argentina en cajon", title: "Cómo Tocar Chacarera y Zamba Argentina en el Cajón", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-tocar-cueca-chilena-y-cumbia-en-cajon", kw: "como tocar cumbia y cueca en cajon", title: "Cómo Tocar Cumbia Acústica y Cueca Chilena en Cajón", rec: ["Meinl Compact Jam JC50LNT"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-tocar-bossa-nova-y-bolero-en-cajon", kw: "como tocar bossa nova y bolero en cajon", title: "Cómo Tocar Bossa Nova y Bolero Latino en el Cajón", rec: ["Meinl Slap-Top TOPCAJ1MB"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-tocar-reggae-y-blues-shuffle-en-cajon", kw: "como tocar reggae y shuffle blues en cajon", title: "Cómo Tocar Reggae, Ska Acústico y Blues Shuffle en Cajón", rec: ["Meinl Snarecraft SC100AB"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "llevar-cajon-en-avion-o-tren-normativa-medidas", kw: "como llevar un cajon en avion equipaje", title: "¿Se Puede Llevar un Cajón en Avión o Tren? Medidas y Trucos", rec: ["J. Leiva Easy Cajon"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "cuantos-decibelios-produce-cajon-practicar-piso", kw: "practicar cajon en apartamento sin molestar vecinos", title: "Cuántos Decibelios Hace un Cajón y Cómo Practicar en un Piso", rec: ["Meinl Travel TCAJ1BK"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-usar-modulo-hibrido-capas-electronicas-cajon", kw: "capas electronicas en cajon roland ec-10m", title: "Cómo Superponer Capas Electrónicas (808, Pandereta) en tu Cajón", rec: ["Roland EC-10M"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "canciones-faciles-con-cajon-para-principiantes", kw: "canciones faciles para tocar con cajon", title: "25 Canciones Fáciles con Cajón para Practicar tus Primeros Ritmos", rec: ["Meinl MCAJ100BK-MA"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-leer-tablatura-notacion-basica-cajon", kw: "como leer tablatura de cajon flamenco", title: "Cómo Leer Tablatura y Partituras de Cajón sin Saber Solfeo", rec: ["Sela Varios"] },
  { cluster: "cajones-electroacusticos-viaje", slug: "como-ensenar-cajon-y-percusion-a-ninos", kw: "ensenar a tocar cajon a ninos juegos ritmicos", title: "Cómo Enseñar Cajón y Percusión a Niños: Edades y Juegos", rec: ["Schlagwerk 2inOne CP403"] },

  // Cluster 4: bongos-percusion-latina (16)
  { cluster: "bongos-percusion-latina", slug: "como-tocar-bongos-desde-cero-macho-hembra", kw: "como tocar los bongos para principiantes", title: "Cómo Tocar los Bongós desde Cero: Macho, Hembra y Postura", rec: ["LP Aspire LPA601"] },
  { cluster: "bongos-percusion-latina", slug: "como-hacer-patron-martillo-en-bongos", kw: "patron martillo en bongos salsa bachata", title: "Cómo Hacer el Patrón de Martillo en Bongós (Salsa y Bachata)", rec: ["LP Aspire LPA601"] },
  { cluster: "bongos-percusion-latina", slug: "como-afinar-bongos-correctamente-sin-romper-parche", kw: "como afinar unos bongos correctamente", title: "Cómo Afinar los Bongós Correctamente sin Deformar el Aro", rec: ["Meinl Headliner HB100NT"] },
  { cluster: "bongos-percusion-latina", slug: "por-que-destensar-parches-cuero-bongos-congas", kw: "hay que destensar los bongos y congas despues de tocar", title: "Por Qué Debes Destensar los Parches de Cuero de Bongós y Congas", rec: ["LP Generation II LP201AX-2"] },
  { cluster: "bongos-percusion-latina", slug: "parches-cuero-natural-vs-sinteticos-remo-bongos", kw: "parches cuero natural vs sinteticos remo bongos", title: "Parches de Cuero Natural vs Sintéticos Remo en Bongós y Congas", rec: ["Parches Remo Tucked Fiberskyn"] },
  { cluster: "bongos-percusion-latina", slug: "como-cambiar-parche-de-bongo-paso-a-paso", kw: "como cambiar el parche de unos bongos", title: "Cómo Cambiar e Instalar un Parche Nuevo en tus Bongós", rec: ["Parches Remo Tucked Fiberskyn"] },
  { cluster: "bongos-percusion-latina", slug: "como-tocar-bachata-y-bolero-en-bongos", kw: "como tocar bachata en bongos ritmo", title: "Cómo Tocar Bachata, Bolero y Son Cubano en los Bongós", rec: ["LP Matador M201"] },
  { cluster: "bongos-percusion-latina", slug: "repiques-y-floreos-basicos-en-bongos", kw: "repiques basicos de bongo salsa", title: "Repiques, Floreos y Cierres Básicos en Bongós para Salsa", rec: ["LP Generation II LP201AX-2"] },
  { cluster: "bongos-percusion-latina", slug: "como-combinar-cajon-y-bongos-en-duo-acustico", kw: "combinar cajon y bongos percusion acustica", title: "Cómo Combinar Cajón y Bongós en un Dúo Acústico sin Chocar", rec: ["LP Aspire LPA601"] },
  { cluster: "bongos-percusion-latina", slug: "como-hidratar-parches-cuero-natural-sin-danarlos", kw: "como cuidar e hidratar parches cuero bongos congas", title: "Cómo Hidratar Parches de Cuero Natural (y Qué Aceites Evitar)", rec: ["LP Matador M201"] },
  { cluster: "bongos-percusion-latina", slug: "calentamiento-manos-munecas-antes-de-tocar-percusion", kw: "ejercicios calentamiento manos percusion cajon bongos", title: "Cómo Calentar Manos y Muñecas Antes de Tocar Cajón o Bongós", rec: ["Meinl Journey HB50BK"] },
  { cluster: "bongos-percusion-latina", slug: "por-que-duelen-dedos-ampollas-percusion-mano", kw: "por que duelen los dedos al tocar cajon o bongos", title: "Por Qué Duelen los Dedos o Salen Ampollas al Tocar Percusión", rec: ["LP Aspire LPA601"] },
  { cluster: "bongos-percusion-latina", slug: "aros-tradicionales-vs-aros-ergonomicos-comfort-curve", kw: "aros tradicionales vs comfort curve bongos congas", title: "Aros Tradicionales vs Aros Comfort Curve en Bongós y Congas", rec: ["LP Generation II LP201AX-2"] },
  { cluster: "bongos-percusion-latina", slug: "como-lubricar-tensores-lugs-herrajes-percusion", kw: "lubricar tensores lugs bongos y congas", title: "Cómo Lubricar los Tensores (Lugs) y Evitar Óxido en Herrajes", rec: ["Meinl Marathon Free Ride FWB190"] },
  { cluster: "bongos-percusion-latina", slug: "como-tocar-son-cubano-y-guaguanco-adaptado-cajon", kw: "como tocar son cubano en cajon y bongos", title: "Cómo Tocar Son Cubano y Clave 2-3 / 3-2 en Cajón y Bongós", rec: ["Gon Bops Fiesta Bongos"] },
  { cluster: "bongos-percusion-latina", slug: "errores-frecuentes-principiantes-bongos-afinacion", kw: "errores comunes aprender bongos principiantes", title: "7 Errores de Postura y Afinación que Frenan al Tocar Bongós", rec: ["LP City LP601NY"] },

  // Cluster 5: congas-tumbadoras (16)
  { cluster: "congas-tumbadoras", slug: "como-tocar-congas-desde-cero-5-golpes-basicos", kw: "como tocar congas desde cero golpes basicos", title: "Cómo Tocar Congas desde Cero: Los 5 Golpes Fundamentales", rec: ["LP Aspire LPA646"] },
  { cluster: "congas-tumbadoras", slug: "como-hacer-patron-tumbao-marcha-en-congas", kw: "como hacer tumbao marcha en congas", title: "Cómo Hacer el Patrón de Tumbao (Marcha) en 1 y 2 Congas", rec: ["LP Aspire LPA646"] },
  { cluster: "congas-tumbadoras", slug: "diferencias-quinto-conga-tumba-afinacion", kw: "diferencias entre quinto conga y tumba", title: "Quinto (11\"), Conga (11.75\") y Tumba (12.5\"): Diferencias y Notas", rec: ["LP Matador M752S"] },
  { cluster: "congas-tumbadoras", slug: "como-sacar-slap-galleta-limpio-en-congas", kw: "como hacer golpe slap galleta en congas", title: "Cómo Sacar un Slap (Galleta) Limpio en las Congas sin Fuerza Bruta", rec: ["Meinl Headliner HC512"] },
  { cluster: "congas-tumbadoras", slug: "como-tocar-guaguanco-cha-cha-cha-merengue-congas", kw: "como tocar guaguanco y merengue en congas", title: "Cómo Tocar Guaguancó, Cha-Cha-Chá y Merengue en Congas", rec: ["LP Matador M752S"] },
  { cluster: "congas-tumbadoras", slug: "tocar-congas-sentado-vs-de-pie-con-soporte", kw: "tocar congas sentado o de pie altura", title: "¿Tocar Congas Sentado o de Pie? Altura e Inclinación Ideales", rec: ["LP Aspire LPA646"] },
  { cluster: "congas-tumbadoras", slug: "congas-de-madera-vs-fibra-de-vidrio-timbre", kw: "congas de madera vs fibra de vidrio diferencias", title: "Congas de Madera vs Fibra de Vidrio: Timbre y Proyección", rec: ["Meinl Headliner HC512"] },
  { cluster: "congas-tumbadoras", slug: "como-afinar-dos-y-tres-congas-por-intervalos", kw: "como afinar congas notas musicales", title: "Cómo Afinar 2 o 3 Congas por Intervalos (Cuartas y Quintas)", rec: ["LP Matador M752S"] },
  { cluster: "congas-tumbadoras", slug: "como-practicar-congas-en-casa-con-sordina", kw: "como practicar congas en casa sin ruido", title: "Cómo Practicar Congas en Casa a Bajo Volumen sin Perder Técnica", rec: ["LP Giovanni Compact Conga LP825"] },
  { cluster: "congas-tumbadoras", slug: "como-montar-set-hibrido-con-conga-compacta", kw: "set hibrido cajon y conga compacta", title: "Cómo Montar un Set Compacto con Cajón y Conga de Viaje", rec: ["Pearl Travel Conga PTC-1175"] },
  { cluster: "congas-tumbadoras", slug: "tecnica-palma-dedos-manoteo-en-congas", kw: "tecnica manoteo palma dedos congas", title: "Técnica de Manoteo (Palma-Dedos) para Fluidez en las Congas", rec: ["LP City LP646NY"] },
  { cluster: "congas-tumbadoras", slug: "como-cambiar-parche-de-conga-sin-arrugas", kw: "como cambiar parche de una conga", title: "Cómo Cambiar y Centrar un Parche de Conga Paso a Paso", rec: ["Parches Remo Tucked Fiberskyn"] },
  { cluster: "congas-tumbadoras", slug: "combinar-cajon-peruano-y-congas-en-festejo", kw: "cajon y congas en musica afroperuana festejo", title: "Cómo Dialogan el Cajón y las Congas en el Festejo y Landó", rec: ["LP Aspire LPA646"] },
  { cluster: "congas-tumbadoras", slug: "cuidado-humedad-cascos-duelas-madera-congas", kw: "como evitar grietas en congas de madera", title: "Cómo Cuidar las Duelas de Madera de tus Congas Frente a Humedad", rec: ["Meinl Headliner HC555"] },
  { cluster: "congas-tumbadoras", slug: "ejercicios-independencia-manos-congas-metronomo", kw: "ejercicios velocidad independencia congas", title: "Rutina de Independencia y Velocidad en Congas con Metrónomo", rec: ["LP Giovanni Compact Conga LP825"] },
  { cluster: "congas-tumbadoras", slug: "guia-tamanos-congas-10-11-11-75-12-5-pulgadas", kw: "tamanos medidas congas cual comprar", title: "Guía de Tamaños de Congas (10\", 11\", 11.75\" y 12.5\"): Cuál Elegir", rec: ["LP Aspire LPA646"] },

  // Cluster 6: pedales-percusion-pie (16)
  { cluster: "pedales-percusion-pie", slug: "como-configurar-pedal-cajon-sin-latencia", kw: "como ajustar pedal de cajon sin latencia", title: "Cómo Configurar un Pedal de Cajón sin Latencia ni Dañar la Tapa", rec: ["Schlagwerk CAP100"] },
  { cluster: "pedales-percusion-pie", slug: "como-armar-cajon-drum-set-sustituir-bateria", kw: "cajon como sustituto de bateria acustica", title: "Cómo Armar un Cajon Drum Set para Sustituir una Batería Acústica", rec: ["Schlagwerk CAP100", "Meinl SB305"] },
  { cluster: "pedales-percusion-pie", slug: "como-pasar-de-bateria-acustica-a-tocar-cajon", kw: "consejos bateristas que empiezan a tocar cajon", title: "Cómo Pasar de Batería Acústica a Cajón: Equivalencias Reales", rec: ["LP LP1500 Cajon Pedal"] },
  { cluster: "pedales-percusion-pie", slug: "como-tocar-cajon-con-pandereta-de-pie-independencia", kw: "tocar cajon y pandereta de pie independencia", title: "Cómo Tocar Cajón con Pandereta o Cabasa de Pie sin Perder Pulso", rec: ["Meinl Foot Tambourine FJS2S-BK"] },
  { cluster: "pedales-percusion-pie", slug: "como-tocar-guitarra-y-stompbox-o-pedal-al-tiempo", kw: "como tocar guitarra y stompbox percusion pie", title: "Cómo Tocar Guitarra o Cantar con Stompbox y Pedal de Percusión", rec: ["Ortega Horse Kick Pro"] },
  { cluster: "pedales-percusion-pie", slug: "controlar-rebote-maza-pedal-cajon-sin-ahogar-grave", kw: "controlar rebote maza pedal cajon", title: "Cómo Controlar el Rebote de la Maza en el Pedal sin Ahogar el Grave", rec: ["LP LP1500 Cajon Pedal"] },
  { cluster: "pedales-percusion-pie", slug: "ejercicios-independencia-manos-y-pies-en-cajon", kw: "ejercicios independencia manos pies cajon", title: "Ejercicios de Independencia de Manos y Pies para Cajoneros", rec: ["Meinl Direct Drive TMCP"] },
  { cluster: "pedales-percusion-pie", slug: "tecnica-redobles-y-tresillos-con-dedos-cajon", kw: "como hacer redobles y tresillos en cajon", title: "Técnica de Redobles, Paradiddles y Tresillos con Dedos en Cajón", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "pedales-percusion-pie", slug: "como-ganar-velocidad-resistencia-cajon-metronomo", kw: "ganar velocidad y precision en cajon metronomo", title: "Cómo Ganar Velocidad y Resistencia en Cajón con Metrónomo", rec: ["Meinl Snarecraft SC100AB"] },
  { cluster: "pedales-percusion-pie", slug: "rutina-diaria-20-minutos-mejorar-cajon", kw: "rutina practica diaria cajon 20 minutos", title: "Rutina Diaria de 20 Minutos para Mejorar Limpieza y Dinámica", rec: ["J. Leiva New Zoco 2.0"] },
  { cluster: "pedales-percusion-pie", slug: "como-mantener-tempo-interno-sin-acelerarse", kw: "como no acelerarse al tocar cajon tempo", title: "Cómo Mantener un Tempo Sólido y Dejar de Acelerarte en Redobles", rec: ["Meinl Foot Tambourine FJS2S-BK"] },
  { cluster: "pedales-percusion-pie", slug: "ejercicios-polirritmia-3-contra-2-cajon", kw: "polirritmia 3 contra 2 en cajon percusion", title: "Polirritmia 3 contra 2 Aplicada al Cajón Flamenco y Afroperuano", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "pedales-percusion-pie", slug: "como-improvisar-solo-de-cajon-con-estructura", kw: "como improvisar un solo de cajon", title: "Cómo Improvisar un Solo de Cajón con Dinámica y Sentido Musical", rec: ["De Gregorio Chanela"] },
  { cluster: "pedales-percusion-pie", slug: "errores-mas-comunes-aprender-cajon-autodidacta", kw: "errores principiantes tocar cajon flamenco", title: "10 Errores que Frena tu Progreso al Aprender Cajón por tu Cuenta", rec: ["Meinl MCAJ100BK-MA"] },
  { cluster: "pedales-percusion-pie", slug: "mantenimiento-cable-resorte-pedal-cajon", kw: "mantenimiento lubricacion pedal de cajon", title: "Mantenimiento y Ajuste de Cable y Resorte en Pedales de Cajón", rec: ["Schlagwerk CAP100"] },
  { cluster: "pedales-percusion-pie", slug: "donde-colocar-hihat-y-platos-splash-junto-cajon", kw: "configuracion hi hat y splash con cajon", title: "Cómo Colocar Hi-Hat y Platos Splash Junto a tu Cajón Acústico", rec: ["DW 5000 Cajon Pedal"] },

  // Cluster 7: microfonos-sonorizacion (17)
  { cluster: "microfonos-sonorizacion", slug: "como-microfonear-cajon-1-vs-2-microfonos", kw: "como microfonear un cajon en directo y estudio", title: "Cómo Microfonear un Cajón: Técnica de 1 vs 2 Micrófonos", rec: ["Shure Beta 91A", "Shure SM57"] },
  { cluster: "microfonos-sonorizacion", slug: "donde-colocar-microfono-boca-trasera-cajon", kw: "donde colocar microfono en un cajon", title: "Dónde Colocar el Micrófono en la Boca del Cajón sin Bola de Graves", rec: ["Behringer BA 19A"] },
  { cluster: "microfonos-sonorizacion", slug: "como-ecualizar-y-comprimir-cajon-en-vivo-daw", kw: "como ecualizar y comprimir un cajon", title: "Cómo Ecualizar (EQ) y Comprimir un Cajón en Vivo y en DAW", rec: ["Shure Beta 91A"] },
  { cluster: "microfonos-sonorizacion", slug: "como-evitar-acoples-feedback-amplificar-cajon", kw: "como evitar acoples feedback cajon directo", title: "Cómo Evitar Acoples (Feedback) al Amplificar un Cajón en Bares", rec: ["Sennheiser e 901"] },
  { cluster: "microfonos-sonorizacion", slug: "como-grabar-cajon-en-casa-home-studio", kw: "como grabar cajon en casa home studio", title: "Cómo Grabar un Cajón en Casa (Home Studio) con Sonido Limpio", rec: ["Shure SM57", "Behringer BA 19A"] },
  { cluster: "microfonos-sonorizacion", slug: "fase-acustica-dos-microfonos-cajon-polaridad", kw: "invertir fase dos microfonos cajon cancelacion", title: "Fase Acústica con 2 Micrófonos en Cajón: Cuándo Invertir Polaridad", rec: ["Shure Beta 91A", "Shure SM57"] },
  { cluster: "microfonos-sonorizacion", slug: "como-microfonear-congas-y-bongos-vivo-estudio", kw: "como microfonear congas y bongos correctamente", title: "Cómo Microfonear Congas y Bongós en Vivo sin Golpear la Cápsula", rec: ["Sennheiser e 604"] },
  { cluster: "microfonos-sonorizacion", slug: "microfono-boundary-vs-dinamico-bombo-cajon", kw: "microfono boundary vs dinamico para cajon", title: "Micrófono Boundary vs Dinámico de Bombo en Cajón: Diferencias", rec: ["Shure Beta 91A", "Audix D6"] },
  { cluster: "microfonos-sonorizacion", slug: "pastilla-piezoelectrica-vs-microfono-interno-cajon", kw: "pastilla piezo vs microfono interno cajon", title: "Pastilla Piezoeléctrica vs Micrófono Interno en Cajón: Pros", rec: ["Meinl PA-CAJ", "AKG C411 PP"] },
  { cluster: "microfonos-sonorizacion", slug: "como-conectar-cajon-electroacustico-di-box-pa", kw: "conectar cajon electroacustico mesa pa caja directa", title: "Cómo Conectar un Cajón Electroacústico a DI Box, Mesa PA o Amp", rec: ["Meinl PA-CAJ"] },
  { cluster: "microfonos-sonorizacion", slug: "como-preparar-prueba-sonido-soundcheck-cajonero", kw: "prueba de sonido soundcheck cajon consejos", title: "Cómo Hacer tu Prueba de Sonido (Soundcheck) como Cajonero", rec: ["Shure Beta 91A"] },
  { cluster: "microfonos-sonorizacion", slug: "como-sonorizar-cajon-tocar-en-la-calle-busking", kw: "amplificar cajon para tocar en la calle", title: "Cómo Sonorizar un Cajón para Tocar en la Calle con Batería", rec: ["Roland EC-10 El Cajón"] },
  { cluster: "microfonos-sonorizacion", slug: "como-grabar-videos-cajon-movil-redes-buen-grave", kw: "como grabar cajon con celular buen sonido", title: "Cómo Grabar Vídeos Tocando Cajón con Buen Grave en el Móvil", rec: ["Behringer BA 19A"] },
  { cluster: "microfonos-sonorizacion", slug: "equilibrar-volumen-cajon-guitarra-espanola-voz", kw: "equilibrar volumen cajon guitarra acustica", title: "Cómo Equilibrar el Volumen entre Cajón, Guitarra Española y Voz", rec: ["Meinl SB305"] },
  { cluster: "microfonos-sonorizacion", slug: "alimentacion-phantom-48v-microfonos-cajon", kw: "phantom power 48v shure beta 91a cajon", title: "Alimentación Phantom 48V en Micrófonos de Cajón: Guía Práctica", rec: ["Shure Beta 91A", "Behringer BA 19A"] },
  { cluster: "microfonos-sonorizacion", slug: "frecuencias-eq-cajon-graves-medios-chasquido", kw: "tabla frecuencias ecualizacion cajon flamenco", title: "Mapa de Frecuencias del Cajón: Dónde Están el Grave y el Chasquido", rec: ["Audix D6"] },
  { cluster: "microfonos-sonorizacion", slug: "reverb-y-puerta-ruido-gate-en-mezcla-cajon", kw: "usar compresor reverb gate en cajon", title: "Cómo Usar Reverb Corta y Noise Gate al Mezclar un Cajón", rec: ["Sennheiser e 901"] },

  // Cluster 8: fundas-escobillas-accesorios (17)
  { cluster: "fundas-escobillas-accesorios", slug: "como-limpiar-hidratar-proteger-madera-cajon", kw: "como limpiar y cuidar un cajon de madera", title: "Cómo Limpiar, Hidratar y Proteger la Madera de tu Cajón", rec: ["Meinl Deluxe MDLXCJB"] },
  { cluster: "fundas-escobillas-accesorios", slug: "trucos-apagado-damping-cuerdas-internas-cajon", kw: "como apagar armonicos cuerdas cajon velcro espuma", title: "Trucos de Apagado (Damping) con Cinta o Velcro en tu Cajón", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "fundas-escobillas-accesorios", slug: "como-reparar-grieta-o-cambiar-tapa-cajon", kw: "como reparar grieta o cambiar tapa cajon", title: "Cómo Reparar una Grieta o Sustituir la Tapa Frontal del Cajón", rec: ["Sela CaSela Pro"] },
  { cluster: "fundas-escobillas-accesorios", slug: "por-que-mi-cajon-suena-hueco-o-sin-graves", kw: "por que mi cajon suena hueco sin graves", title: "Por Qué mi Cajón Suena Hueco o sin Graves (y Cómo Mejorarlo)", rec: ["Meinl Jumbo Bass SUBCAJ5WN"] },
  { cluster: "fundas-escobillas-accesorios", slug: "como-tocar-cajon-con-escobillas-nylon-y-rods", kw: "como tocar cajon con escobillas y rods", title: "Cómo Tocar el Cajón con Escobillas de Nylon y Rods de Madera", rec: ["Meinl Cajon Brushes SB305"] },
  { cluster: "fundas-escobillas-accesorios", slug: "escobillas-metalicas-vs-nylon-peligro-tapa-cajon", kw: "se pueden usar escobillas metalicas en cajon", title: "Por Qué Nunca Usar Escobillas Metálicas de Batería en un Cajón", rec: ["Meinl Cajon Brushes SB305", "Vic Firth VKB4"] },
  { cluster: "fundas-escobillas-accesorios", slug: "donde-pegar-addons-velcro-heck-stick-cajon", kw: "como colocar heck stick side kick castanuelas cajon", title: "Dónde Pegar Add-ons de Velcro (Heck Stick, Castañuelas) en Cajón", rec: ["Schlagwerk Heck75", "Schlagwerk Side75"] },
  { cluster: "fundas-escobillas-accesorios", slug: "como-usar-shakers-de-dedo-mientras-tocas-cajon", kw: "como tocar cajon con shaker de dedo", title: "Cómo Integrar Shakers de Dedo al Tocar Cajón sin Ensuciar el Slap", rec: ["Meinl Motion Shaker"] },
  { cluster: "fundas-escobillas-accesorios", slug: "grosor-cojin-pad-antideslizante-cajon", kw: "sirve el pad asiento antideslizante cajon", title: "Qué Grosor de Pad Antideslizante Usar sin Apagar la Resonancia", rec: ["Schlagwerk SP20 Cajon Pad"] },
  { cluster: "fundas-escobillas-accesorios", slug: "como-proteger-cajon-calor-coche-y-humedad", kw: "como proteger cajon de la humedad y calor", title: "Cómo Proteger tu Cajón del Sol, el Maletero y la Humedad Costera", rec: ["Schlagwerk TA12 Backpack"] },
  { cluster: "fundas-escobillas-accesorios", slug: "como-cambiar-patas-goma-antideslizantes-cajon", kw: "cambiar patas goma antideslizantes cajon", title: "Cómo Revisar y Cambiar las Patas de Goma del Cajón para Estabilidad", rec: ["Schlagwerk SP20"] },
  { cluster: "fundas-escobillas-accesorios", slug: "kit-emergencia-mochila-percusionista-conciertos", kw: "que llevar en mochila percusionista cajon concierto", title: "Qué Llevar en tu Mochila de Cajonero: Kit de Emergencia en Vivo", rec: ["Meinl Deluxe MDLXCJB"] },
  { cluster: "fundas-escobillas-accesorios", slug: "como-regular-bordonera-extraible-modo-peruano", kw: "ajustar bordonera extraible 2inone sin vibracion", title: "Cómo Regular una Bordonera Extraíble para Cero Vibración Residual", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "fundas-escobillas-accesorios", slug: "como-almacenar-cajones-bongos-congas-casa", kw: "como guardar cajon bongos congas estudio pequeno", title: "Cómo Almacenar Cajones, Bongós y Congas en un Espacio Pequeño", rec: ["Schlagwerk TA12 Backpack"] },
  { cluster: "fundas-escobillas-accesorios", slug: "checklist-revisar-cajon-nuevo-o-segunda-mano", kw: "que revisar al comprar cajon nuevo o usado", title: "Checklist de 10 Puntos para Revisar un Cajón Nuevo o Usado", rec: ["J. Leiva New Zoco 2.0"] },
  { cluster: "fundas-escobillas-accesorios", slug: "glosario-cajonero-espana-latinoamerica", kw: "glosario terminos cajon flamenco peruano percusion", title: "Glosario Completo del Cajonero en España y Latinoamérica", rec: ["Schlagwerk 2inOne CP404"] },
  { cluster: "fundas-escobillas-accesorios", slug: "como-elegir-primer-equipo-completo-percusion", kw: "como elegir tu primer cajon y accesorios", title: "Cómo Elegir tu Primer Equipo Completo de Cajón según tu Género", rec: ["Meinl MCAJ100BK-MA", "Meinl Deluxe MDLXCJB"] },
];

// ============================================================================
// ASSEMBLE ALL 300 ITEMS
// ============================================================================
function buildMetaDesc(base) {
  let s = base.replace(/\s+/g, " ").trim();
  if (s.length > 155) s = s.slice(0, 152).replace(/\s+\S*$/, "") + ".";
  return s;
}

const allTx = [];

for (const r of TOP_RANKINGS) {
  allTx.push({
    type: "transactional",
    transactionalSubtype: "top-ranking",
    cluster: r.cluster,
    slug: r.slug,
    primaryKeyword: r.primaryKeyword,
    secondaryKeywords: [r.amazonBrandsModels[0].toLowerCase(), r.amazonBrandsModels[1].toLowerCase(), "comparativa amazon", "cajon percusion"],
    searchIntentSummary: `Ranking pilar de ${r.primaryKeyword} con modelos reales en Amazon`,
    title: r.title,
    metaDescription: buildMetaDesc(`Ranking actualizado de ${r.primaryKeyword}: comparamos ${r.amazonBrandsModels[0]}, ${r.amazonBrandsModels[1]} y rivales en Amazon España y USA/Latam.`),
    amazonBrandsModels: r.amazonBrandsModels,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: true,
    uniqueVisualBrief: r.uniqueVisualBrief,
    isDay1Priority: true,
  });
}

for (const p of SINGLE_PRODUCTS) {
  allTx.push({
    type: "transactional",
    transactionalSubtype: "single-product",
    cluster: p.cluster,
    slug: p.slug,
    primaryKeyword: `${p.model.toLowerCase()} opiniones analisis`,
    secondaryKeywords: [p.model.toLowerCase(), `${p.model.toLowerCase()} precio amazon`, p.rivals[0].toLowerCase(), "especificaciones tecnicas"],
    searchIntentSummary: `Análisis profundo de producto individual en Amazon: ${p.model}`,
    title: p.title,
    metaDescription: buildMetaDesc(`Análisis técnico real de ${p.model}: maderas, sonido en graves y agudos, pros, contras y comparativa frente a ${p.rivals[0]} en Amazon.`),
    amazonBrandsModels: [p.model, ...p.rivals],
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: Boolean(p.requiresImage),
    uniqueVisualBrief: p.requiresImage ? p.uniqueVisualBrief : null,
    isDay1Priority: Boolean(p.requiresImage),
  });
}

for (const pt of PRODUCT_TYPES) {
  allTx.push({
    type: "transactional",
    transactionalSubtype: "product-type",
    cluster: pt.cluster,
    slug: pt.slug,
    primaryKeyword: pt.kw,
    secondaryKeywords: [pt.models[0].toLowerCase(), pt.models[1].toLowerCase(), "guia de compra amazon", "percusion"],
    searchIntentSummary: `Selección comercial de subcategoría específica: ${pt.kw}`,
    title: pt.title,
    metaDescription: buildMetaDesc(`Comparamos los mejores ${pt.kw} disponibles en Amazon: ${pt.models[0]}, ${pt.models[1]} y criterios técnicos para elegir sin fallar.`),
    amazonBrandsModels: pt.models,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: false,
    uniqueVisualBrief: null,
    isDay1Priority: false,
  });
}

for (const b of BRANDS) {
  allTx.push({
    type: "transactional",
    transactionalSubtype: "brand",
    cluster: b.cluster,
    slug: b.slug,
    primaryKeyword: `mejores modelos ${b.brand.toLowerCase()} amazon`,
    secondaryKeywords: [b.brand.toLowerCase(), b.models[0].toLowerCase(), b.models[1].toLowerCase(), "comparativa gamas"],
    searchIntentSummary: `Guía comercial de catálogo completo de la marca ${b.brand} en Amazon`,
    title: b.title,
    metaDescription: buildMetaDesc(`Guía completa de la marca ${b.brand} en Amazon: analizamos ${b.models[0]}, ${b.models[1]} y diferencias entre sus gamas para acertar.`),
    amazonBrandsModels: b.models,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: false,
    uniqueVisualBrief: null,
    isDay1Priority: false,
  });
}

for (const vs of VS_COMPARISONS) {
  allTx.push({
    type: "transactional",
    transactionalSubtype: "vs-comparison",
    cluster: vs.cluster,
    slug: vs.slug,
    primaryKeyword: vs.kw,
    secondaryKeywords: [vs.models[0].toLowerCase(), vs.models[1].toLowerCase(), "comparativa cara a cara", "cual comprar"],
    searchIntentSummary: `Duelo directo cara a cara entre ${vs.models[0]} y ${vs.models[1]}`,
    title: vs.title,
    metaDescription: buildMetaDesc(`Comparativa directa ${vs.models[0]} vs ${vs.models[1]}: diferencias de madera, respuesta acústica, precio y cuál conviene según tu estilo.`),
    amazonBrandsModels: vs.models,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: false,
    uniqueVisualBrief: null,
    isDay1Priority: false,
  });
}

const allInfo = INFORMATIONALS.map((inf) => ({
  type: "informational",
  transactionalSubtype: null,
  cluster: inf.cluster,
  slug: inf.slug,
  primaryKeyword: inf.kw,
  secondaryKeywords: [inf.kw.split(" ").slice(0, 3).join(" "), "guia cajon", "tecnica percusion", "aprender ritmos"],
  searchIntentSummary: `Guía educativa y técnica sobre ${inf.kw}`,
  title: inf.title,
  metaDescription: buildMetaDesc(`Guía práctica sobre ${inf.kw}: técnica explicada paso a paso, errores habituales, tabla de referencia y recomendaciones de equipo.`),
  amazonBrandsModels: inf.rec,
  minWords: 850,
  targetWords: "900-1300",
  requiresImage: false,
  uniqueVisualBrief: null,
  isDay1Priority: false,
}));

if (allTx.length !== 160) {
  throw new Error(`Expected 160 transactional items, got ${allTx.length}`);
}
if (allInfo.length !== 140) {
  throw new Error(`Expected 140 informational items, got ${allInfo.length}`);
}

// ============================================================================
// DAY-1 SELECTION (EXACTLY 60 = 20%: 20 visual TX + 16 extra TX + 24 INFO)
// ============================================================================
const CLUSTERS = [
  "cajones-flamencos",
  "cajones-peruanos-2en1",
  "cajones-electroacusticos-viaje",
  "bongos-percusion-latina",
  "congas-tumbadoras",
  "pedales-percusion-pie",
  "microfonos-sonorizacion",
  "fundas-escobillas-accesorios",
];

const day1Set = new Set();

// 1) All 20 requiresImage:true items MUST be Day-1
for (const item of allTx) {
  if (item.requiresImage) day1Set.add(item.slug);
}

// 2) Add 16 extra high-value TX items (2 per cluster: 1 brand + 1 key single-product/vs)
for (const c of CLUSTERS) {
  let added = 0;
  for (const item of allTx) {
    if (item.cluster === c && !day1Set.has(item.slug) && item.transactionalSubtype === "brand") {
      day1Set.add(item.slug);
      added++;
      break;
    }
  }
  for (const item of allTx) {
    if (added >= 2) break;
    if (
      item.cluster === c &&
      !day1Set.has(item.slug) &&
      (item.transactionalSubtype === "single-product" || item.transactionalSubtype === "vs-comparison")
    ) {
      day1Set.add(item.slug);
      added++;
    }
  }
}

// 3) Add 24 foundational INFO items (exactly 3 per cluster)
for (const c of CLUSTERS) {
  let added = 0;
  for (const item of allInfo) {
    if (item.cluster === c && !day1Set.has(item.slug)) {
      day1Set.add(item.slug);
      added++;
      if (added >= 3) break;
    }
  }
}

if (day1Set.size !== 60) {
  throw new Error(`Expected exactly 60 Day-1 indexed items, got ${day1Set.size}`);
}

const day1Items = [];
const vaultTxByCluster = new Map(CLUSTERS.map((c) => [c, []]));
const vaultInfoByCluster = new Map(CLUSTERS.map((c) => [c, []]));

for (const item of [...allTx, ...allInfo]) {
  if (day1Set.has(item.slug)) {
    day1Items.push({ ...item, seoStatus: "indexed", releaseAt: LAUNCH_DATE });
  } else if (item.type === "transactional") {
    vaultTxByCluster.get(item.cluster).push(item);
  } else {
    vaultInfoByCluster.get(item.cluster).push(item);
  }
}

// Build strict Round-Robin vault queue alternating TX and INFO from distinct clusters
function drainRoundRobin(map) {
  const out = [];
  let remaining = true;
  while (remaining) {
    remaining = false;
    for (const c of CLUSTERS) {
      const q = map.get(c);
      if (q.length > 0) {
        out.push(q.shift());
        remaining = true;
      }
    }
  }
  return out;
}

const rrTx = drainRoundRobin(vaultTxByCluster);
const rrInfo = drainRoundRobin(vaultInfoByCluster);

// Interleave 240 vault items -> 2 per day across 120 days (2026-12-29 .. 2027-04-27)
const vaultItems = [];
let dayOffset = 1;
while (rrTx.length > 0 || rrInfo.length > 0) {
  const dateStr = addDays(LAUNCH_DATE, dayOffset);
  const first = rrTx.length > 0 ? rrTx.shift() : rrInfo.shift();
  let second = null;

  if (rrInfo.length > 0) {
    const diffIdx = rrInfo.findIndex((x) => x.cluster !== first.cluster);
    second = rrInfo.splice(diffIdx >= 0 ? diffIdx : 0, 1)[0];
  } else if (rrTx.length > 0) {
    const diffIdx = rrTx.findIndex((x) => x.cluster !== first.cluster);
    second = rrTx.splice(diffIdx >= 0 ? diffIdx : 0, 1)[0];
  }

  vaultItems.push({ ...first, seoStatus: "vault", releaseAt: dateStr });
  if (second) vaultItems.push({ ...second, seoStatus: "vault", releaseAt: dateStr });
  dayOffset++;
}

// Sort Day-1 so the 20 requiresImage items come FIRST, then remaining Day-1, then Vault chronologically
day1Items.sort((a, b) => {
  if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
  if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
  return a.cluster.localeCompare(b.cluster);
});

const combined = [...day1Items, ...vaultItems];

// Compute relatedClusterSlugs strictly respecting releaseAt <= item.releaseAt
const finalPlan = combined.map((item, idx) => {
  const eligibleSameCluster = combined.filter(
    (cand) => cand.slug !== item.slug && cand.cluster === item.cluster && cand.releaseAt <= item.releaseAt
  );
  const eligibleOtherDay1 = day1Items.filter(
    (cand) => cand.slug !== item.slug && cand.cluster !== item.cluster && cand.transactionalSubtype === "top-ranking"
  );

  const picked = [];
  for (const c of eligibleSameCluster) {
    if (picked.length >= 4) break;
    picked.push(c.slug);
  }
  for (const o of eligibleOtherDay1) {
    if (picked.length >= 5) break;
    if (!picked.includes(o.slug)) picked.push(o.slug);
  }

  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs: picked,
    amazonBrandsModels: item.amazonBrandsModels,
    minWords: item.minWords,
    targetWords: item.targetWords,
    requiresImage: item.requiresImage,
    uniqueVisualBrief: item.uniqueVisualBrief,
    seoStatus: item.seoStatus,
    releaseAt: item.releaseAt,
    status: "pending",
  };
});

const lines = ["[", ...finalPlan.map((p, i) => JSON.stringify(p) + (i < finalPlan.length - 1 ? "," : "")), "]"];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");
console.log(`Built ${OUT_PATH} with ${finalPlan.length} entries.`);
