import type { Lang } from './perfil';

export const textos = {
  es: {
    nav: { promocar: 'Profesional', proyectos: 'Proyectos', trayectoria: 'Trayectoria', formacion: 'Formación', sobremi: 'Sobre mí', contacto: 'Contacto' },
    tema: { light: 'Claro', dark: 'Oscuro', system: 'Sistema' },
    preguntar: 'Pregunta a Diego 24/7',
    saltar: 'Saltar al contenido',
    demo: { probar: 'Probar aquí', cerrar: 'Cerrar la demo', abrir: 'Abrir en su sitio', grande: 'Pantalla completa', padres: 'Panel de padres', peque: 'Pantalla del peque' },
    selector: { titulo: 'Ir a', promocar: 'Profesional', sobremi: 'Sobre mí', apps: 'Mis apps', juegos: 'Mis juegos', todo: 'Todo' },
    guia: {
      hola: '¡Hola! Soy Diego 24/7. Pregúntame lo que quieras: lo sé todo de mí 😄', sub: 'Agente de IA de Diego', abrir: 'Abrir el chat con Diego 24/7', cerrar: 'Cerrar el chat', ampliar: 'Ampliar el chat', reducir: 'Reducir el chat',
      frases: {
        promocar: '17 años en la misma empresa. Oficio… y fidelidad.',
        proyectos: 'Productos de verdad, publicados. Echa un vistazo.',
        trayectoria: '¿De VBA a los agentes de IA? Pulsa una barra.',
        formacion: 'Un máster en el bolsillo, otro en marcha y todavía toco el bajo.',
        contacto: '¿Hablamos? Para eso estoy 24/7.',
      },
    },


    eco: {
      saludo: 'Pregúntame lo que quieras: lo sé todo de mí 😄 Mi trabajo en promoCAR, mis proyectos, mi formación…',
      placeholder: 'Pregúntame lo que quieras…',
      enviar: 'Enviar',
      sugerencias: ['¿Qué haces en promoCAR?', '¿Qué es BandManager.io?', '¿Qué has conseguido con Línea Mágica?', '¿Lo has hecho todo tú solo?', '¿Cómo contacto contigo?'],
      pensando: 'Diego 24/7 está escribiendo…',
      tocar: 'Tocar a Diego 24/7',
      error: '¡Ups! Se me ha cruzado un cable. Prueba otra vez o habla con el Diego de verdad por LinkedIn.',
      limite: '¡Cuánta curiosidad! Yo sigo aquí, pero para algo en serio, el Diego de verdad responde por LinkedIn.',
      aviso: 'Soy el agente de IA de Diego: respondo solo con los datos publicados en esta web, sin salir de tu navegador.',
    },
    promocar: { titulo: 'promoCAR (Kantar Insights)', sub: '18 años convirtiendo datos de automoción en decisiones. De programador de VBA a Head of Data & AI.', solucion: 'Qué hice', modulos: 'Módulos de la plataforma', casos: 'Casos' },
    proyectos: { titulo: 'Proyectos propios', sub: 'Hechos por una sola persona dirigiendo agentes de IA. En producción.', problema: 'El problema', solucion: 'Qué construí', resultado: 'Resultado', visitar: 'Visitar', repo: 'Código en GitHub', vivo: { titulo: 'En vivo', portales: 'portales', peques: 'peques', tiktok: 'en TikTok', instagram: 'en Instagram' }, lab: 'Laboratorio de apps con IA', labSub: 'Ideas que pasaron de una tarde a estar publicadas.', vistazo: 'De un vistazo: todo lo que he construido. Toca una tarjeta y bajas directo a ella.' },
    trayectoria: { titulo: 'Trayectoria', sub: 'De programador de VBA a Head of Data & AI: una barra por año, cada vez más alta. Pulsa una.', anos: (n: number) => (n === 1 ? '1 año' : `${n} años`) },
    formacion: { titulo: 'Formación y competencias', idiomas: 'Idiomas', aficiones: 'Fuera del teclado' },
    sobremi: { titulo: 'Sobre mí', fuera: 'Más allá del código', ampliar: 'Toca una foto para verla grande', cerrar: 'Cerrar', anterior: 'Anterior', siguiente: 'Siguiente' },
    contacto: { titulo: 'Contacto', sub: 'Si quieres comentar algo de lo que has visto, me encuentras en LinkedIn.', email: 'Email', linkedin: 'LinkedIn' },
    personal: { rol: 'Analista, desarrollador, creador de contenido, marketing digital', intro: 'Detrás de Línea Mágica estoy yo solo: la idea, el código, el diseño y el marketing los hago yo, con agentes de IA como equipo. Esto es todo lo que he construido por mi cuenta.', ver: 'Ver los proyectos', completo: 'Esto es lo que construyo por mi cuenta. Mi trabajo profesional y mi trayectoria están en mi portfolio completo.', botonCompleto: 'Ver el portfolio completo' },
    pie: 'Hecho a mano con React, Tailwind y Claude Code. Diseño Espectro, el de BandManager.',
  },
  en: {
    nav: { promocar: 'Professional', proyectos: 'Projects', trayectoria: 'Career', formacion: 'Education', sobremi: 'About me', contacto: 'Contact' },
    tema: { light: 'Light', dark: 'Dark', system: 'System' },
    preguntar: 'Ask Diego 24/7',
    saltar: 'Skip to content',
    demo: { probar: 'Try it here', cerrar: 'Close the demo', abrir: 'Open on its site', grande: 'Full screen', padres: 'Parents’ panel', peque: 'Child’s screen' },
    selector: { titulo: 'Go to', promocar: 'Professional', sobremi: 'About me', apps: 'My apps', juegos: 'My games', todo: 'All' },
    guia: {
      hola: "Hi! I'm Diego 24/7. Ask me anything: I know everything about myself 😄", sub: "Diego's AI agent", abrir: 'Open the chat with Diego 24/7', cerrar: 'Close the chat', ampliar: 'Expand the chat', reducir: 'Shrink the chat',
      frases: {
        promocar: '17 years at one company. That takes craft… and loyalty.',
        proyectos: 'Real products, live. Have a look.',
        trayectoria: 'From VBA to AI agents? Tap a bar.',
        formacion: "One master's done, another underway, and I still play bass.",
        contacto: "Shall we talk? That's what I'm here 24/7 for.",
      },
    },


    eco: {
      saludo: "Ask me anything: I know everything about myself 😄 My work at promoCAR, my projects, my education…",
      placeholder: 'Ask me anything…',
      enviar: 'Send',
      sugerencias: ['What do you do at promoCAR?', 'What is BandManager.io?', 'What have you achieved with Línea Mágica?', 'Did you build all of this on your own?', 'How can I reach you?'],
      pensando: 'Diego 24/7 is typing…',
      tocar: 'Poke Diego 24/7',
      error: "Oops! A wire got crossed. Try again or message the real Diego on LinkedIn.",
      limite: 'So much curiosity! I am still here, but for anything serious, the real Diego replies on LinkedIn.',
      aviso: "I'm Diego's AI agent: I answer only from the data published on this site, without leaving your browser.",
    },
    promocar: { titulo: 'promoCAR (Kantar Insights)', sub: '18 years turning automotive data into decisions. From VBA developer to Head of Data & AI.', solucion: 'What I did', modulos: 'Platform modules', casos: 'Cases' },
    proyectos: { titulo: 'Personal projects', sub: 'Built by one person directing AI agents. Running in production.', problema: 'The problem', solucion: 'What I built', resultado: 'Outcome', visitar: 'Visit', repo: 'Code on GitHub', vivo: { titulo: 'Live now', portales: 'portals', peques: 'children', tiktok: 'on TikTok', instagram: 'on Instagram' }, lab: 'AI apps lab', labSub: 'Ideas that went from an afternoon to published.', vistazo: "At a glance: everything I've built. Tap a card to jump straight to it." },
    trayectoria: { titulo: 'Career', sub: 'From VBA developer to Head of Data & AI: one bar per year, each one taller. Tap one.', anos: (n: number) => (n === 1 ? '1 year' : `${n} years`) },
    formacion: { titulo: 'Education and skills', idiomas: 'Languages', aficiones: 'Away from the keyboard' },
    sobremi: { titulo: 'About me', fuera: 'Beyond the code', ampliar: 'Tap a photo to see it bigger', cerrar: 'Close', anterior: 'Previous', siguiente: 'Next' },
    contacto: { titulo: 'Contact', sub: "If you'd like to talk about anything you've seen here, you'll find me on LinkedIn.", email: 'Email', linkedin: 'LinkedIn' },
    personal: { rol: 'Analyst, developer, content creator, digital marketing', intro: 'Behind Línea Mágica there is only me: the idea, the code, the design and the marketing are all mine, with AI agents as my team. This is everything I have built on my own.', ver: 'See the projects', completo: 'This is what I build on my own. My professional work and my career are on my full portfolio.', botonCompleto: 'See the full portfolio' },
    pie: 'Handmade with React, Tailwind and Claude Code. Espectro design, borrowed from BandManager.',
  },
} satisfies Record<Lang, unknown>;

export type Textos = (typeof textos)['es'];
