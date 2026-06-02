const galleryImages = [
  {
    src: 'https://res.cloudinary.com/dywvkkqs4/image/upload/v1780426466/WhatsApp_Image_2026-06-02_at_2.52.17_PM_1_uz7oaw.webp',
    alt: 'Trabajo de limpieza profesional - Atomic Cleaning',
  },
  {
    src: 'https://res.cloudinary.com/dywvkkqs4/image/upload/v1780426480/WhatsApp_Image_2026-06-02_at_2.52.17_PM_2_sxz3f3.webp',
    alt: 'Organización de espacios - Atomic Cleaning',
  },
  {
    src: 'https://res.cloudinary.com/dywvkkqs4/image/upload/v1780426500/WhatsApp_Image_2026-06-02_at_2.52.17_PM_3_oetszw.webp',
    alt: 'Limpieza de hogar profesional - Atomic Cleaning',
  },
  {
    src: 'https://res.cloudinary.com/dywvkkqs4/image/upload/v1780426503/WhatsApp_Image_2026-06-02_at_2.52.17_PM_4_mkegol.webp',
    alt: 'Resultado de limpieza profunda - Atomic Cleaning',
  },
  {
    src: 'https://res.cloudinary.com/dywvkkqs4/image/upload/v1780426526/WhatsApp_Image_2026-06-02_at_2.52.18_PM_htyxtu.webp',
    alt: 'Servicio de aseo premium - Atomic Cleaning',
  },
  {
    src: 'https://res.cloudinary.com/dywvkkqs4/image/upload/v1780426530/WhatsApp_Image_2026-06-02_at_2.52.18_PM_1_smhm0w.webp',
    alt: 'Limpieza y organización a domicilio - Atomic Cleaning',
  },
];

export default function Gallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] mb-4">
            Nuestros <span style={{ color: '#c2185b' }}>trabajos</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Cada espacio que tocamos queda impecable. Aquí algunos de nuestros resultados reales.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden aspect-square shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
