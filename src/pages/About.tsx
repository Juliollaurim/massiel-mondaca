import { Helmet } from 'react-helmet-async';
import { ShieldCheck, Heart, Award, Users } from 'lucide-react';
import CtaBanner from '../components/sections/CtaBanner';
import { SEO } from '../data/config';

const values = [
  {
    icon: ShieldCheck,
    title: 'Confianza',
    description: 'Cada profesional pasa por un proceso de selección riguroso. Tu seguridad y la de tu familia son nuestra prioridad.',
  },
  {
    icon: Heart,
    title: 'Cuidado',
    description: 'Tratamos tu espacio como si fuera nuestro. Atención al detalle en cada rincón, sin importar el tamaño del trabajo.',
  },
  {
    icon: Award,
    title: 'Excelencia',
    description: 'Usamos protocolos de limpieza de estándar profesional y productos de primera línea para resultados que se notan.',
  },
  {
    icon: Users,
    title: 'Equipo',
    description: 'Somos un equipo comprometido, capacitado constantemente y orgulloso del trabajo que realiza en cada hogar.',
  },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>Sobre Nosotros — {SEO.siteName}</title>
        <meta name="description" content="Conoce el equipo detrás de Atomic Cleaning: profesionales de limpieza y organización premium en Santiago, Chile." />
        <meta property="og:title" content={`Sobre Nosotros — ${SEO.siteName}`} />
      </Helmet>

      {/* Page header */}
      <section className="py-16 text-center" style={{ backgroundColor: '#fdf2f5' }}>
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a2e] mb-4">
            Sobre <span style={{ color: '#c2185b' }}>nosotros</span>
          </h1>
          <p className="text-gray-500 text-lg">
            El equipo que convierte espacios ordinarios en hogares extraordinarios.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            {/* Image placeholder */}
            <div
              className="rounded-3xl overflow-hidden aspect-square flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}
            >
              {/* Replace with <img src="/src/assets/team.jpg" alt="Equipo Atomic Cleaning" loading="lazy" /> */}
              <div className="text-center p-6">
                <p className="text-[#c2185b] font-semibold text-sm">Foto del equipo aquí</p>
                <p className="text-gray-400 text-xs mt-1">/src/assets/team.jpg</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-[#1a1a2e] mb-4">
                Nuestra historia
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Atomic Cleaning nació de una idea simple: que tener un hogar impecable no debería ser complicado. Nos cansamos de ver personas perder su tiempo libre en tareas de limpieza que podían delegar en profesionales confiables.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Fundados en Santiago, Chile, nos especializamos en limpieza y organización premium a domicilio, tanto para hogares como para oficinas. Cada servicio está diseñado con protocolos detallados y ejecutado con los mejores productos del mercado.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Hoy somos el aliado de más de 100 familias y empresas en Santiago que confían en nosotros para tener siempre su espacio al mejor nivel.
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="rounded-3xl p-10 text-center mb-16" style={{ backgroundColor: '#fdf2f5' }}>
            <h2 className="text-2xl font-extrabold text-[#1a1a2e] mb-4">Nuestra misión</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              "Devolver tiempo y tranquilidad a las personas entregando espacios impecables, con un servicio profesional, confiable y adaptado a cada estilo de vida."
            </p>
          </div>

          {/* Values */}
          <div>
            <h2 className="text-2xl font-extrabold text-[#1a1a2e] mb-8 text-center">
              Nuestros valores
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {values.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4 items-start bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#fce4ec' }}
                  >
                    <Icon size={22} style={{ color: '#c2185b' }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1a2e] mb-1">{title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
