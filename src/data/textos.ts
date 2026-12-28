import type { Lang } from './perfil';

export const textos = {
  es: {
    nav: { promocar: 'promoCAR', proyectos: 'Proyectos', trayectoria: 'Trayectoria', formacion: 'Formación', contacto: 'Contacto' },
    tema: { light: 'Claro', dark: 'Oscuro', system: 'Sistema' },
    sonido: { si: '♪ Sí', no: '♪ No', titulo: 'Sonido al descargar el CV' },
    preguntar: 'Pregúntale a Eco',
    demo: { probar: 'Probar aquí', cerrar: 'Cerrar la demo', abrir: 'Abrir en su sitio', grande: 'Pantalla completa' },
    selector: { titulo: 'Ir a', promocar: 'promoCAR', apps: 'Mis apps', juegos: 'Mis juegos', todo: 'Todo' },
    lente: { titulo: '¿Vienes por…?', todo: 'Todo', paraTi: 'Para ti', copiar: 'Copiar el enlace de esta vista', copiado: '¡Enlace copiado!' },
    onda: 'Toca la onda o pasa el puntero por ella',
    guia: {
      hola: '¡Hola! Soy Eco. Pregúntame lo que quieras sobre Diego.', sub: 'Asistente del portfolio', abrir: 'Abrir el chat con Eco', cerrar: 'Cerrar el chat',
      frases: {
        promocar: '17 años en la misma empresa. Eso es oficio… y fidelidad.',
        proyectos: 'Productos de verdad, publicados. Echa un vistazo.',
        trayectoria: '¿Del VBA a los agentes de IA? Pulsa una barra.',
        formacion: 'Un máster en el bolsillo, otro en marcha y aún le da al bajo.',
        contacto: '¿Hablamos? Yo ya estoy afinado.',
      },
    },

    escribeme: 'Escríbeme',
    eco: {
      saludo: '¡Hola! Soy Eco, el murciélago de BandManager. Pregúntame lo que quieras sobre Diego: proyectos, experiencia, formación…',
      placeholder: 'Pregúntale a Eco sobre Diego',
      enviar: 'Enviar',
      sugerencias: ['¿Qué hace BandManager?', '¿Qué ha hecho en promoCAR?', '¿Cómo usa la IA con seguridad?'],
      pensando: 'Eco está afinando la respuesta…',
      tocar: 'Tocar a Eco',
      error: '¡Ups! A Eco se le ha desafinado la guitarra un momento. Prueba otra vez o escribe a Diego por LinkedIn.',
      limite: '¡Cuánta curiosidad! Eco se toma un respiro; Diego responde encantado por LinkedIn.',
      aviso: 'Eco responde solo con los datos publicados en esta web, sin IA y sin salir de tu navegador.',
    },
    promocar: { titulo: 'promoCAR (Kantar Insights)', sub: '17 años convirtiendo datos de automoción en decisiones. De programador de VBA a Head of Data & AI.', solucion: 'Qué hice', modulos: 'Módulos de la plataforma', casos: 'Tres casos' },
    proyectos: { titulo: 'Proyectos propios', sub: 'Construidos de principio a fin, en producción.', problema: 'El problema', solucion: 'Qué construí', resultado: 'Resultado', visitar: 'Visitar', lab: 'Laboratorio de apps con IA', labSub: 'Ideas que pasaron de una tarde a estar publicadas.' },
    trayectoria: { titulo: 'Trayectoria', sub: 'De programador de VBA a Head of Data & AI: una barra por año, cada vez más alta. Pulsa una.', anos: (n: number) => (n === 1 ? '1 año' : `${n} años`) },
    formacion: { titulo: 'Formación y competencias', idiomas: 'Idiomas', aficiones: 'Fuera del teclado' },
    contacto: { titulo: '¿Hablamos?', sub: 'Si te encaja lo que has visto, escríbeme. Contesto en persona, sin agentes de por medio.', email: 'Email', linkedin: 'LinkedIn' },
    pie: 'Hecho a mano con React, Tailwind y Claude Code. Diseño Espectro, el de BandManager.',
  },
  en: {
    nav: { promocar: 'promoCAR', proyectos: 'Projects', trayectoria: 'Career', formacion: 'Education', contacto: 'Contact' },
    tema: { light: 'Light', dark: 'Dark', system: 'System' },
    sonido: { si: '♪ On', no: '♪ Off', titulo: 'Sound when downloading the CV' },
    preguntar: 'Ask Eco',
    demo: { probar: 'Try it here', cerrar: 'Close the demo', abrir: 'Open on its site', grande: 'Full screen' },
    selector: { titulo: 'Go to', promocar: 'promoCAR', apps: 'My apps', juegos: 'My games', todo: 'All' },
    lente: { titulo: 'Here for…?', todo: 'Everything', paraTi: 'For you', copiar: 'Copy the link to this view', copiado: 'Link copied!' },
    onda: 'Tap the wave, or hover over it',
    guia: {
      hola: "Hi! I'm Eco. Ask me anything about Diego.", sub: 'Portfolio assistant', abrir: 'Open the chat with Eco', cerrar: 'Close the chat',
      frases: {
        promocar: '17 years at one company. That takes craft… and loyalty.',
        proyectos: 'Real products, live. Have a look.',
        trayectoria: 'From VBA to AI agents? Tap a bar.',
        formacion: "One master's done, another underway, and he still plays bass.",
        contacto: "Shall we talk? I'm already tuned.",
      },
    },

    escribeme: 'Get in touch',
    eco: {
      saludo: "Hi! I'm Eco, BandManager's bat. Ask me anything about Diego: projects, experience, education…",
      placeholder: 'Ask Eco about Diego',
      enviar: 'Send',
      sugerencias: ['What does BandManager do?', 'What has he built at promoCAR?', 'How does he use AI safely?'],
      pensando: 'Eco is tuning the answer…',
      tocar: 'Poke Eco',
      error: "Oops! Eco's guitar went out of tune for a second. Try again or message Diego on LinkedIn.",
      limite: 'So much curiosity! Eco is taking a breather; Diego will happily answer on LinkedIn.',
      aviso: 'Eco answers only from the data published on this site, with no AI and nothing leaving your browser.',
    },
    promocar: { titulo: 'promoCAR (Kantar Insights)', sub: '17 years turning automotive data into decisions. From VBA developer to Head of Data & AI.', solucion: 'What I did', modulos: 'Platform modules', casos: 'Three cases' },
    proyectos: { titulo: 'Personal projects', sub: 'Built end to end, running in production.', problema: 'The problem', solucion: 'What I built', resultado: 'Outcome', visitar: 'Visit', lab: 'AI apps lab', labSub: 'Ideas that went from an afternoon to published.' },
    trayectoria: { titulo: 'Career', sub: 'From VBA developer to Head of Data & AI: one bar per year, each one taller. Tap one.', anos: (n: number) => (n === 1 ? '1 year' : `${n} years`) },
    formacion: { titulo: 'Education and skills', idiomas: 'Languages', aficiones: 'Away from the keyboard' },
    contacto: { titulo: "Let's talk", sub: 'If what you saw fits, drop me a line. I reply myself, no agents in between.', email: 'Email', linkedin: 'LinkedIn' },
    pie: 'Handmade with React, Tailwind and Claude Code. Espectro design, borrowed from BandManager.',
  },
} satisfies Record<Lang, unknown>;

export type Textos = (typeof textos)['es'];
