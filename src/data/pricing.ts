// ============================================================
// PRECIOS EN CLP — Actualiza los montos según tu tarifa real
// Los valores marcados con [EDITAR] son placeholders
// ============================================================

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;       // [EDITAR] precio referencial en CLP
  priceNote: string;
  featured: boolean;
  includes: string[];
  cta: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'puntual',
    name: 'Puntual',
    subtitle: 'Para una limpieza específica',
    price: 'Desde $35.000',  // [EDITAR]
    priceNote: 'por visita',
    featured: false,
    includes: [
      'Limpieza general del hogar',
      'Cocina y baños',
      'Aspirado y trapeado de pisos',
      'Limpieza de superficies',
      'Duración aprox. 3 horas',
      'Coordinación por WhatsApp',
    ],
    cta: 'Cotizar ahora',
  },
  {
    id: 'mantencion',
    name: 'Mantención Semanal',
    subtitle: 'Para hogares siempre impecables',
    price: 'Desde $28.000',  // [EDITAR]
    priceNote: 'por visita / plan semanal',
    featured: true,
    includes: [
      'Todo lo del plan Puntual',
      'Descuento por frecuencia',
      'Mismo profesional asignado',
      'Horario fijo personalizado',
      'Visitas semanales o quincenales',
      'Reportes de cada visita',
      'Prioridad en reagendamiento',
    ],
    cta: 'El más popular',
  },
  {
    id: 'premium',
    name: 'Profundo Premium',
    subtitle: 'Limpieza exhaustiva de principio a fin',
    price: 'Desde $65.000',  // [EDITAR]
    priceNote: 'por servicio completo',
    featured: false,
    includes: [
      'Limpieza profunda completa',
      'Cristales por dentro y fuera',
      'Interiores de muebles y alacenas',
      'Electrodomésticos a fondo',
      'Paredes y rodapiés',
      'Duración aprox. 6-8 horas',
      'Dos profesionales incluidos',
    ],
    cta: 'Cotizar ahora',
  },
];

export const pricingDisclaimer =
  'Los valores son referenciales según tamaño del hogar y requerimientos específicos. El precio final se confirma por WhatsApp antes de la visita.';
