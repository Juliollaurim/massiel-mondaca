import { ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from '../../data/config';

export default function CtaBanner() {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #c2185b 0%, #9c1148 100%)' }}
    >
      {/* Decorative circle */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10 bg-white"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10 bg-white"
        aria-hidden="true"
      />

      <div className="relative max-w-3xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
          ¿Listo para un espacio impecable?
        </h2>
        <p className="text-lg opacity-90 mb-8">
          Cotiza en minutos por WhatsApp. Sin compromisos, sin letra chica.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white rounded-full font-bold text-base shadow-lg transition-all hover:shadow-xl hover:scale-105 active:scale-95"
          style={{ color: '#c2185b' }}
        >
          Escribirnos por WhatsApp
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}
