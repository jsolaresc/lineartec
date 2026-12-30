/* Contenido de Lineartec — relevado de lineartec.com.ar (dic 2026).
   Imágenes: optimizadas en assets/img. Catálogos PDF: carpeta catalogos/ del hosting
   (en la vista previa de GitHub Pages se leen del hosting anterior). */
const OLD_CDN = "https://ss-cnt-001c.esmsv.com/r/content/host2/4300176a301ee87886a9637e963db6fb";
const IS_PREVIEW = /github\.io$|githack\.com$/.test(location.hostname);
const ED = "assets/img/sitio/";
const PI = "assets/img/productos/";
const RES = IS_PREVIEW ? OLD_CDN + "/resource/" : "catalogos/";

const CONTACT = {
  address: "Ombú 3737, Ciudadela",
  mapsUrl: "https://maps.google.com/maps?q=Omb%C3%BA+3737%2C+Ciudadela",
  mapsEmbed: "https://maps.google.com/maps?&q=Omb%C3%BA+3737%2C+Ciudadela&z=15&t=q&output=embed",
  phone: "+54 11 4469 4800",
  phoneHref: "tel:+541144694800",
  email: "info@lineartec.com.ar",
  emailDidactica: "didactica@lineartec.com.ar",
  whatsapp: "+54 9 11 5940-7011",
  whatsappNumber: "5491159407011",
  whatsappGreeting: "¡Hola! contanos en qué podemos ayudarte",
};

const BRANDS = [
  { id: "skf", name: "SKF", logo: ED + "77.webp" },
  { id: "thk", name: "THK", logo: ED + "53.webp" },
  { id: "rexroth", name: "Rexroth Bosch Group", logo: ED + "55.webp" },
  { id: "hiwin", name: "HIWIN", logo: ED + "47.webp" },
  { id: "cromsteel", name: "Cromsteel", logo: ED + "57.webp" },
  { id: "cts", name: "CTS", logo: ED + "59.webp" },
  { id: "ringfeder", name: "RINGFEDER", logo: ED + "65.webp" },
  { id: "rosa", name: "ROSA", logo: ED + "61.webp" },
  { id: "imw", name: "IMW", logo: ED + "63.webp" },
  { id: "fesma", name: "FESMA", logo: ED + "49.webp" },
  { id: "rollon", name: "ROLLON", logo: ED + "69.webp" },
  { id: "fulling", name: "Fulling Motors", logo: ED + "71.webp" },
  { id: "alwayse", name: "Alwayse", logo: ED + "73.webp" },
  { id: "yako", name: "YAKO", logo: ED + "67.webp" },
  { id: "cfg", name: "CFG", logo: ED + "75.webp" },
  { id: "isb", name: "ISB", logo: ED + "51.webp" },
];

const HERO = [
  { bg: ED + "1.webp", eyebrow: "Un mundo de soluciones · Desde 2003", title: "Por qué una buena automatización empieza con los componentes", text: "Proveemos a la industria componentes mecánicos y electrónicos para control de movimiento", logo: null },
  { bg: ED + "123.webp", eyebrow: "Rexroth Bosch Group", title: "Las más precisas, eficientes e innovadoras soluciones de accionamiento y control", logo: ED + "9.webp" },
  { bg: ED + "11.webp", eyebrow: "THK", title: "Pioneros mundiales en sistemas de movimiento lineal", logo: ED + "13.webp" },
  { bg: ED + "3.webp", eyebrow: "HIWIN", title: "Líder en control de movimiento", logo: ED + "5.webp" },
  { bg: ED + "43.webp", eyebrow: "SKF", title: "Líder mundial en rodamientos y accesorios para industrias", logo: ED + "45.webp" },
];

