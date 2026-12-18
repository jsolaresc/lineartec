/* Contenido de Lineartec — relevado de lineartec.com.ar (dic 2026).
   Imágenes y catálogos PDF se sirven desde el hosting actual (CDN). */
const CDN = "https://ss-cnt-001c.esmsv.com/r/content/host2/4300176a301ee87886a9637e963db6fb";
const ED = CDN + "/editor/";
const PI = CDN + "/img/products/";
const RES = CDN + "/resource/";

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
  { id: "skf", name: "SKF", logo: ED + "77.png" },
  { id: "thk", name: "THK", logo: ED + "53.png" },
  { id: "rexroth", name: "Rexroth Bosch Group", logo: ED + "55.png" },
  { id: "hiwin", name: "HIWIN", logo: ED + "47.png" },
  { id: "cromsteel", name: "Cromsteel", logo: ED + "57.png" },
  { id: "cts", name: "CTS", logo: ED + "59.png" },
  { id: "ringfeder", name: "RINGFEDER", logo: ED + "65.png" },
  { id: "rosa", name: "ROSA", logo: ED + "61.png" },
  { id: "imw", name: "IMW", logo: ED + "63.png" },
  { id: "fesma", name: "FESMA", logo: ED + "49.png" },
  { id: "rollon", name: "ROLLON", logo: ED + "69.png" },
  { id: "fulling", name: "Fulling Motors", logo: ED + "71.png" },
  { id: "alwayse", name: "Alwayse", logo: ED + "73.png" },
  { id: "yako", name: "YAKO", logo: ED + "67.png" },
  { id: "cfg", name: "CFG", logo: ED + "75.png" },
  { id: "isb", name: "ISB", logo: ED + "51.png" },
];

const HERO = [
  { bg: ED + "1.png", eyebrow: "Desde 2003", title: "Un mundo de soluciones", text: "Proveemos a la industria componentes mecánicos y electrónicos para control de movimiento", logo: null },
  { bg: ED + "123.png", eyebrow: "Rexroth Bosch Group", title: "Las más precisas, eficientes e innovadoras soluciones de accionamiento y control", logo: ED + "9.png" },
  { bg: ED + "11.png", eyebrow: "THK", title: "Pioneros mundiales en sistemas de movimiento lineal", logo: ED + "13.png" },
  { bg: ED + "3.png", eyebrow: "HIWIN", title: "Líder en control de movimiento", logo: ED + "5.png" },
  { bg: ED + "43.png", eyebrow: "SKF", title: "Líder mundial en rodamientos y accesorios para industrias", logo: ED + "45.png" },
];

/* Las 10 líneas de producto de la home */
const CATEGORIES = [
  { id: "movimiento-lineal", name: "Componentes para movimiento lineal", img: ED + "134.png", sub: ["Guías lineales", "Tornillos de bolas recirculantes", "Ejes y rodamientos lineales", "Guías de rodillos cruzados", "Guías con roldanas", "Roll on", "Actuadores lineales"] },
  { id: "estructurales", name: "Sistemas estructurales de aluminio", img: ED + "23.png" },
  { id: "motores", name: "Motores paso a paso y servomotores", img: ED + "25.png", sub: ["Motores paso a paso", "Servomotores y drivers"] },
  { id: "portacables", name: "Cadenas portacables", img: ED + "27.webp" },
  { id: "rodamientos", name: "Rodamientos especiales y antirretroceso", img: ED + "126.webp" },
  { id: "lineales-ejes", name: "Rodamientos lineales y ejes de precisión", img: ED + "136.webp" },
  { id: "acoples", name: "Acoples y anillos de fijación", img: ED + "31.png" },
  { id: "bolillas", name: "Bolillas transportadoras", img: ED + "33.png" },
  { id: "actuadores-electricos", name: "Actuadores lineales eléctricos", img: ED + "130.png" },
  { id: "reglas", name: "Reglas de medición y encoders", img: ED + "37.png", sub: ["Encoders", "Reglas magnéticas"] },
];

