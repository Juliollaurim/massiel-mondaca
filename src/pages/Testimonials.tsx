import { Helmet } from 'react-helmet-async';
import { Star } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import CtaBanner from '../components/sections/CtaBanner';
import { SEO } from '../data/config';

export default function Testimonials() {
  return (
    <>
      <Helmet>
        <title>Testimonios — {SEO.siteName}</title>
        <meta name="description" content="Lee las opiniones de nuestros clientes en Santiago. Más de 100 hogares y oficinas confían en Atomic Cleaning." />
        <meta property="og:title" content={`Testimonios — ${SEO.siteName}`} />
      </Helmet>

      {/* Page header */}
      <section className="py-16 text-center" style={{ backgroundColor: '#fdf2f5' }}>
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a2e] mb-4">
            Lo que dicen nuestros <span style={{ color: '#c2185b' }}>clientes</span>
          </h1>
          <p className="text-gray-500 text-lg">
            La mejor carta de presentación es la experiencia real de quienes ya confían en nosotros.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-6 text-center">
          {[
            { value: '+100', label: 'Clientes activos' },
            { value: '5★', label: 'Calificación promedio' },
            { value: '100%', label: 'Satisfacción garantizada' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-extrabold" style={{ color: '#c2185b' }}>{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* All testimonials */}
      <section className="py-20" style={{ backgroundColor: '#f8fafc' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={16} fill="#c2185b" stroke="none" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic flex-1 mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                    style={{ backgroundColor: '#c2185b' }}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#1a1a2e] text-sm">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.commune}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
