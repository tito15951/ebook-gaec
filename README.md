# Cursos Titularidad — E-book

Nueva versión Angular de la **Guía de adaptación al entorno clínico**.

## Objetivo

Presentar capítulos, lecciones, video, audio, imágenes, texto y actividades dentro de un lector digital unificado y adaptable a computador, tableta y celular.

## Desarrollo

```bash
npm install
npm start
```

La aplicación estará disponible en `http://localhost:4200/`.

## Contenido editorial

Los contenidos actuales se encuentran en `src/app/content`. Cada capítulo o lección puede seguir utilizando la propiedad `text`, o adoptar gradualmente `contentBlocks` para intercalar títulos, texto, llamados e imágenes:

```ts
contentBlocks: [
  { type: 'heading', content: 'Título de sección' },
  { type: 'text', content: '<p>Texto del contenido.</p>' },
  {
    type: 'image',
    src: 'assets/images/capitulo/imagen.jpg',
    alt: 'Descripción accesible',
    caption: 'Pie de imagen'
  },
  { type: 'callout', content: '<strong>Idea clave:</strong> contenido destacado.' }
]
```

Si `src` se deja vacío, el lector muestra un espacio reservado para incorporar la imagen posteriormente.
