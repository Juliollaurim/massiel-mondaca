import { Helmet } from 'react-helmet-async';
import { Sparkles, Layers, Sun, CalendarCheck, Building2, PackageOpen, CheckCircle2 } from 'lucide-react';
import { services } from '../data/services';
import CtaBanner from '../components/sections/CtaBanner';
import { SEO } from '../data/config';

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Sparkles, Layers, Sun, CalendarCheck, Building2, PackageOpen,
};

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Servicios — {SEO.siteName}</title>
        <meta name="description" content="Conoce todos nuestros servicios de limpieza y organización profesional en Santiago: limpieza profunda, mantención semanal, oficinas, post-mudanza y más." />
        <meta property="og:title" content={`Servicios — ${SEO.siteName}`} />
      </Helmet>

      {/* Page header */}
      <section className="py-16 text-center" style={{ backgroundColor: '#fdf2f5' }}>
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a2e] mb-4">
            Nuestros <span style={{ color: '#c2185b' }}>servicios</span>
          </h1>
          <p className="text-gray-500 text-lg">
            Cada servicio está diseñado con protocolos detallados para garantizar resultados que superen tus expectativas.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Sparkles;
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.id}
                className={`flex flex-col lg:flex-row gap-10 items-start lg:items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Icon block */}
                <div className="shrink-0">
                  <div
                    className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: '#fce4ec' }}
                  >
                    <Icon size={40} style={{ color: '#c2185b' }} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h2 className="text-2xl font-extrabold text-[#1a1a2e] mb-2">{service.title}</h2>
                  <p className="text-gray-600 mb-5 leading-relaxed">{service.longDescription}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {service.includes.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: '#c2185b' }} />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
