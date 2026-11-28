# Emiliano Quiroga — Portfolio

Portfolio profesional desarrollado con Vite, JavaScript vanilla y Tailwind CSS v3 compilado mediante PostCSS.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y desarrollo

```bash
npm install
npm run dev
```

Vite informa la dirección local al iniciar (por defecto, `http://localhost:5173`).

## Build de producción

```bash
npm run build
```

Los archivos listos para publicar se generan en `dist/`.

## Formulario de contacto

El formulario valida los campos en el navegador, filtra bots con un campo trampa y solo muestra el mensaje de éxito cuando el endpoint responde OK. **Sin endpoint configurado no envía nada**: avisa que el formulario no está conectado, para no perder consultas. Para recibir mensajes reales, copiá `.env.example` a `.env.local` y definí `VITE_FORM_ENDPOINT` con la URL de un endpoint compatible con Formspree. Reiniciá Vite después de modificar variables de entorno.

## Datos y recursos para reemplazar

- **WhatsApp:** configurado con `5493876664145`.
- **Email:** configurado con `emiquiroga098.dev@gmail.com`.
- **Foto:** `public/emiliano-quiroga.webp` (720×1280, WebP, 79 kB), recortada con `object-fit: cover`. Si cambiás la imagen, actualizá `width`, `height` y el `alt` en `index.html`.
- **Proyectos:** los dos casos (ATLAS y Neto.) son conceptos propios en desarrollo, presentados como tales. Cuando existan trabajos reales o publicados, reemplazar nombres, descripciones y artes de vista previa.
- **Testimonios:** no hay en el sitio; no agregar sin testimonios reales con nombre y empresa.
- **Precios:** el sitio no publica precios “desde”.
- **Redes sociales:** la sección de contacto enlaza GitHub (`github.com/emilianoq098`). LinkedIn no está enlazado; si se quiere sumar, agregar un ítem más en `.contact-links`.
- **SEO social:** `public/og-image.jpg` ya existe, en 1200×630. Si se publica bajo un dominio propio, descomentar el bloque del `<head>` y reemplazar `TU-DOMINIO` en `canonical`, `og:url` y `og:image` (las tres URLs deben ser absolutas).
- **Datos estructurados:** `index.html` incluye JSON-LD de tipo `Person`, `Service` y `FAQPage` (nombre, rol, email, GitHub, servicios, zona y las preguntas frecuentes). No incluye precios, reseñas ni testimonios: no agregarlos sin datos reales. Si cambiás una respuesta del FAQ, actualizá también el `FAQPage` del JSON-LD.
- **Proceso y FAQ:** los textos están en `index.html`, uno por paso en `#proceso` y uno por `<details>` en `#preguntas`. Si cambia tu forma de trabajar, editalos ahí.
- **robots.txt:** `public/robots.txt` permite indexar todo. Falta descomentar la línea `Sitemap:` cuando exista dominio, y generar el `sitemap.xml` con la URL absoluta.
- **Analítica:** no hay ninguna integrada todavía (el sitio no usa cookies).

## Stack

- Vite
- JavaScript ES modules sin frameworks
- Tailwind CSS v3 + PostCSS + Autoprefixer
- Google Fonts: Bricolage Grotesque, Inter y JetBrains Mono
