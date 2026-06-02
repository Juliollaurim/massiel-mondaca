// ============================================================
// ARCHIVO DE CONFIGURACIÓN PRINCIPAL — edita aquí tus datos
// ============================================================

export const WHATSAPP_NUMBER = '56979688257';
export const WHATSAPP_MESSAGE = 'Hola Atomic Cleaning, quiero cotizar un servicio de limpieza';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const CONTACT = {
  email: 'contacto@atomicleaning.cl',       // <-- Reemplaza con tu email real
  phone: '+56 9 7968 8257',
  address: 'Santiago, Chile',
  commune: 'Providencia, Las Condes, Ñuñoa y comunas cercanas',
  hours: {
    weekdays: 'Lunes a Viernes: 8:00 – 19:00',
    saturday: 'Sábado: 9:00 – 14:00',
    sunday: 'Domingo: Cerrado',
  },
};

export const SEO = {
  siteName: 'Atomic Cleaning',
  defaultTitle: 'Atomic Cleaning — Limpieza y Organización Premium en Santiago',
  defaultDescription:
    'Servicio profesional de limpieza y organización a domicilio en Santiago, Chile. Hogares y oficinas impecables. Cotiza por WhatsApp.',
  defaultKeywords:
    'limpieza a domicilio Santiago, servicio de aseo profesional Chile, limpieza de oficinas Chile, organización de hogar, limpieza profunda Santiago',
};
