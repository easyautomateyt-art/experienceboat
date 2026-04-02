# ExperienceBoat — Rediseño Web

## Proyecto

Rediseño completo de [experienceboat.es](https://experienceboat.es/), web de alquiler de barcos en España. El objetivo es mantener el mismo contenido pero mejorar visualmente la página y optimizar el SEO.

## Stack Técnico

- **Framework:** Next.js 14+ (App Router, Server Components por defecto)
- **Estilos:** Tailwind CSS v3
- **Animaciones:** Framer Motion (solo en Client Components)
- **Iconos:** Lucide React o Phosphor Icons (nunca emojis)
- **Fuentes:** Google Fonts vía `next/font`
- **SEO:** Metadata API de Next.js + Schema.org (JSON-LD)
- **Imágenes:** `next/image` con optimización automática

## Identidad Visual

### Colores

```
Primary (Gold/Amber):   #FFC675
Navy Blue:              #102D5E
Black:                  #000000
White:                  #FFFFFF
Dark Gray (body text):  #333333
Light Gray (bg):        #FAFAFA
```

### Tipografía

- **Encabezados principales:** Prompt (sans-serif, bold)
- **Accentos/subtítulos elegantes:** Playfair Display SC (serif)
- **Cuerpo de texto:** Plus Jakarta Sans
- **Títulos condensados:** Barlow Condensed

### Estilo Visual

- Diseño premium náutico: marino + dorado
- Cards con `rounded-[10px]`
- Divisores decorativos dorados (4px, `#FFC675`)
- Botones con `rounded-[24px]`
- Imágenes de fondo con overlay semitransparente oscuro
- Hover effects sutiles en elementos interactivos

## Skills de Diseño Activos

Este proyecto tiene instalados los siguientes skills de diseño (`.agents/skills/`):

- **`design-taste-frontend`** — Skill principal: layout, tipografía, colores, spacing, motion (DESIGN_VARIANCE: 8, MOTION_INTENSITY: 6, VISUAL_DENSITY: 4)
- **`redesign-existing-projects`** — Para auditar y mejorar el diseño existente
- **`high-end-visual-design`** — Soft UI premium
- **`minimalist-ui`** — UI limpia con buen espacio
- **`full-output-enforcement`** — Siempre generar código completo sin truncar

**Usar estos skills al generar componentes UI.** Nunca generar interfaces genéricas o "slop".

## Estructura de la Página (basada en el sitio actual)

```
/
├── Header (nav sticky, logo, CTA "Reservar")
├── Hero (imagen hero full-width, título, subtítulo, CTA)
├── Características (4 iconos + descripción: ¿por qué elegirnos?)
├── Servicios / Flota (cards de barcos con foto, nombre, descripción, precio, CTA)
├── Experiencias (sección de tipos de experiencias disponibles)
├── Testimonios / Reseñas
├── Contacto (formulario + datos: tel, email, ubicación)
└── Footer (links, redes sociales, aviso legal)
```

## Reglas de Desarrollo

### General
- Idioma de la web: **Español**
- Siempre usar `min-h-[100dvh]` para hero sections, nunca `h-screen`
- Layouts con `max-w-[1400px] mx-auto` o `max-w-7xl`
- Grid CSS sobre flexbox con porcentajes
- Verificar `package.json` antes de importar cualquier librería de terceros

### SEO
- Cada página debe tener `metadata` con `title`, `description`, `keywords`, `openGraph`
- Usar Schema.org `LocalBusiness` + `BoatRental` (JSON-LD) en la home
- URLs semánticas en español
- Imágenes siempre con `alt` descriptivo
- Headings jerárquicos (un solo `h1` por página)
- Core Web Vitals: LCP < 2.5s, CLS < 0.1

### Componentes
- Server Components por defecto
- Extraer a `'use client'` solo cuando haya interactividad (Framer Motion, formularios, estado)
- No emojis en ningún lugar del código o contenido

## Referencia de la Web Actual

- **URL:** https://experienceboat.es/
- **CMS actual:** WordPress + Elementor
- **Objetivo:** Replicar el contenido, superar el diseño
