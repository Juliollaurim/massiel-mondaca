import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Mail, Clock, ArrowRight } from 'lucide-react';
import { CONTACT, WHATSAPP_NUMBER, SEO } from '../data/config';

interface FormData {
  name: string;
  phone: string;
  email: string;
  commune: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    commune: '',
    message: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const lines = [
      '¡Hola Atomic Cleaning! Me gustaría cotizar un servicio.',
      '',
      `👤 *Nombre:* ${form.name}`,
      `📞 *Teléfono:* ${form.phone}`,
      form.email ? `📧 *Email:* ${form.email}` : null,
      `📍 *Comuna:* ${form.commune}`,
      form.message ? `💬 *Mensaje:* ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <Helmet>
        <title>Contacto — {SEO.siteName}</title>
        <meta name="description" content="Contáctanos por WhatsApp o formulario para cotizar tu servicio de limpieza en Santiago. Respuesta rápida garantizada." />
        <meta property="og:title" content={`Contacto — ${SEO.siteName}`} />
      </Helmet>

      {/* Page header */}
      <section className="py-16 text-center" style={{ backgroundColor: '#fdf2f5' }}>
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a2e] mb-4">
            <span style={{ color: '#c2185b' }}>Contáctanos</span>
          </h1>
          <p className="text-gray-500 text-lg">
            Escríbenos y te respondemos en menos de 2 horas.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">

            {/* Form */}
            <div>
              <h2 className="text-2xl font-extrabold text-[#1a1a2e] mb-2">Envíanos un mensaje</h2>
              <p className="text-sm text-gray-500 mb-7">
                Completa el formulario y te abriremos WhatsApp con tus datos listos para enviar.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Nombre *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#c2185b] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Teléfono *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+56 9 XXXX XXXX"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#c2185b] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#c2185b] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="commune" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Comuna *
                  </label>
                  <input
                    id="commune"
                    name="commune"
                    type="text"
                    required
                    value={form.commune}
                    onChange={handleChange}
                    placeholder="Ej: Providencia, Las Condes..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#c2185b] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Cuéntanos qué necesitas..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#c2185b] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                  style={{ backgroundColor: '#c2185b' }}
                >
                  Enviar por WhatsApp
                  <ArrowRight size={16} />
                </button>

                <p className="text-xs text-center text-gray-400">
                  Al enviar, se abrirá WhatsApp con tu mensaje listo para confirmar.
                </p>
              </form>
            </div>

            {/* Contact info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-extrabold text-[#1a1a2e] mb-6">Información de contacto</h2>

              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola Atomic Cleaning, quiero cotizar un servicio de limpieza')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:shadow-md"
                style={{ backgroundColor: '#fdf2f5', border: '2px solid #fce4ec' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: '#c2185b' }}
                >
                  <svg width="24" height="24" viewBox="0 0 32 32" fill="white">
                    <path d="M16.002 2C8.28 2 2 8.28 2 16.002c0 2.462.648 4.874 1.88 7.002L2 30l7.19-1.858A13.94 13.94 0 0016.002 30C23.72 30 30 23.72 30 16.002 30 8.28 23.72 2 16.002 2zm0 25.454a11.42 11.42 0 01-5.83-1.602l-.418-.248-4.27 1.104 1.128-4.15-.272-.43A11.44 11.44 0 014.546 16c0-6.322 5.134-11.454 11.456-11.454S27.454 9.678 27.454 16 22.322 27.454 16.002 27.454zm6.288-8.578c-.344-.172-2.042-1.006-2.358-1.12-.316-.116-.546-.172-.776.172s-.89 1.12-1.092 1.35c-.2.23-.4.258-.744.086-.344-.172-1.454-.536-2.768-1.708-1.022-.91-1.712-2.036-1.912-2.38-.2-.344-.02-.53.15-.7.154-.154.344-.4.516-.6.172-.2.23-.344.344-.574.114-.23.058-.43-.028-.602-.086-.172-.776-1.876-1.064-2.57-.28-.674-.566-.582-.776-.594l-.66-.012a1.266 1.266 0 00-.918.43c-.316.344-1.204 1.176-1.204 2.868s1.232 3.328 1.404 3.558c.172.23 2.424 3.698 5.874 5.188.822.354 1.462.566 1.962.724.824.262 1.574.226 2.168.138.66-.1 2.042-.836 2.33-1.642.286-.806.286-1.498.2-1.642-.086-.144-.316-.23-.66-.4z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-[#1a1a2e]">WhatsApp directo</p>
                  <p className="text-sm text-gray-500">{CONTACT.phone} — respuesta rápida</p>
                </div>
              </a>

              {/* Contact details */}
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: '#fce4ec' }}>
                    <Mail size={18} style={{ color: '#c2185b' }} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Email</p>
                    <a href={`mailto:${CONTACT.email}`} className="text-sm text-gray-500 hover:text-[#c2185b] transition-colors">
                      {CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: '#fce4ec' }}>
                    <MapPin size={18} style={{ color: '#c2185b' }} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Cobertura</p>
                    <p className="text-sm text-gray-500">{CONTACT.commune}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: '#fce4ec' }}>
                    <Clock size={18} style={{ color: '#c2185b' }} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-0.5">Horario de atención</p>
                    <p className="text-sm text-gray-500">{CONTACT.hours.weekdays}</p>
                    <p className="text-sm text-gray-500">{CONTACT.hours.saturday}</p>
                    <p className="text-sm text-gray-500">{CONTACT.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