/* Las 10 líneas de producto de la home */
const CATEGORIES = [
  { id: "movimiento-lineal", name: "Componentes para movimiento lineal", img: ED + "134.webp", sub: ["Guías lineales", "Tornillos de bolas recirculantes", "Ejes y rodamientos lineales", "Guías de rodillos cruzados", "Guías con roldanas", "Roll on", "Actuadores lineales"] },
  { id: "estructurales", name: "Sistemas estructurales de aluminio", img: ED + "23.webp" },
  { id: "motores", name: "Motores paso a paso y servomotores", img: ED + "25.webp", sub: ["Motores paso a paso", "Servomotores y drivers"] },
  { id: "portacables", name: "Cadenas portacables", img: ED + "27.webp" },
  { id: "rodamientos", name: "Rodamientos especiales y antirretroceso", img: ED + "126.webp" },
  { id: "lineales-ejes", name: "Rodamientos lineales y ejes de precisión", img: ED + "136.webp" },
  { id: "acoples", name: "Acoples y anillos de fijación", img: ED + "31.webp" },
  { id: "bolillas", name: "Bolillas transportadoras", img: ED + "33.webp" },
  { id: "actuadores-electricos", name: "Actuadores lineales eléctricos", img: ED + "130.webp" },
  { id: "reglas", name: "Reglas de medición y encoders", img: ED + "37.webp", sub: ["Encoders", "Reglas magnéticas"] },
];

const pdf = (f) => RES + encodeURIComponent(f);
const imgs = (...n) => n.map((x) => PI + "product-image-" + x + ".webp");

