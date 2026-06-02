# Atomic Cleaning — Sitio Web

Sitio web profesional para **Atomic Cleaning**, empresa de limpieza y organización premium a domicilio en Santiago, Chile.

## Stack

- React 18 + Vite + TypeScript
- Tailwind CSS v4
- react-router-dom (SPA)
- lucide-react (iconos)
- react-helmet-async (SEO)

---

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

---

## Dónde editar los datos principales

Todo está centralizado en `/src/data/` — nunca necesitas tocar los componentes para actualizar contenido.

### Número de WhatsApp y contacto
**Archivo:** `src/data/config.ts`

```ts
export const WHATSAPP_NUMBER = '56912345678'; // <- Cambia este número
export const CONTACT = {
  email: 'contacto@atomicleaning.cl',  // <- Tu email real
  phone: '+56 9 1234 5678',            // <- Tu teléfono real
};
```

### Servicios
**Archivo:** `src/data/services.ts`
- Edita el array `services` para modificar o agregar servicios
- Cada servicio tiene: `title`, `shortDescription`, `longDescription`, `includes[]`

### Precios
**Archivo:** `src/data/pricing.ts`
- Edita el campo `price` en cada plan (marcado con `// [EDITAR]`)
- Modifica los ítems incluidos en cada plan con `includes[]`

### Testimonios
**Archivo:** `src/data/testimonials.ts`
- Agrega o edita el array `testimonials`
- Campos: `name`, `commune`, `stars`, `text`

---

## Cómo agregar fotos

Ver instrucciones en `src/assets/README.md`

---

## Despliegue en Vercel

1. Sube el proyecto a GitHub
2. Ve a [vercel.com](https://vercel.com) → "New Project" → importa tu repo
3. Framework preset: **Vite** (se detecta automáticamente)
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy — el archivo `vercel.json` ya maneja el routing SPA

---

## Estructura del proyecto

```
src/
├── assets/          # Fotos del sitio (ver README.md dentro)
├── components/
│   ├── layout/      # Header, Footer, WhatsAppButton
│   └── sections/    # Hero, ValueProps, ServicesGrid, etc.
├── data/            # <- EDITA AQUÍ los textos y datos
│   ├── config.ts    # WhatsApp, email, horarios
│   ├── services.ts  # Lista de servicios
│   ├── pricing.ts   # Planes y precios
│   └── testimonials.ts
└── pages/           # Una página por ruta
```
