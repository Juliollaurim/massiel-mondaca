export interface Testimonial {
  id: string;
  name: string;
  commune: string;
  stars: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Carolina M.',
    commune: 'Providencia',
    stars: 5,
    text: '¡Increíble servicio! Mi departamento quedó impecable, mejor que cuando lo recibí nuevo. Las chicas son súper profesionales, puntuales y muy detallistas. Sin duda lo contrataré mensualmente.',
  },
  {
    id: '2',
    name: 'Rodrigo T.',
    commune: 'Las Condes',
    stars: 5,
    text: 'Llevamos 6 meses con el plan semanal y la verdad es que ha cambiado nuestra calidad de vida. La coordinación por WhatsApp es súper fácil y siempre cumplen el horario. Muy recomendados.',
  },
  {
    id: '3',
    name: 'Valentina S.',
    commune: 'Ñuñoa',
    stars: 5,
    text: 'Los contraté para una limpieza post-mudanza y el resultado fue espectacular. Entregaron el departamento listo en tiempo récord y con una atención personalizada que se agradece mucho.',
  },
  {
    id: '4',
    name: 'Andrés P.',
    commune: 'La Reina',
    stars: 5,
    text: 'Mi oficina nunca había estado tan limpia. El protocolo que usan es muy profesional y respetan totalmente los espacios de trabajo. Los recomiendo 100% para empresas.',
  },
  {
    id: '5',
    name: 'Daniela F.',
    commune: 'Vitacura',
    stars: 5,
    text: 'Lo que más valoro es la confianza. Dejar acceso a tu casa a alguien es un tema, pero con Atomic Cleaning me sentí tranquila desde el primer día. Excelente trabajo siempre.',
  },
];
