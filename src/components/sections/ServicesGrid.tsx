import { Link } from 'react-router-dom';
import { Sparkles, Layers, Sun, CalendarCheck, Building2, PackageOpen, ArrowRight } from 'lucide-react';
import { services } from '../../data/services';

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Sparkles,
  Layers,
  Sun,
  CalendarCheck,
  Building2,
  PackageOpen,
};

export default function ServicesGrid() {
  return (
    <section className="py-20" style={{ backgroundColor: '#f8fafc' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] mb-4">
            Nuestros <span style={{ color: '#c2185b' }}>servicios</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Desde una limpieza puntual hasta planes de mantención regulares. Tenemos lo que tu hogar u oficina necesita.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Sparkles;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-pink-200 hover:shadow-md transition-all group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#fce4ec' }}
                >
                  <Icon size={22} style={{ color: '#c2185b' }} />
                </div>
                <h3 className="font-bold text-[#1a1a2e] mb-2">{service.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{service.shortDescription}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold border-2 transition-all hover:bg-pink-50"
            style={{ borderColor: '#c2185b', color: '#c2185b' }}
          >
            Ver todos los servicios
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
