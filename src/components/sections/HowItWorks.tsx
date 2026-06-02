import { MessageSquare, CalendarCheck, Sparkles } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Escríbenos por WhatsApp',
    description: 'Cuéntanos qué necesitas: tipo de servicio, tamaño del espacio y cualquier detalle especial. Sin formularios, sin esperas.',
  },
  {
    number: '02',
    icon: CalendarCheck,
    title: 'Coordinamos día y hora',
    description: 'Te proponemos horarios disponibles que se adapten a tu rutina. Confirmamos en minutos y te asignamos a tu profesional.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Dejamos tu espacio impecable',
    description: 'Llegamos puntual, trabajamos con protocolo y cuidado, y te entregamos un espacio que te va a encantar. Así de simple.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] mb-4">
            ¿Cómo <span style={{ color: '#c2185b' }}>funciona</span>?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Tres pasos simples para tener el espacio que mereces.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden sm:block absolute top-10 left-1/6 right-1/6 h-0.5 opacity-20"
            style={{ backgroundColor: '#c2185b' }}
            aria-hidden="true"
          />

          {steps.map(({ number, icon: Icon, title, description }) => (
            <div key={number} className="relative text-center">
              <div className="relative inline-flex">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-sm"
                  style={{ backgroundColor: '#fce4ec' }}
                >
                  <Icon size={32} style={{ color: '#c2185b' }} />
                </div>
                <span
                  className="absolute -top-2 -right-2 w-7 h-7 rounded-full text-xs font-extrabold text-white flex items-center justify-center"
                  style={{ backgroundColor: '#c2185b' }}
                >
                  {number.replace('0', '')}
                </span>
              </div>
              <h3 className="font-bold text-[#1a1a2e] text-lg mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