const PRODUCTS = [
  {
    id: "guias-lineales", name: "Guías lineales", cats: ["movimiento-lineal"], brands: ["rexroth", "thk", "hiwin"],
    images: imgs(206, 1, 3, 23, 37, 191),
    body: [
      "Son productos especialmente desarrollados para máquinas herramienta que requieren alta precisión y elevada capacidad de carga.",
      "Los patines y railes guía de bolas y rodillos recirculantes están fabricados con extremada minuciosidad y altos estándares de calidad.",
      "Los diferentes modelos de guías lineales nos permiten almacenar separadamente patines y guías. De esta forma pueden ser suministrados en conjunto o de manera individual.",
      "Lineartec comercializa y dispone de stock permanente de una amplia variedad de marcas, productos, tamaños y modelos:",
    ],
    list: ["Patines de bolas con y sin jaula", "Patines de rodillos", "Versiones anticorrosivas", "Accesorios para elementos de frenado y de bloqueo", "Accesorios para relubricación", "Distintas combinaciones de retenes."],
    catalogs: [
      { brand: "rexroth", label: "Patines de bolas sobre raíles", url: pdf("guiaslineales-Patinesdebolassobrerailes.pdf") },
      { brand: "thk", label: "Guías lineales", url: pdf("3GuiasLinealesTHK.pdf") },
      { brand: "hiwin", label: "Guías lineales", url: pdf("Guias-Lineales-HiwinLINEARTEC.pdf") },
      { brand: "rexroth", label: "Guías lineales (2)", url: pdf("1(8759).pdf") },
      { brand: "hiwin", label: "Guías lineales modelo CG", url: pdf("Guias-lineales-modeloCG.pdf") },
      { brand: "rexroth", label: "Guías lineales (3)", url: pdf("1(4106).pdf") },
    ],
  },
  {
    id: "tornillos-de-bolas", name: "Tornillos de bolas recirculantes", cats: ["movimiento-lineal"], brands: ["hiwin", "thk", "rexroth", "cromsteel"],
    images: imgs(25, 7, 9, 11, 13),
    body: [
      "Conjunto de accionamiento que posee bolas como elemento de rodadura. Permite la conversión de movimiento de rotación en traslación.",
      "Se ejecutan tornillos rectificados según el requerimiento de los clientes.",
      "Disponemos de un amplio stock de tornillos laminados en sus diferentes diámetros y pasos con variedad de modelos de tuercas: simples embridadas, dobles, ajustables, etc.",
    ],
    list: ["Tuercas", "Portatuercas", "Tornillos de bolas recirculantes", "Mecanizado de extremos de husillos", "Soportes para extremos de husillos"],
    catalogs: [
      { brand: "hiwin", label: "Husillos de bolas", url: pdf("Husillos-de-bolas-HiwinLINEARTEC.pdf") },
      { brand: "thk", label: "Tornillos de bolas recirculantes", url: pdf("Tonillosdebolasrecirculantes-THK.pdf") },
      { brand: "rexroth", label: "Tornillos de bolas recirculantes", url: pdf("Tornillosdebolasrecirculantes-Bosch.pdf") },
      { brand: "cromsteel", label: "Catálogo general", url: pdf("8cromsteel.pdf") },
    ],
  },
  {
    id: "rodamientos-lineales-y-ejes", name: "Rodamientos lineales y ejes de precisión", cats: ["movimiento-lineal", "lineales-ejes"], brands: ["cromsteel", "rexroth", "thk"],
    images: imgs(222, 15, 17, 19, 39, 41, 208, 210, 212, 214, 216, 218, 220),
    body: [
      "Los rodamientos lineales nos permiten diseñar y fabricar sistemas de guiado económicos y simples.",
      "Contamos con una amplia gama de medidas y tipos en stock, dentro de los cuales, se destacan los siguientes: compactos, standard, autoalineantes, ajustables, antigiro.",
      "Disponemos en stock ejes y rodamientos resistentes a la corrosión.",
    ],
    list: ["Rodamientos lineales compactos", "Rodamientos lineales standard", "Rodamientos lineales autoalineantes", "Rodamientos lineales antigiro", "Ejes de acero de precisión milimétricos y en pulgadas", "Ejes de acero con soporte", "Soportes de ejes", "Sets lineales abiertos y cerrados"],
    catalogs: [
      { brand: "cromsteel", label: "Catálogo general", url: pdf("8cromsteel.pdf") },
      { brand: "rexroth", label: "Ejes y rodamientos lineales", url: pdf("ejes-RodamientosLineales.pdf") },
      { brand: "thk", label: "Ball Spline", url: pdf("EJESYRODAMIENTOSBallSpline.pdf") },
    ],
  },
  {
    id: "guias-de-rodillos-cruzados", name: "Guías de rodillos cruzados", cats: ["movimiento-lineal"], brands: ["thk", "rosa"],
    images: imgs(204, 196, 198, 200, 202),
    body: [
      "Dentro de sus principales virtudes se destacan: rigidez, alta capacidad de carga, elevada precisión y suavidad de desplazamiento.",
      "Disponibles con rodillos de 1 a 12 mm de diámetro y con jaulas de latón o polímeros.",
    ],
    list: ["Guías de rodillos cruzados y bolillas tipo GR, VR y NG", "Guías del tipo RM y RV", "Guías del tipo RVA con superficie antifricción", "Conjuntos armados tipo TR y TRL"],
    after: ["Consultar por piezas customizadas."],
    catalogs: [
      { brand: "thk", label: "Guías de rodillos cruzados", url: pdf("Guias-rodilloscruzados.pdf") },
      { brand: "thk", label: "Rodillos cruzados planos", url: pdf("rodillos-CRUZADOSplanos.pdf") },
      { brand: "rosa", label: "Guías de rodillos cruzados", url: pdf("GuiasderodilloscruzadosROSA.pdf") },
    ],
  },
  {
    id: "rollon", name: "Rollon", cats: ["movimiento-lineal"], brands: ["rollon"],
    images: imgs(49, 43, 45, 47, 51, 224, 226, 228, 230, 232, 234),
    body: [
      "La gama de productos Rollon está compuesta por guías telescópicas, actuadores lineales y guías lineales en sus distintas versiones: con rodamientos, jaula de bolas y de recirculación de bolas.",
      "Algunos tipos de guías que componen la familia Rollon son:",
    ],
    list: ["Compact Rail", "X-Rail", "Easy Rail", "Mono Rail", "Curviline", "Uniline", "Telescopic"],
    catalogs: [
      { brand: "rollon", label: "Compact Rail", url: pdf("compactrail.pdf") },
      { brand: "rollon", label: "Curviline", url: pdf("curviline.pdf") },
      { brand: "rollon", label: "Hegra Rail", url: pdf("hegrarail.pdf") },
      { brand: "rollon", label: "Light Rail", url: pdf("lightrail.pdf") },
      { brand: "rollon", label: "Linear Line", url: pdf("LinearLineES.pdf") },
      { brand: "rollon", label: "Mono Rail", url: pdf("monorail.pdf") },
      { brand: "rollon", label: "Prismatic Rail", url: pdf("prismaticrail.pdf") },
      { brand: "rollon", label: "Speedy Rail", url: pdf("speedyrail.pdf") },
      { brand: "rollon", label: "Telescopic Line", url: pdf("TelescopicLineES.pdf") },
      { brand: "rollon", label: "X-Rail", url: pdf("xrail.pdf") },
    ],
  },
  {
    id: "guias-con-roldanas", name: "Guías con roldanas", cats: ["movimiento-lineal"], brands: ["rexroth", "cts"],
    images: imgs(53, 55),
    body: ["Ideales para recorridos largos con baja carga.", "Se distinguen por las siguientes características:"],
    list: ["Gran velocidad", "Construcción compacta", "Poco peso", "Montaje simple", "Bajo rozamiento y funcionamiento silencioso", "Unidades de guiado completas", "Posibilidad de disponer de cada elemento por separado"],
    catalogs: [
      { brand: "rexroth", label: "Guías con roldanas", url: pdf("12guiasroldanasBosch.pdf") },
      { brand: "cts", label: "Guías con roldanas y actuadores lineales", url: pdf("Guiasconroldanas-actuadoreslineales.pdf") },
    ],
  },
  {
    id: "actuadores-lineales", name: "Actuadores lineales", cats: ["movimiento-lineal"], brands: ["rexroth", "cts"],
    images: imgs(175, 57, 59, 61, 63, 65, 173),
    body: [
      "Disponibles con transmisión mediante correa dentada, cremalleras y tornillos, tanto trapezoidal como de bolas recirculantes.",
      "Consultar por equipos disponibles para entrega en 5 días laborales desde la OC.",
    ],
    catalogs: [
      { brand: "rexroth", label: "Actuadores lineales", url: pdf("actuadores-lineales-2.pdf") },
      { brand: "cts", label: "Guías con roldanas y actuadores lineales", url: pdf("Guiasconroldanas-actuadoreslineales.pdf") },
    ],
  },
  {
    id: "paso-a-paso-drivers", name: "Paso a paso - Drivers", cats: ["motores"], brands: ["fulling", "yako"],
    images: imgs(183, 97, 181),
    sections: [
      { title: "Servomotores", text: "Dispositivo que se caracteriza por su capacidad para posicionarse de forma inmediata dentro de su intervalo de operación con la ventaja de poder mantener el torque a altas vueltas." },
      { title: "Drivers", text: "Sistema de control de paso que trabaja con una tecnología caracterizada por controlar la posición y la velocidad de un equipo. Existen drivers para motores de 2 y 3 fases, con alimentación continua y alterna, control por pulso y dirección, control de corriente, con certificación CE." },
    ],
    catalogs: [
      { brand: "fulling", label: "Catálogo general", url: pdf("19Fulling.pdf") },
      { brand: "yako", label: "Manual", url: pdf("20YAKOManual.pdf") },
    ],
  },
  {
    id: "servomotores-y-drivers", name: "Servomotores y drivers", cats: ["motores"], brands: ["hiwin", "yako"],
    images: imgs(187, 185, 189),
    body: [
      "Servomotores de inercia baja y media con excelente respuesta de alta velocidad y aceleración, función de mejora de la precisión incorporada. Función de suspensión por vibración, relación de transmisión electrónica. Control por posición, analógico (velocidad o torque) o EtherCat. Configuración simple.",
      "Certificación CE/UL.",
    ],
    catalogs: [
      { brand: "hiwin", label: "Servomotores", url: pdf("Servomotores.pdf") },
      { brand: "hiwin", label: "Servomotores brochure (EN)", url: pdf("servomotoresbrochure-EN-(5918).pdf") },
    ],
  },
  {
    id: "sistemas-estructurales-de-aluminio", name: "Sistemas estructurales de aluminio", cats: ["estructurales"], brands: ["rexroth"],
    images: imgs(67, 69, 71, 73, 75, 77, 79, 81, 83, 85, 87, 89, 91, 93),
    body: ["Más de cien secciones distintas de perfiles y retículos adaptados con exactitud y una amplia gama de elementos de unión y accesorios que permiten convertir cualquier idea en realidad."],
    list: ["Elementos básicos de mecánica", "Estación FiFo de Rexroth", "Sistemas transfer", "Sistemas transfer plus", "Vario flow", "Vario flow s.", "Eco Shape", "Sistema de producción manual"],
    catalogs: [
      { brand: "rexroth", label: "Elementos básicos de mecánica", url: pdf("sistemasestructuralescompressed-2.pdf") },
      { brand: "rexroth", label: "Estación FiFo de Rexroth", url: null, note: "Consultar" },
      { brand: "rexroth", label: "Puestos de trabajo regulables en altura", url: pdf("sist-estructurales-Puestosdetrabajoregulablesenaltura.pdf") },
      { brand: "rexroth", label: "Vario flow", url: pdf("17VARIOFLOW.pdf") },
      { brand: "rexroth", label: "Sistemas transfer", url: pdf("18ASistemastransferTS4.pdf") },
      { brand: "rexroth", label: "Sistemas transfer PLUS", url: pdf("18SistemastransferTS2PLUS.pdf") },
    ],
  },
  {
    id: "cadenas-portacables", name: "Cadenas portacables", cats: ["portacables"], brands: ["fesma"],
    images: imgs(103, 105, 107, 109, 115),
    body: ["Especialmente diseñadas para equipamientos que poseen movimiento y trasladan algún tipo de cable o manguera.", "Su uso permite trasladarlos de manera segura y eficiente."],
    catalogs: [{ brand: "fesma", label: "Catálogo general", url: pdf("22fesmacompressed.pdf") }],
  },
  {
    id: "rodamientos-antirretroceso", name: "Rodamientos antirretroceso", cats: ["rodamientos"], brands: ["cts"],
    images: imgs(117, 119, 121),
    body: [
      "Permiten el giro en un solo sentido entre su pista interior y exterior. Ideales para aplicar en cintas transportadoras inclinadas, escaleras mecánicas, reductores de velocidad y ventiladores industriales.",
      "Disponemos de un amplio y variado stock.",
      "Series UKCC-CSK-KK-US-AS-NSS-UF-NF-GF-NFR-GL-AL-GFRN",
    ],
    catalogs: [{ brand: "cts", label: "Rodamientos antirretroceso", url: pdf("23AntirretrocesoCTS.pdf") }],
  },
  {
    id: "rodamientos-especiales", name: "Rodamientos especiales", cats: ["rodamientos"], brands: [],
    images: imgs(125, 127, 129, 194),
    body: ["Rodamientos de agujas y axiales de rodillos cilíndricos, a bolas de contacto angular, de rodillos cruzados, axiales-radiales."],
    catalogs: [],
  },
  {
    id: "acoples-y-anillos-de-fijacion", name: "Acoples y anillos de fijación", cats: ["acoples"], brands: ["ringfeder"],
    images: imgs(141, 135, 137, 139),
    sections: [
      { title: "Acoples", text: "Diseñados para pequeños, medianos y altos torques. Su característica principal es la transmisión de potencia con cero juego. Aplicaciones: alternativas con motores paso a paso, servomotores, etc." },
      { title: "Anillos de fijación", text: "Ideales para transmitir potencia sin juego con elevado rango de precisión. Específicamente diseñados para eliminar chaveteros, posibilidades para bloqueo interno y externo. Aplicación en industrias papeleras, siderúrgicas, navales, etc." },
    ],
    catalogs: [{ brand: "ringfeder", label: "Ingresar al sitio web", url: "http://www.ringfeder.com/", web: true }],
  },
  {
    id: "bolillas-transportadoras", name: "Bolillas transportadoras", cats: ["bolillas"], brands: ["alwayse", "rexroth"],
    images: imgs(149, 151, 153, 155),
    body: ["Su diseño reduce enormemente la fricción y permite que grandes cargas puedan ser desplazadas con un esfuerzo mínimo multidireccional."],
    catalogs: [
      { brand: "alwayse", label: "Catálogo general", url: pdf("bolastransportadoras.pdf") },
      { brand: "rexroth", label: "Bolillas transportadoras", url: pdf("bolillas-transportadoras.pdf") },
    ],
  },
  {
    id: "actuadores-lineales-electricos", name: "Actuadores lineales eléctricos", cats: ["actuadores-electricos"], brands: ["imw", "rexroth"],
    images: imgs(157, 161, 163, 165, 167),
    body: [
      "Concebidos para una vida útil libre de mantenimiento, tanto en interiores como en el exterior, en ambientes hostiles, con un rango de temperatura de hasta 95º.",
      "Su principal ventaja es el ahorro energético, pues al no necesitar aire comprimido no tienen pérdidas ni fugas.",
    ],
    specs: [["Alimentación", "12 a 24 v."], ["Capacidades de carga", "12 a 680 k."], ["Carreras disponibles", "entre 2 y 24 pulgadas"]],
    list: ["Disponible con tornillos a bolillas o trapezoidal.", "Opcional: equipos con freno, embragues y finales de carrera."],
    catalogs: [
      { brand: "imw", label: "Actuador W200", url: pdf("26aActuadorW200.pdf") },
      { brand: "imw", label: "Actuador W4", url: pdf("26bActuadorW4(8129).pdf") },
      { brand: "imw", label: "Actuador W1", url: pdf("26cActuadorW1.pdf") },
      { brand: "imw", label: "Actuador W2", url: pdf("26dActuadorW2.pdf") },
      { brand: "imw", label: "Actuador W100", url: pdf("26eActuadorW100.pdf") },
      { brand: "imw", label: "Actuador WB10", url: pdf("26fActuadorWB10.pdf") },
    ],
  },
  {
    id: "reglas-magneticas", name: "Reglas magnéticas", cats: ["reglas"], brands: ["hiwin"],
    images: imgs(169),
    body: ["Reglas magnéticas de medición lineal fabricadas bajo normas CE."],
    catalogs: [
      { brand: "hiwin", label: "Reglas de medición", url: pdf("27ReglasMedicionHIWIN.pdf") },
      { brand: "hiwin", label: "Encoders HEDSS", url: pdf("EncodersHedss.pdf") },
    ],
  },
  {
    id: "proximamente", name: "Próximamente nuevo catálogo", cats: [], brands: ["skf", "isb"], soon: true,
    images: imgs(192),
    body: ["Estamos preparando el nuevo catálogo de SKF e ISB. Consultanos por disponibilidad y un asesor técnico te brindará la solución que estás buscando."],
    catalogs: [],
  },
];

