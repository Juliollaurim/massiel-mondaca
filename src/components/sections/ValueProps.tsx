import { UserCheck, Star, Clock4, MessageCircle } from 'lucide-react';

const values = [
  {
    icon: UserCheck,
    title: 'Profesionales capacitados',
    description: 'Nuestro equipo está entrenado con protocolos estrictos de limpieza y organización, garantizando resultados consistentes en cada visita.',
  },
  {
    icon: Star,
    title: 'Productos premium',
    description: 'Usamos productos de primera línea, seguros para tu familia, mascotas y el medioambiente, con máxima efectividad en cada superficie.',
  },
  {
    icon: Clock4,
    title: 'Puntualidad garantizada',
    description: 'Respetamos tu tiempo. Llegamos en el horario acordado y cumplimos cada tarea sin que tengas que preocuparte de nada.',
  },
  {
    icon: MessageCircle,
    title: 'Coordinación por WhatsApp',
    description: 'Todo a un mensaje de distancia. Agenda, modifica o pregunta por WhatsApp. Sin formularios complejos ni llamadas interminables.',
  },
];

export default function ValueProps() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] mb-4">
            ¿Por qué elegir <span style={{ color: '#c2185b' }}>Atomic Cleaning</span>?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Somos más que un servicio de limpieza. Somos tu aliado para tener un espacio en el que realmente quieras estar.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-pink-200 hover:shadow-md transition-all bg-white"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors"
                style={{ backgroundColor: '#fce4ec' }}
              >
                <Icon size={24} style={{ color: '#c2185b' }} />
              </div>
              <h3 className="font-bold text-[#1a1a2e] mb-2 text-base">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