const pdf = (f) => RES + encodeURIComponent(f);
const imgs = (...n) => n.map((x) => PI + "product-image-" + x + ".png");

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
      { brand: "rexroth", label: "Catálogo Bosch — Patines de bolas sobre raíles", url: pdf("guiaslineales-Patinesdebolassobrerailes.pdf") },
      { brand: "thk", label: "Catálogo THK — Guías lineales", url: pdf("3GuiasLinealesTHK.pdf") },
      { brand: "hiwin", label: "Catálogo HIWIN — Guías lineales", url: pdf("Guias-Lineales-HiwinLINEARTEC.pdf") },
      { brand: "rexroth", label: "Catálogo Bosch — Guías lineales (2)", url: pdf("1(8759).pdf") },
      { brand: "hiwin", label: "Catálogo HIWIN — Guías lineales modelo CG", url: pdf("Guias-lineales-modeloCG.PDF") },
      { brand: "rexroth", label: "Catálogo Bosch — Guías lineales (3)", url: pdf("1(4106).pdf") },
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
      { brand: "hiwin", label: "Catálogo HIWIN — Husillos de bolas", url: pdf("Husillos-de-bolas-HiwinLINEARTEC.pdf") },
      { brand: "thk", label: "Catálogo THK — Tornillos de bolas recirculantes", url: pdf("Tonillosdebolasrecirculantes-THK.pdf") },
      { brand: "rexroth", label: "Catálogo Bosch — Tornillos de bolas recirculantes", url: pdf("Tornillosdebolasrecirculantes-Bosch.pdf") },
      { brand: "cromsteel", label: "Catálogo Cromsteel", url: pdf("8cromsteel.pdf") },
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
      { brand: "cromsteel", label: "Catálogo Cromsteel", url: pdf("8cromsteel.pdf") },
      { brand: "rexroth", label: "Catálogo Bosch — Ejes y rodamientos lineales", url: pdf("ejes-RodamientosLineales.pdf") },
      { brand: "thk", label: "Catálogo THK — Ball Spline", url: pdf("EJESYRODAMIENTOSBallSpline.pdf") },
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
      { brand: "thk", label: "Catálogo THK — Guías de rodillos cruzados", url: pdf("Guias-rodilloscruzados.pdf") },
      { brand: "thk", label: "Catálogo THK — Rodillos cruzados planos", url: pdf("rodillos-CRUZADOSplanos.pdf") },
      { brand: "rosa", label: "Catálogo Rosa — Guías de rodillos cruzados", url: pdf("GuiasderodilloscruzadosROSA.pdf") },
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
      { brand: "rollon", label: "Catálogo Rollon — Compact Rail", url: pdf("compactrail.pdf") },
      { brand: "rollon", label: "Catálogo Rollon — Curviline", url: pdf("curviline.pdf") },
      { brand: "rollon", label: "Catálogo Rollon — Hegra Rail", url: pdf("hegrarail.pdf") },
      { brand: "rollon", label: "Catálogo Rollon — Light Rail", url: pdf("lightrail.pdf") },
      { brand: "rollon", label: "Catálogo Rollon — Linear Line", url: pdf("LinearLineES.pdf") },
      { brand: "rollon", label: "Catálogo Rollon — Mono Rail", url: pdf("monorail.pdf") },
      { brand: "rollon", label: "Catálogo Rollon — Prismatic Rail", url: pdf("prismaticrail.pdf") },
      { brand: "rollon", label: "Catálogo Rollon — Speedy Rail", url: pdf("speedyrail.pdf") },
      { brand: "rollon", label: "Catálogo Rollon — Telescopic Line", url: pdf("TelescopicLineES.pdf") },
      { brand: "rollon", label: "Catálogo Rollon — X-Rail", url: pdf("xrail.pdf") },
    ],
  },
  {
    id: "guias-con-roldanas", name: "Guías con roldanas", cats: ["movimiento-lineal"], brands: ["rexroth", "cts"],
    images: imgs(53, 55),
    body: ["Ideales para recorridos largos con baja carga.", "Se distinguen por las siguientes características:"],
    list: ["Gran velocidad", "Construcción compacta", "Poco peso", "Montaje simple", "Bajo rozamiento y funcionamiento silencioso", "Unidades de guiado completas", "Posibilidad de disponer de cada elemento por separado"],
    catalogs: [
      { brand: "rexroth", label: "Catálogo Bosch — Guías con roldanas", url: pdf("12guiasroldanasBosch.pdf") },
      { brand: "cts", label: "Catálogo CTS — Guías con roldanas y actuadores lineales", url: pdf("Guiasconroldanas-actuadoreslineales.pdf") },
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
      { brand: "rexroth", label: "Catálogo Bosch — Actuadores lineales", url: pdf("actuadores-lineales-2.pdf") },
      { brand: "cts", label: "Catálogo CTS — Guías con roldanas y actuadores lineales", url: pdf("Guiasconroldanas-actuadoreslineales.pdf") },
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
      { brand: "fulling", label: "Catálogo Fulling Motor", url: pdf("19Fulling.pdf") },
      { brand: "yako", label: "Catálogo YAKO — Manual", url: pdf("20YAKOManual.pdf") },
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
      { brand: "hiwin", label: "Catálogo HIWIN — Servomotores", url: pdf("Servomotores.pdf") },
      { brand: "hiwin", label: "Catálogo HIWIN — Servomotores brochure (EN)", url: pdf("servomotoresbrochure-EN-(5918).pdf") },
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
      { brand: "rexroth", label: "Vario flow — Sistemas estructurales", url: "http://docs.lineartec.com.ar/docs/VarioFlow-sistemasestructurales.pdf" },
      { brand: "rexroth", label: "Sistemas transfer", url: pdf("18ASistemastransferTS4.pdf") },
      { brand: "rexroth", label: "Sistemas transfer PLUS", url: pdf("18SistemastransferTS2PLUS.pdf") },
    ],
  },
  {
    id: "cadenas-portacables", name: "Cadenas portacables", cats: ["portacables"], brands: ["fesma"],
    images: imgs(103, 105, 107, 109, 115),
    body: ["Especialmente diseñadas para equipamientos que poseen movimiento y trasladan algún tipo de cable o manguera.", "Su uso permite trasladarlos de manera segura y eficiente."],
    catalogs: [{ brand: "fesma", label: "Catálogo Fesma", url: pdf("22fesmacompressed.pdf") }],
  },
  {
    id: "rodamientos-antirretroceso", name: "Rodamientos antirretroceso", cats: ["rodamientos"], brands: ["cts"],
    images: imgs(117, 119, 121),
    body: [
      "Permiten el giro en un solo sentido entre su pista interior y exterior. Ideales para aplicar en cintas transportadoras inclinadas, escaleras mecánicas, reductores de velocidad y ventiladores industriales.",
      "Disponemos de un amplio y variado stock.",
      "Series UKCC-CSK-KK-US-AS-NSS-UF-NF-GF-NFR-GL-AL-GFRN",
    ],
    catalogs: [{ brand: "cts", label: "Catálogo CTS — Rodamientos antirretroceso", url: pdf("23AntirretrocesoCTS.pdf") }],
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
    catalogs: [{ brand: "ringfeder", label: "RINGFEDER — Ingresar al sitio web", url: "http://www.ringfeder.com/", web: true }],
  },
  {
    id: "bolillas-transportadoras", name: "Bolillas transportadoras", cats: ["bolillas"], brands: ["alwayse", "rexroth"],
    images: imgs(149, 151, 153, 155),
    body: ["Su diseño reduce enormemente la fricción y permite que grandes cargas puedan ser desplazadas con un esfuerzo mínimo multidireccional."],
    catalogs: [
      { brand: "alwayse", label: "Catálogo Alwayse", url: pdf("bolastransportadoras.pdf") },
      { brand: "rexroth", label: "Catálogo Bosch — Bolillas transportadoras", url: pdf("bolillas-transportadoras.pdf") },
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
      { brand: "imw", label: "Catálogo IMW W200", url: pdf("26aActuadorW200.pdf") },
      { brand: "imw", label: "Catálogo IMW W4", url: pdf("26bActuadorW4(8129).pdf") },
      { brand: "imw", label: "Catálogo IMW W1", url: pdf("26cActuadorW1.pdf") },
      { brand: "imw", label: "Catálogo IMW W2", url: pdf("26dActuadorW2.pdf") },
      { brand: "imw", label: "Catálogo IMW W100", url: pdf("26eActuadorW100.pdf") },
      { brand: "imw", label: "Catálogo IMW WB10", url: pdf("26fActuadorWB10.pdf") },
    ],
  },
  {
    id: "reglas-magneticas", name: "Reglas magnéticas", cats: ["reglas"], brands: ["hiwin"],
    images: imgs(169),
    body: ["Reglas magnéticas de medición lineal fabricadas bajo normas CE."],
    catalogs: [
      { brand: "hiwin", label: "Catálogo HIWIN — Reglas de medición", url: pdf("27ReglasMedicionHIWIN.pdf") },
      { brand: "hiwin", label: "Catálogo HEDSS — Encoders", url: pdf("EncodersHedss.pdf") },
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