/* Marca → productos (tal como figura en la tienda actual) */
const BRAND_PRODUCTS = {
  skf: ["proximamente"],
  thk: ["guias-lineales", "tornillos-de-bolas", "rodamientos-lineales-y-ejes"],
  rexroth: ["guias-lineales", "tornillos-de-bolas", "rodamientos-lineales-y-ejes", "guias-con-roldanas", "actuadores-lineales", "sistemas-estructurales-de-aluminio", "actuadores-lineales-electricos"],
  hiwin: ["guias-lineales", "tornillos-de-bolas", "servomotores-y-drivers", "reglas-magneticas"],
  cromsteel: ["rodamientos-lineales-y-ejes"],
  cts: ["guias-con-roldanas", "actuadores-lineales", "rodamientos-antirretroceso"],
  ringfeder: ["acoples-y-anillos-de-fijacion"],
  rosa: ["guias-de-rodillos-cruzados"],
  imw: ["actuadores-lineales-electricos"],
  fesma: ["cadenas-portacables"],
  rollon: ["rollon"],
  fulling: ["paso-a-paso-drivers"],
  alwayse: ["bolillas-transportadoras"],
  yako: ["servomotores-y-drivers"],
  cfg: [],
  isb: ["proximamente"],
};

/* ---------- División didáctica ---------- */
const XITE_INTRO = [
  "Los conocimientos especializados y la competencia de los empleados se traducen en una ventaja decisiva dentro de la competencia internacional.",
  "Rexroth ofrece una gama de servicios orientados a la práctica con productos del conocimiento en el área de la tecnología hidráulica.",
];
const XITE_PRINCIPIOS = { title: "Por esta razón, la oferta siempre se elabora conforme a los mismos principios:", items: ["Equipo orientado a la práctica en el estado actual de la técnica", "Ofertas formativas específicas para los grupos destinatarios", "Métodos formativos y medios muy modernos"] };
const edImgs = (...n) => n.map((x) => ED + x + ".webp");

