import { waLink } from "@/lib/site";

export type ServiceIcon =
  | "rent"
  | "tag"
  | "wrench"
  | "car"
  | "breaker"
  | "trowel"
  | "generator"
  | "vibrator"
  | "laser"
  | "tools";

export type MachineType =
  | "screed"
  | "trowel"
  | "trowel-double"
  | "generator"
  | "breaker"
  | "vibrator"
  | "compactor";

export const services: {
  index: string;
  title: string;
  short: string;
  description: string;
  bullets: string[];
  href: string;
  linkLabel: string;
  icon: ServiceIcon;
}[] = [
  {
    index: "01",
    title: "Renta de equipo ligero",
    short: "Listo para tu obra",
    description:
      "Allanadoras, reglas láser, rompedoras, vibradores y generadores con entrega inmediata y capacitación básica de uso.",
    bullets: ["Renta por día, semana o mes", "Depósito reembolsable"],
    href: "/#renta",
    linkLabel: "Ver tarifas",
    icon: "rent",
  },
  {
    index: "02",
    title: "Venta de equipo usado",
    short: "Revisado y garantizado",
    description:
      "Unidades con servicio completo, pruebas de funcionamiento y 30 días de garantía en motor y transmisión.",
    bullets: ["Inventario rotativo", "Precios competitivos"],
    href: "/#venta",
    linkLabel: "Ver inventario",
    icon: "tag",
  },
  {
    index: "03",
    title: "Reparación especializada",
    short: "Taller propio",
    description:
      "Diagnóstico, refacciones y reparación de allanadoras, rompedoras, generadores, vibradores y reglas láser.",
    bullets: ["Todas las marcas", "Pruebas antes de entregar"],
    href: "/#reparacion",
    linkLabel: "Ver especialidades",
    icon: "wrench",
  },
  {
    index: "04",
    title: "Mecánica rápida",
    short: "Para tu auto",
    description:
      "Mantenimiento preventivo y correcciones del día a día, con explicación clara y cotización antes de intervenir.",
    bullets: ["Atención con cita", "Diagnóstico directo"],
    href: "/#mecanica",
    linkLabel: "Agendar servicio",
    icon: "car",
  },
];

export const rentals: {
  name: string;
  note: string;
  day: string;
  week: string;
  month: string;
  highlight?: string;
  icon: ServiceIcon;
  message: string;
}[] = [
  {
    name: 'Allanadora Sencilla 36"',
    note: "Motor Honda GX",
    day: "$500",
    week: "$2,500",
    month: "$7,500",
    icon: "trowel",
    message: 'Quiero rentar la Allanadora Sencilla 36"',
  },
  {
    name: 'Allanadora Doble 72" / 92"',
    note: "Ideal para naves industriales",
    day: "$1,200",
    week: "$6,000",
    month: "$18,000",
    icon: "trowel",
    message: "Quiero rentar la Allanadora Doble",
  },
  {
    name: "Regla Láser TOPP SCREED TS6050",
    note: "La más pedida para pisos grandes",
    day: "$2,800",
    week: "$14,000",
    month: "$38,000",
    highlight: "Más rentada",
    icon: "laser",
    message: "Quiero rentar la Regla Láser TOPP SCREED TS6050",
  },
  {
    name: "Rompedora eléctrica / gasolina",
    note: "Demolición ligera y trabajos de concreto",
    day: "$450",
    week: "$2,200",
    month: "$6,500",
    icon: "breaker",
    message: "Quiero rentar una Rompedora",
  },
  {
    name: "Vibrador a gasolina + chicote",
    note: "Para colados sin burbujas",
    day: "$350",
    week: "$1,800",
    month: "$5,000",
    icon: "vibrator",
    message: "Quiero rentar un Vibrador a gasolina",
  },
  {
    name: "Generador 5.5 – 10 kW",
    note: "Energía para tu obra o respaldo",
    day: "$600",
    week: "$3,000",
    month: "$9,000",
    icon: "generator",
    message: "Quiero rentar un Generador",
  },
];

export const rentalIncludes = [
  {
    title: "Capacitación incluida",
    text: "Te explicamos el uso seguro del equipo al entregarlo.",
  },
  {
    title: "Depósito reembolsable",
    text: "Se devuelve al regresar el equipo en condiciones.",
  },
  {
    title: "Renta mensual",
    text: "Pregunta por el descuento en rentas de mes completo.",
  },
];

export const usedEquipment: {
  name: string;
  condition: string;
  badge: string;
  description: string;
  specs: string[];
  price: string;
  machine: MachineType;
  message: string;
}[] = [
  {
    name: "TOPP SCREED TS6050",
    condition: "Semi-nuevo",
    badge: "Disponible",
    description:
      "Regla láser 2022, 180 horas de uso. Servicio recién hecho y láser calibrado. Lista para trabajar.",
    specs: ["Año 2022", "180 hrs", "Láser calibrado"],
    price: "$285,000",
    machine: "screed",
    message: "Me interesa la TOPP SCREED TS6050 usada",
  },
  {
    name: 'Allanadora Doble 92"',
    condition: "Usada certificada",
    badge: "Disponible",
    description:
      "Motor Honda GX690, aspas nuevas y embrague revisado. Ideal para superficies grandes y naves industriales.",
    specs: ["Honda GX690", "Aspas nuevas", "Embrague revisado"],
    price: "$145,000",
    machine: "trowel-double",
    message: "Me interesa la Allanadora Doble 92 usada",
  },
  {
    name: 'Allanadora Sencilla 36"',
    condition: "Usada certificada",
    badge: "Disponible",
    description:
      "Motor Honda GX270 en excelente estado. Perfecta para casas, banquetas y pisos medianos.",
    specs: ["Honda GX270", "Excelente estado", "Servicio completo"],
    price: "$38,500",
    machine: "trowel",
    message: "Me interesa la Allanadora Sencilla 36 usada",
  },
];

