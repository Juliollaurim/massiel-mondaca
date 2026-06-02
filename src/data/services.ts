export interface Service {
  id: string;
  icon: string; // lucide-react icon name
  title: string;
  shortDescription: string;
  longDescription: string;
  includes: string[];
}

export const services: Service[] = [
  {
    id: 'limpieza-profunda',
    icon: 'Sparkles',
    title: 'Limpieza Profunda de Hogar',
    shortDescription: 'Limpieza exhaustiva de cada rincón de tu hogar, desde techos hasta pisos.',
    longDescription:
      'Nuestro servicio de limpieza profunda abarca cada espacio de tu hogar con protocolos detallados y productos de primera línea. Ideal para una limpieza semestral o cuando necesitas un reset completo.',
    includes: [
      'Aspirado y trapeado de todos los pisos',
      'Limpieza de cocina incluyendo electrodomésticos',
      'Desinfección de baños completos',
      'Limpieza de ventanas por dentro',
      'Sacudido y limpieza de muebles y superficies',
      'Limpieza de marcos de puertas y ventanas',
      'Eliminación de telarañas',
      'Limpieza de zócalos y rodapiés',
    ],
  },
  {
    id: 'organizacion-armarios',
    icon: 'Layers',
    title: 'Organización de Armarios',
    shortDescription: 'Transforma tus espacios de almacenamiento en zonas funcionales y ordenadas.',
    longDescription:
      'Analizamos tu espacio, ropa y necesidades para crear un sistema de organización personalizado que te haga la vida más fácil cada día.',
    includes: [
      'Evaluación y diagnóstico del espacio',
      'Clasificación y organización de prendas',
      'Sistema de categorías personalizado',
      'Optimización del espacio disponible',
      'Guía de mantenimiento del orden',
      'Donación coordinada de artículos en desuso',
    ],
  },
  {
    id: 'limpieza-cristales',
    icon: 'Sun',
    title: 'Limpieza de Cristales',
    shortDescription: 'Ventanas y vidrios sin manchas, brillantes por dentro y por fuera.',
    longDescription:
      'Usamos técnicas y productos especializados para dejar tus cristales completamente transparentes, mejorando la luminosidad de tu espacio.',
    includes: [
      'Limpieza interior y exterior de ventanas',
      'Limpieza de marcos y perfiles',
      'Remoción de manchas difíciles y sarro',
      'Tratamiento anti-vaho',
      'Puertas de vidrio y espejos',
    ],
  },
  {
    id: 'mantención-semanal',
    icon: 'CalendarCheck',
    title: 'Mantención Semanal',
    shortDescription: 'Mantén tu hogar siempre impecable con visitas regulares programadas.',
    longDescription:
      'Un plan de mantención regular que se adapta a tu rutina. Con visitas semanales o quincenales, tu hogar siempre estará listo para recibir visitas.',
    includes: [
      'Limpieza general de todas las habitaciones',
      'Cocina y baños desinfectados',
      'Aspirado y trapeado de pisos',
      'Limpieza de superficies y muebles',
      'Vaciado de papeleros',
      'Coordinación flexible de horario por WhatsApp',
    ],
  },
  {
    id: 'limpieza-oficinas',
    icon: 'Building2',
    title: 'Limpieza de Oficinas',
    shortDescription: 'Ambientes de trabajo limpios y profesionales para mayor productividad.',
    longDescription:
      'Entendemos que una oficina limpia impacta directamente en la productividad y la imagen de tu empresa. Ofrecemos servicios flexibles que no interrumpen tu jornada laboral.',
    includes: [
      'Limpieza de escritorios y superficies de trabajo',
      'Desinfección de equipos de oficina',
      'Baños y áreas comunes',
      'Cocina o kitchenette',
      'Pisos y alfombras',
      'Servicio fuera del horario laboral disponible',
      'Protocolo de confidencialidad',
    ],
  },
  {
    id: 'post-mudanza',
    icon: 'PackageOpen',
    title: 'Limpieza Post-Mudanza',
    shortDescription: 'Entrega o recibe tu nuevo hogar en condiciones impecables.',
    longDescription:
      'Ya sea que estés entregando tu antigua propiedad o recibiendo una nueva, nos encargamos de que quede en perfectas condiciones con una limpieza exhaustiva de entrega.',
    includes: [
      'Limpieza profunda de todos los espacios',
      'Limpieza de interiores de clósets y alacenas',
      'Cocina y baños a fondo',
      'Limpieza de paredes y techos',
      'Remoción de manchas y residuos',
      'Certificado de entrega disponible',
    ],
  },
];
