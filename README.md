# Portfolio · Diego de la Calle Berzal

Portfolio bilingüe (ES/EN) con **Eco**, un asistente que responde preguntas sobre mi trayectoria y proyectos usando solo los datos de esta web. Eco funciona **en el propio navegador**: sin claves de API, sin servidor y sin coste, así que nunca falla por un servicio externo.

- **Stack:** React 19, Vite, Tailwind CSS v4, TypeScript. Eco es lógica local (`respuestaLocal` en `src/lib/ecoCore.ts`) que busca en `src/data/perfil.ts`.
- **Diseño:** sistema «Espectro» de BandManager: cero bordes, color por sección, tema claro/oscuro/sistema.
- **Una sola fuente de verdad:** `src/data/perfil.ts`. La web y la ficha de Eco salen de ahí, así nunca se contradicen.

## Cómo responde Eco

- Busca la pregunta del visitante en bloques construidos desde la propia ficha (`perfil.ts`): proyectos, trayectoria, formación, competencias, laboratorio y contacto. Sin encaje, devuelve el resumen y los temas que sí puede contar.
- No sale ningún dato que no esté ya publicado en la web, y ninguna clave vive en el repo ni en el navegador porque no hay ninguna.

## Desarrollo
```bash
npm install
npm test                              # tests de ecoCore
npm run build
```

## Despliegue en Vercel

1. Importa el repo en Vercel (framework: Vite, sin cambiar nada más). No necesita variables de entorno.
2. Si cambias el script inline de `index.html`, recalcula su hash en la CSP de `vercel.json`.
3. Si el subdominio no es `diegodelacalle.vercel.app`, actualiza `canonical`, `og:url`, `og:image` y el JSON-LD de `index.html`.


## Actualización de diciembre de 2026

- Proyectos al día: BandManager, Línea Mágica y el Estilista IA para barberías como proyectos principales, con cifras verificadas.
- Laboratorio con sus enlaces reales (Google Play, demos en producción y repos).
