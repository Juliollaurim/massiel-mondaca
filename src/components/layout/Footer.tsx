import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Clock, Mail } from 'lucide-react';
import { CONTACT, WHATSAPP_URL } from '../../data/config';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#c2185b' }}>
                <Sparkles size={18} className="text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-tight">
                Atomic <span style={{ color: '#c2185b' }}>Cleaning</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Limpieza y organización premium a domicilio en Santiago, Chile. Profesionales capacitados, productos de primera línea y atención personalizada.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 px-4 py-2.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#c2185b' }}
            >
              Cotizar por WhatsApp
            </a>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-4">Navegación</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/servicios', label: 'Servicios' },
                { to: '/precios', label: 'Precios' },
                { to: '/sobre-nosotros', label: 'Nosotros' },
                { to: '/testimonios', label: 'Testimonios' },
                { to: '/contacto', label: 'Contacto' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: '#c2185b' }} />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="mt-0.5 shrink-0" style={{ color: '#c2185b' }} />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={15} className="mt-0.5 shrink-0" style={{ color: '#c2185b' }} />
                <div>
                  <p>{CONTACT.hours.weekdays}</p>
                  <p>{CONTACT.hours.saturday}</p>
                  <p>{CONTACT.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-center text-xs text-gray-500">
          © {year} Atomic Cleaning. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
