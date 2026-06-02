import { Helmet } from 'react-helmet-async';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { pricingPlans, pricingDisclaimer } from '../data/pricing';
import CtaBanner from '../components/sections/CtaBanner';
import { SEO, WHATSAPP_URL } from '../data/config';

export default function Pricing() {
  return (
    <>
      <Helmet>
        <title>Precios — {SEO.siteName}</title>
        <meta name="description" content="Planes de limpieza desde $35.000 CLP. Servicio puntual, mantención semanal y limpieza profunda premium. Cotización final por WhatsApp." />
        <meta property="og:title" content={`Precios — ${SEO.siteName}`} />
      </Helmet>

      {/* Page header */}
      <section className="py-16 text-center" style={{ backgroundColor: '#fdf2f5' }}>
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a2e] mb-4">
            Planes y <span style={{ color: '#c2185b' }}>precios</span>
          </h1>
          <p className="text-gray-500 text-lg">
            Valores transparentes y sin sorpresas. El precio final se confirma por WhatsApp según el tamaño de tu espacio.
          </p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6 items-stretch">
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-8 border-2 flex flex-col transition-shadow hover:shadow-xl ${
                  plan.featured
                    ? 'border-[#c2185b] shadow-lg'
                    : 'border-gray-100 shadow-sm'
                }`}
              >
                {plan.featured && (
                  <span
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold text-white whitespace-nowrap"
                    style={{ backgroundColor: '#c2185b' }}
                  >
                    Más popular
                  </span>
                )}

                <div className="mb-6">
                  <h2 className="text-xl font-extrabold text-[#1a1a2e] mb-1">{plan.name}</h2>
                  <p className="text-sm text-gray-500 mb-5">{plan.subtitle}</p>
                  <div>
                    <span
                      className="text-3xl font-extrabold"
                      style={{ color: plan.featured ? '#c2185b' : '#1a1a2e' }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-sm text-gray-400 ml-1.5">{plan.priceNote}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0"
                        style={{ color: '#c2185b' }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full py-3 rounded-full font-semibold text-sm transition-all hover:opacity-90 active:scale-95 ${
                    plan.featured
                      ? 'text-white shadow-md'
                      : 'border-2'
                  }`}
                  style={
                    plan.featured
                      ? { backgroundColor: '#c2185b' }
                      : { borderColor: '#c2185b', color: '#c2185b' }
                  }
                >
                  {plan.cta}
                  <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-gray-400 max-w-2xl mx-auto">
            ⚠️ {pricingDisclaimer}
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
