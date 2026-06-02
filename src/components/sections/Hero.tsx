import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from '../../data/config';

const highlights = [
  'Profesionales capacitados',
  'Productos premium',
  'Coordinación por WhatsApp',
];

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#fdf2f5] via-white to-[#fdf2f5] overflow-hidden">
      {/* Decorative blobs */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: '#c2185b' }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: '#c2185b' }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div>
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 text-white"
              style={{ backgroundColor: '#c2185b' }}
            >
              Santiago, Chile
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-[#1a1a2e] mb-6">
              Tu hogar,{' '}
              <span style={{ color: '#c2185b' }}>impecablemente</span>{' '}
              limpio y organizado
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
              Servicio profesional de limpieza y organización a domicilio. Nos adaptamos a tu rutina para que llegues a un espacio siempre perfecto.
            </p>

            <ul className="space-y-2 mb-10">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-gray-700 text-sm font-medium">
                  <CheckCircle2 size={18} style={{ color: '#c2185b' }} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white shadow-md transition-all hover:opacity-90 hover:shadow-lg active:scale-95"
                style={{ backgroundColor: '#c2185b' }}
              >
                Cotizar por WhatsApp
                <ArrowRight size={18} />
              </a>
              <Link
                to="/servicios"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold border-2 transition-all hover:bg-pink-50"
                style={{ borderColor: '#c2185b', color: '#c2185b' }}
              >
                Ver servicios
              </Link>
            </div>
          </div>

          {/* Right: image placeholder */}
          <div className="relative hidden lg:block">
            <div
              className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}
            >
              {/* Replace with <img src="/src/assets/hero.jpg" alt="Profesional de Atomic Cleaning en acción" loading="lazy" /> */}
              <div className="text-center p-8">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#c2185b' }}
                >
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <p className="text-[#c2185b] font-semibold text-sm">Reemplaza con tu foto del equipo</p>
                <p className="text-gray-400 text-xs mt-1">/src/assets/hero.jpg</p>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-5 py-3.5 flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: `hsl(${330 + i * 15}, 70%, ${45 + i * 5}%)` }}
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-[#1a1a2e]">+100 clientes</p>
                <p className="text-xs text-gray-500">en Santiago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