export const repairs: {
  title: string;
  icon: ServiceIcon;
  symptoms: string[];
}[] = [
  {
    title: "Rompedoras",
    icon: "breaker",
    symptoms: ["No golpea", "Fuga de aceite", "Carbones y pistón"],
  },
  {
    title: "Allanadoras sencillas y dobles",
    icon: "trowel",
    symptoms: ["Embrague y caja", "Aspas desgastadas", "Motor que no arranca"],
  },
  {
    title: "Generadores",
    icon: "generator",
    symptoms: ["No genera voltaje", "Regulador AVR", "Carburador"],
  },
  {
    title: "Vibradores",
    icon: "vibrator",
    symptoms: ["Chicote dañado", "Cabezal", "Baleros y motor Honda"],
  },
  {
    title: "TOPP SCREED TS6050",
    icon: "laser",
    symptoms: ["Calibración láser", "Sistema hidráulico", "Electrónica"],
  },
  {
    title: "Más equipo",
    icon: "tools",
    symptoms: ["Cortadoras", "Apisonadoras", "Revolvedoras y bombas"],
  },
];

export const autoServices = [
  "Cambio de aceite y filtros",
  "Frenos y suspensión",
  "Afinación y mantenimiento",
  "Diagnóstico de fallas",
  "Revisión antes de viaje",
  "Pre-verificación",
];

export const processSteps = [
  {
    step: "01",
    title: "Cuéntanos la falla",
    text: "Escríbenos por WhatsApp con una foto o video de tu equipo o auto.",
  },
  {
    step: "02",
    title: "Diagnosticamos",
    text: "Revisamos la unidad y te explicamos qué está pasando, sin tecnicismos.",
  },
  {
    step: "03",
    title: "Cotizamos",
    text: "Recibes el alcance y el precio antes de autorizar cualquier trabajo.",
  },
  {
    step: "04",
    title: "Entregamos probado",
    text: "Probamos el equipo o vehículo y coordinamos la entrega contigo.",
  },
];

export const gallery = [
  {
    src: "/images/site-anro.webp",
    alt: "Equipo de construcción y obra en Monterrey",
    kicker: "En obra",
    title: "Equipo que trabaja donde se necesita",
    className: "gallery__item--wide",
  },
  {
    src: "/images/taller-mecanica.webp",
    alt: "Mecánico trabajando en el motor de un auto en taller",
    kicker: "En taller",
    title: "Revisión y servicio mecánico",
    className: "gallery__item--tall",
  },
  {
    src: "/images/herramienta-anro.webp",
    alt: "Herramientas de taller ordenadas",
    kicker: "Herramienta",
    title: "Lo necesario para cada reparación",
    className: "gallery__item--small",
  },
  {
    src: "/images/motor-anro.webp",
    alt: "Detalle de motor y banda de transmisión",
    kicker: "Motor",
    title: "Pruebas antes de entregar",
    className: "gallery__item--small",
  },
];

export const faqs = [
  {
    question: "¿Rentan equipo fuera de Monterrey?",
    answer:
      "Sí. Enviamos a todo México. El costo y el tiempo de traslado dependen del destino y del equipo; escríbenos por WhatsApp y te cotizamos.",
  },
  {
    question: "¿Qué incluye la renta?",
    answer:
      "Incluye entrega coordinada, capacitación básica de uso y depósito reembolsable. Los precios son en MXN + IVA y no incluyen traslado fuera de Monterrey.",
  },
  {
    question: "¿El equipo usado tiene garantía?",
    answer:
      "Sí. Cada equipo pasa por servicio completo y pruebas de funcionamiento. Ofrecemos 30 días de garantía en motor y transmisión.",
  },
  {
    question: "¿Reparan equipo de otras marcas?",
    answer:
      "Sí. Trabajamos allanadoras, rompedoras, generadores, vibradores, reglas láser y más. Primero revisamos y te damos diagnóstico y cotización.",
  },
  {
    question: "¿También atienden autos?",
    answer:
      "Sí. Damos mantenimiento preventivo y mecánica correctiva para autos y vehículos de trabajo. Agenda por WhatsApp y mándanos foto o video de la falla.",
  },
  {
    question: "¿Cómo pido una cotización?",
    answer:
      "Escríbenos por WhatsApp o usa el formulario de la página. Dinos qué servicio necesitas, el equipo o auto y una breve descripción; te respondemos en minutos dentro del horario de atención.",
  },
  {
    question: "¿Cuánto tarda una reparación?",
    answer:
      "Depende de la falla y de la disponibilidad de refacciones. Después del diagnóstico te damos un tiempo estimado y una cotización antes de intervenir.",
  },
  {
    question: "¿Dónde están ubicados?",
    answer:
      "En Monterrey, N.L. Coordinamos por WhatsApp la entrega de equipo y la recepción de reparaciones para que no des vueltas.",
  },
];

export const quoteMessages = {
  general: waLink("Hola AnroServicios, quiero cotizar."),
  video: waLink("Hola AnroServicios, les mando video de la falla de mi máquina."),
  auto: waLink("Hola AnroServicios, quiero agendar un diagnóstico para mi auto."),
  used: waLink("Hola AnroServicios, ¿qué equipo usado tienen disponible esta semana?"),
};
