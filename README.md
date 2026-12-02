# Trucha Andina — Landing (Angular 21 + Tailwind CSS v4)

```bash
npm install
npm start        # http://localhost:4200
npm run build
npx ng test --watch=false
```

## Marca (Manual de Identidad v1.0)
- Colores en `src/styles.css` (`@theme`): `frambuesa #A52A56`, `sol #DF7E38`, `rio #329864`. Neutros `ink` y `crema` son supuestos (el manual no los define).
- Fuentes: Quicksand (cuerpo) y Burgundia (acento, una sola palabra por título → clase `.acento`). Burgundia es de uso personal y no está en Google Fonts; se usa Fraunces como sustituto. Para cambiarla, define `@font-face 'Burgundia'` y quita Fraunces de `index.html`.
- Logo y patrón: SVG vectoriales recortados del manual en `public/images/`.

## Editar contenido
- Textos, productos y precios: `src/app/components/home.ts` (busca `TODO`).
- WhatsApp / Instagram / ciudad: `src/app/components/contact.ts`.
- Imágenes: `public/images/*.webp`.
