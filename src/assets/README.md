# Assets — Guía de imágenes

Coloca tus fotos en esta carpeta con los nombres indicados:

| Archivo | Dónde se usa | Tamaño sugerido | Descripción |
|---------|-------------|-----------------|-------------|
| `hero.jpg` | Sección Hero (página de inicio) | 800×600 px | Foto del equipo trabajando o un hogar limpio y luminoso |
| `team.jpg` | Página "Sobre nosotros" | 600×600 px | Foto grupal del equipo Atomic Cleaning |

## Cómo usarlas en los componentes

Una vez que agregues las imágenes, reemplaza los bloques placeholder en:

- `src/components/sections/Hero.tsx` — busca el comentario `Replace with <img src="/src/assets/hero.jpg" ...`
- `src/pages/About.tsx` — busca el comentario `Replace with <img src="/src/assets/team.jpg" ...`

Ejemplo:
```tsx
<img
  src="/src/assets/hero.jpg"
  alt="Profesional de Atomic Cleaning en acción"
  loading="lazy"
  className="w-full h-full object-cover"
/>
```