const DIDACTIC = {
  intro: "Equipamiento didáctico",
  lines: [
    { id: "rexroth-i40", name: "Equipamiento didáctico en automación Bosch Rexroth (i4.0)", logo: ED + "236.webp", img: ED + "206.webp", items: ["xite-hidraulica", "xite-neumatica", "xite-automatizacion"] },
    { id: "lexsolar", name: "Equipamiento didáctico en energías renovables leXsolar", logo: ED + "238.webp", img: ED + "146.webp", items: ["lexsolar"] },
  ],
  lexsolar: [
    ["Energía Eólica (Wind Energy)", 210], ["Energía Fotovoltaica (PV)", 212], ["Celda de hidrógeno (H2)", 214], ["Movilidad Eléctrica (Emobility)", 216], ["Biocombustibles (Biofuel)", 218],
    ["Energía Hidráulica (Hidropower)", 220], ["Energía Térmica (Thermal Energy)", 222], ["Red Inteligente (SmartGrid)", 224], ["NewEnergy World", 226], ["Ahorro de energía (Esave)", 228],
  ].map(([name, n]) => ({ name, img: ED + n + ".webp" })),
};

const DIDACTIC_PRODUCTS = [
  {
    id: "xite-hidraulica", didactic: true, name: "XITE System — Tecnología Hidráulica", short: "Tecnología Hidráulica", brands: ["rexroth"],
    images: edImgs(170, 172, 174, 176, 178, 168),
    body: XITE_INTRO, principles: XITE_PRINCIPIOS,
    sections: [{ title: "Sistemas de formación", text: "Los sistemas modulares de formación desarrollados por los especialistas de Rexroth transmiten de forma práctica los conocimientos técnicos y la capacidad de resolución de problemas tanto a principiantes como a expertos. El conocimiento fundado y orientado a la práctica se experimenta gracias a los componentes de serie industriales." }],
    groups: [
      { title: "Sistemas de formación de Hidráulica Industrial", items: ["Hidráulica de conmutación", "Primeros pasos Hidráulica de conmutación", "Accionamiento manual Hidráulica de conmutación", "Accionamiento eléctrico Hidráulica de conmutación", "Búsqueda de fallas Hidráulica de conmutación", "Industria 4.0 en la hidráulica", "Técnica de válvulas de control continuas — Hidráulica proporcional", "Técnica de válvulas de control continuas — Hidráulica de regulación", "Accesorios en la hidráulica — Complementos"] },
      { title: "Sistemas de formación de Hidráulica Móvil", items: ["Hidráulica móvil", "Mando de estrangulación Hidráulica móvil", "Mando Load Sensing Hidráulica móvil", "Mando LUDV Hidráulica móvil", "Sistemas de dirección hidrostáticos Hidráulica móvil", "Control electrohidráulico de válvulas", "Mando remoto programable (palanca de control) con electrónica de potencia integrada"] },
      { title: "Estaciones y complementos", items: ["Estación de trabajo XITE Hydraulix 200", "Ampliaciones para la estación de trabajo XITE Hydraulix 200", "Estación de trabajo XITE Hydraulix 300", "Componentes y repuestos", "Accesorios"] },
    ],
    catalogs: [{ brand: "rexroth", label: "Descargar catálogo completo — Hydraulics training systems", url: "https://www.boschrexroth.com/media/243a8fad-6781-4047-9391-6ca5aadb04da" }],
  },
  {
    id: "xite-neumatica", didactic: true, name: "XITE System — Tecnología Neumática", short: "Tecnología Neumática", brands: ["rexroth"],
    images: edImgs(154, 160, 162, 164, 166, 158),
    body: XITE_INTRO, principles: XITE_PRINCIPIOS,
    sections: [{ title: "Sistemas de formación", text: "Los sistemas modulares de formación desarrollados por los especialistas de Rexroth transmiten de forma práctica los conocimientos técnicos y la capacidad de resolución de problemas tanto a principiantes como a expertos. El conocimiento fundado y orientado a la práctica se experimenta gracias a los componentes de serie industriales, con programas de estandarización internacional e interfaces abiertas." }],
    groups: [
      { title: "Sistemas de formación de Neumática", items: ["Accionamiento manual/neumático", "Accionamiento eléctrico", "Técnica de regulación", "Accesorios de neumática"] },
      { title: "Estaciones y complementos", items: ["Estación de trabajo DS3", "Estación de trabajo WS200", "Componentes y repuestos", "Accesorios"] },
    ],
    catalogs: [{ brand: "rexroth", label: "Descargar catálogo completo — Training systems for pneumatics", url: "https://www.boschrexroth.com/media/7b81938e-cd59-459a-b051-76cb3e411707" }],
  },
  {
    id: "xite-automatizacion", didactic: true, name: "XITE System — Tecnología de Automatización", short: "Tecnología de Automatización", brands: ["rexroth"],
    images: edImgs(156, 182, 184, 186, 188, 190),
    body: XITE_INTRO, principles: XITE_PRINCIPIOS,
    sections: [{ title: "Sistemas de formación", text: "Los sistemas modulares de formación desarrollados por los especialistas de Rexroth transmiten de forma práctica los conocimientos técnicos y la capacidad de resolución de problemas tanto a principiantes como a expertos. El conocimiento fundado y orientado a la práctica se experimenta gracias a los componentes de serie industriales, con programas de estandarización internacional e interfaces abiertas." }],
    groups: [
      { title: "Sistemas de formación de Sensores", items: ["Sensores – Principios y aplicaciones", "Sensores – Ampliación", "Sensores – Técnica de automatización", "Maletín de prueba de materiales"] },
      { title: "Estaciones y complementos", items: ["Estación de trabajo DS3", "Estación de trabajo WS200", "Maletín de placa ranurada", "Componentes y repuestos", "Accesorios"] },
      { title: "Sistema de formación XITE Automax 100", items: [
        "Aprendizaje paso a paso de temas de aprendizaje i4.0 individuales sobre sistemas independientes autárquicos.",
        "Comienzo efectivo y económico en el conocimiento de i4.0 (incluidas las experiencias de las plantas de Bosch).",
        "Contenido de aprendizaje de los cursos de técnico calificado i4.0 certificados por AHK/IHK.",
        "Tecnología Easy Module Plug-in, \"sistema abierto\" para ampliaciones paso a paso. Sistema monousuario óptimo para cursos con numerosos participantes. Visualización de datos a través de IoT Gateway.",
        "Sistemas monousuario conectables entre sí.",
        "Requisitos mínimos de puesta en marcha.",
        "Uso de componentes industriales de acuerdo a la tecnología actual (calidad / reconocimiento).",
        "Opciones de ampliación y personalización por parte del cliente por cuenta propia requisitos/proyectos.",
        "Diversa programación (programación de PLC según IEC61131-3 y alto nivel programación de lenguajes con Open Core Engineering).",
        "Fácil almacenamiento del sistema en cajas de transporte para ubicaciones flexibles, ideal para la educación a distancia.",
      ] },
    ],
    after: [
      { title: "Sistema de formación XITE Automax 600 – Industria 4.0", paras: [
        "El sistema de formación XITE Automax 600 consta de estaciones modulares individuales, que tematizan un proceso de fabricación digitalizado que abarca todo, desde la extracción inicial hasta el procesamiento con una prensa y el almacenamiento en un almacén vertical. El sistema se puede complementar con extras opcionales, tal como una estación de trabajo manual, un Cobot de 7 ejes o un sistema de transporte autónomo para la carga y descarga de la línea.",
        "Los ejercicios cubren todo el proceso de valor. Los movimientos coordinados de los módulos, la visualización de datos y las interfaces de usuarios son programados por los estudiantes utilizando diferentes controles.",
        "El sistema de formación está basado en una plataforma abierta y simplifica la conexión a varios sistemas IT de nivel superior, que van desde la planificación y el control de la producción hasta las aplicaciones en la nube, como análisis de datos y aprendizaje en base a AI. El carácter abierto del sistema lo hace compatible con expansiones de software como ERP y MES, lo que permite aprender contenido comercial IT o de gestión de la producción.",
      ] },
    ],
    catalogs: [{ brand: "rexroth", label: "Descargar catálogo completo — Automatización", url: "https://www.boschrexroth.com/media/885027f9-96bf-4873-9159-3b5e97ea981a" }],
  },
  {
    id: "lexsolar", didactic: true, name: "leXsolar — Energías renovables", short: "leXsolar", brands: [],
    images: [ED + "146.webp", ...DIDACTIC.lexsolar.map((x) => x.img)],
    body: ["Equipamiento didáctico en energías renovables leXsolar."],
    groups: [{ title: "Líneas disponibles", items: DIDACTIC.lexsolar.map((x) => x.name) }],
    catalogs: [],
    logo: ED + "238.webp",
  },
];
