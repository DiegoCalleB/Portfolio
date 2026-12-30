/**
 * Única fuente de verdad del portfolio. La web y Eco leen de aquí, así nunca se contradicen.
 * Regla: solo datos verificados del CV. Nada de teléfono ni datos familiares (la web es pública).
 */
import { IMG_CUEVA, IMG_DRAWRACE, IMG_HECHO, IMG_PERO, IMG_REST } from './imagenes';
import { IMG_LINEA } from './imagenLinea';
import { LOGO_ARMARIO, LOGO_BANDMANAGER, LOGO_COACH, LOGO_LINEA, LOGO_MUEBLES, LOGO_MYMONEY, LOGO_SCROLL, ICONO_SIXSEVEN } from './logos';
import { IMG_BARBERIA } from './imagenBarberia';
import { FOTO_ESTUDIO, FOTO_PIANO, FOTO_CASUAL, FOTO_SILUETA, FOTO_BERNABEU, FOTO_MAZAS } from './fotosFuera';
import { TRAY_THC, TRAY_ARRITMIA, TRAY_LIMANDO, TRAY_VALLEKAS, TRAY_CIERRE, TRAY_THC_G, TRAY_ARRITMIA_G, TRAY_LIMANDO_G, TRAY_VALLEKAS_G, TRAY_CIERRE_G } from './trayectoria';
import { POSTER_BAJO } from './videoPosters';

export type Lang = 'es' | 'en';
type T = Record<Lang, string>;

export const contacto = {
  nombre: 'Diego de la Calle Berzal',
  linkedin: 'https://www.linkedin.com/in/diego-de-la-calle-berzal/',
  ciudad: { es: 'Madrid, España', en: 'Madrid, Spain' } as T,
};

export const hero = {
  cargo: { es: 'Head of Data & AI · Agentes de IA y full stack', en: 'Head of Data & AI · AI agents & full stack' } as T,
  titular: {
    es: '18 años automatizando negocio real. Ahora, con agentes de IA.',
    en: '18 years automating real business. Now, with AI agents.',
  } as T,
  bajada: {
    es: 'Lidero Data & AI en promoCAR (Kantar Insights), donde sigo programando. Todo lo demás que ves en esta página lo he construido yo solo, con agentes de IA como equipo: diseño, código, textos y publicación.',
    en: 'I lead Data & AI at promoCAR (Kantar Insights), where I still code. Everything else on this page I built on my own, with AI agents as my team: design, code, copy and shipping.',
  } as T,
  destacado: { es: 'con agentes de IA.', en: 'with AI agents.' } as T,
};

export const contadores: { valor: number; mas?: boolean; etiqueta: T }[] = [
  { valor: 17, etiqueta: { es: 'años en promoCAR', en: 'years at promoCAR' } },
  { valor: 20, mas: true, etiqueta: { es: 'mercados de mystery shopping', en: 'mystery-shopping markets' } },
  { valor: 8, etiqueta: { es: 'proyectos propios en producción', en: 'personal projects in production' } },
];

/** Cinta de tecnologías: solo las que aparecen en el CV. */
export const ticker = ['Python', 'TypeScript', 'React', 'Next.js', 'Node.js', 'FastAPI', 'pandas', 'SQL Server', 'PostgreSQL', 'Supabase', 'pgvector', 'Gemini', 'Claude', 'OpenAI', 'Replicate', 'ElevenLabs', 'Azure Content Understanding', 'Power BI', 'Claude Code', 'Vercel', 'Railway', 'Playwright', 'Vitest', 'GitHub Actions', 'Stripe'];

/** promoCAR: el alcance de la responsabilidad técnica. Sin cifras ni nombres de clientes. */
export const responsabilidad = {
  titulo: { es: 'Responsable técnico del desarrollo', en: 'Technical owner of development' } as T,
  intro: {
    es: 'Analista programador de la empresa: del análisis al despliegue, en back y en front, con todas las bases de datos SQL Server.',
    en: "The company's analyst programmer: from analysis to deployment, back end and front end, with all the SQL Server databases.",
  } as T,
  modulos: ['Monitor', 'Analyzer', 'Shopper', 'Leaser', 'Pricer', '360 Navigator'],
  puntos: [
    { es: 'La mayoría de las aplicaciones y webs, internas y de cliente', en: 'Most applications and websites, internal and client-facing' },
    { es: 'Informes y cuadros de mando para clientes', en: 'Client reports and dashboards' },
    { es: 'Todas las bases de datos SQL Server del negocio', en: "All of the business's SQL Server databases" },
    { es: 'Decisiones técnicas importantes', en: 'Important technical decisions' },
    { es: 'Solución a los problemas que surgen en el día a día', en: 'Solutions to the problems that come up day to day' },
    { es: 'Coordinación de las empresas externas: control, decisiones y soluciones', en: 'Coordination of external firms: control, decisions and solutions' },
    { es: 'Incidencias de todo tipo, internas y de cliente', en: 'Incidents of every kind, internal and client-facing' },
    { es: 'Cruce y matching de datos procedentes de fuentes distintas', en: 'Matching and reconciling data from different sources' },
    { es: 'Bots de web scraping que extraen automáticamente la información promocional de las webs de las marcas de coches', en: "Web-scraping bots that automatically extract the promotional information published on car brands' websites" },
    { es: 'Comprensión de documentos con Azure Content Understanding y agentes de IA aplicados a los procesos de la empresa', en: 'Document understanding with Azure Content Understanding, and AI agents applied to company processes' },
  ] as T[],
  grupos: [
    { titulo: { es: 'Desarrollo', en: 'Development' }, texto: { es: 'La mayoría de las aplicaciones y webs de la empresa, internas y de cliente, del análisis al despliegue, y los bots de web scraping que vigilan las webs de las marcas de coches y extraen su información promocional.', en: "Most of the company's applications and websites, internal and client-facing, from analysis to deployment, plus the web-scraping bots that watch car brands' websites and extract their promotional information." } },
    { titulo: { es: 'Datos', en: 'Data' }, texto: { es: 'Todas las bases de datos SQL Server del negocio, el cruce y matching de datos de fuentes distintas, e informes y cuadros de mando para clientes.', en: "All of the business's SQL Server databases, matching and reconciling data from different sources, plus client reports and dashboards." } },
    { titulo: { es: 'Criterio técnico', en: 'Technical judgment' }, texto: { es: 'Las decisiones técnicas importantes y la solución de los problemas que surgen en el día a día.', en: 'The important technical decisions, and solutions to the problems that come up day to day.' } },
    { titulo: { es: 'Coordinación', en: 'Coordination' }, texto: { es: 'Coordinación de las empresas externas —control, decisiones y soluciones— e incidencias de todo tipo, internas y de cliente.', en: 'Coordination of external firms — control, decisions and solutions — and incidents of every kind, internal and client-facing.' } },
  ] as { titulo: T; texto: T }[],
};

/** promoCAR: 17 años de experiencia contados como casos (sin nombres de clientes, por confidencialidad). */
export const casosPromocar: { titulo: T; problema: T; solucion: T; resultado: T; stack: string[] }[] = [
  {
    titulo: { es: 'De Access a Python con IA', en: 'From Access to Python with AI' },
    problema: { es: 'Aplicaciones críticas en Access y VBA: lentas de ejecutar y arriesgadas de cambiar.', en: 'Critical apps in Access and VBA: slow to run and risky to change.' },
    solucion: { es: 'Migración de aplicaciones críticas a Python (pandas, FastAPI, openpyxl) con Claude Code y tests unitarios.', en: 'Migrated critical applications to Python (pandas, FastAPI, openpyxl) with Claude Code and unit tests.' },
    resultado: { es: 'Procesos de varias horas que ahora tardan minutos, y cambios más rápidos y seguros.', en: 'Processes that took hours now take minutes, and changes are faster and safer.' },
    stack: ['Python', 'pandas', 'FastAPI', 'Claude Code'],
  },
  {
    titulo: { es: 'Bots de web scraping promocional', en: 'Promotional web-scraping bots' },
    problema: { es: 'Las marcas de coches publican sus promociones en sus webs y las cambian sin avisar: revisarlas a mano, marca a marca, es inviable.', en: "Car brands publish their promotions on their websites and change them without notice: checking them by hand, brand by brand, is unworkable." },
    solucion: { es: 'Bots que recorren automáticamente las webs de las marcas y extraen las promociones, los descuentos y la financiación, con procesos ETL que lo dejan en las bases de datos de la empresa.', en: "Bots that automatically crawl the brands' websites and extract promotions, discounts and financing, with ETL processes that land everything in the company's databases." },
    resultado: { es: 'La información promocional de la competencia, siempre al día y sin trabajo manual.', en: "Competitors' promotional information, always up to date and with no manual work." },
    stack: ['Python', 'Playwright', 'Web scraping', 'ETL', 'SQL Server'],
  },
  {
    titulo: { es: 'Inteligencia de mercado en más de 20 mercados', en: 'Market intelligence across 20+ markets' },
    problema: { es: 'Las marcas necesitan saber qué ofrece la competencia en cada concesionario: promociones, descuentos y financiación.', en: 'Brands need to know what competitors offer at each dealership: promotions, discounts and financing.' },
    solucion: { es: 'Cálculos de beneficio promocional, igualación de cuotas y alertas sobre datos de mystery shopping, con SQL Server, web scraping y procesos ETL.', en: 'Promotional-benefit, payment-equalisation and alert calculations on mystery-shopping data, with SQL Server, web scraping and ETL.' },
    resultado: { es: 'Cuadros de mando en Power BI y aplicaciones web para los principales grupos de automoción.', en: 'Power BI dashboards and web apps for leading automotive groups.' },
    stack: ['SQL Server', 'ASP.NET', 'Power BI', 'ETL', 'Web scraping'],
  },
  {
    titulo: { es: 'IA aplicada al negocio', en: 'AI applied to the business' },
    problema: { es: 'Mucha información llega en documentos y textos que alguien tenía que revisar a mano.', en: 'Lots of information arrives as documents and text someone had to review by hand.' },
    solucion: { es: 'Estrategia de IA de la empresa, OCR e IA documental (Azure AI) para las ofertas de concesionarios y APIs de LLM (Claude y OpenAI) para enriquecer y validar datos.', en: "The company's AI strategy, OCR and document AI (Azure AI) for dealer offers, and LLM APIs (Claude and OpenAI) to enrich and validate data." },
    resultado: { es: 'IA solo donde aporta valor, con supervisión humana y aplicaciones web internas y para clientes.', en: 'AI only where it adds value, with human oversight, plus internal and client-facing web apps.' },
    stack: ['Azure AI', 'Claude', 'OpenAI', 'Antigravity'],
  },
];

export type PerfilVisita = 'datos' | 'producto' | 'juegos';

export type Proyecto = {
  id: string; nombre: string; gancho: T; url?: string; etiqueta: T; periodo: string;
  problema: T; solucion: T; resultado: T; stack: string[]; img?: string; imgMovil?: string; anchoMovil?: boolean; demo?: string; demoDoble?: { padres: string; peque: string }; repo?: string; permisos?: string; logo?: string; logoVideo?: string; perfiles?: PerfilVisita[]; sociales?: { red: string; url: string }[];
};

export const proyectos: Proyecto[] = [
  {
    id: 'bandmanager', perfiles: ['producto', 'datos'], nombre: 'BandManager.io', logo: LOGO_BANDMANAGER, logoVideo: '/bandmanager-login-animation.webm', url: 'https://bandmanager.io', demo: 'https://bandmanager.io/demo', gancho: { es: 'Plataforma integral para bandas y salas', en: 'All-in-one platform for bands and venues' }, periodo: '2026',
    etiqueta: { es: 'Proyecto final del Máster de Desarrollo con IA', en: "Final project, Master's in AI Development" },
    problema: {
      es: 'Una banda se mueve entre hojas de cálculo, mensajes sueltos y correos que nadie contesta: buscar salas, preparar el dossier, cerrar fechas, cobrar y promocionar cada concierto acaba repartido en diez sitios distintos.',
      en: 'A band runs on spreadsheets, scattered messages and emails nobody answers: finding venues, preparing the press kit, closing dates, getting paid and promoting every show ends up spread across ten different places.',
    },
    solucion: {
      es: 'Una plataforma para llevar la banda entera: directorio de salas y festivales, EPK web, setlists, agenda de conciertos y giras, fans, acuerdos y pagos. El booking lo hacen agentes de IA: buscan salas, redactan el correo y leen las respuestas, y el artista aprueba antes de enviar. Un juez LLM puntúa cada borrador (aprueba con 85/100) y caza los datos inventados, y un sistema RAG con pgvector reutiliza los correos que mejor han funcionado. También trae un creador y programador de reels para las redes de la banda.',
      en: 'One platform to run the whole band: a directory of venues and festivals, web EPK, setlists, concert and tour calendar, fans, deals and payments. AI agents handle the booking: they find venues, draft the email and read the replies, and the artist approves before anything is sent. An LLM judge scores every draft (pass at 85/100) and catches fabricated data, and a RAG system with pgvector reuses the emails that worked best. It also includes a reels creator and scheduler for the band\u2019s socials.',
    },
    resultado: {
      es: 'El directorio público suma más de 8.500 recintos de música en directo en España, cada uno con su nivel de fiabilidad a la vista y su asistente Eco, que responde dudas con los datos reales de la ficha. El booking con IA está publicado y lo están usando los primeros artistas, y todo el producto se puede recorrer en su demo pública, sin registrarse. La seguridad va desde el diseño (OWASP Top 10 y OWASP para LLM): aislamiento por banda con RLS, defensa contra prompt injection, protección SSRF y escaneo de secretos en CI.',
      en: 'The public directory lists 8,500+ live-music venues across Spain, each with its reliability level on display and its own Eco assistant, which answers questions from the venue\u2019s real data. The AI booking is live and its first artists are using it, and the whole product can be explored in its public demo, no sign-up needed. Security is built in from the design (OWASP Top 10 and OWASP for LLMs): per-band isolation with RLS, prompt-injection defense, SSRF protection and secret scanning in CI.',
    },
    stack: ['TypeScript', 'React 19', 'Express', 'Supabase', 'pgvector', 'Gemini', 'Replicate', 'fal.ai', 'Stripe', 'Railway', 'GitHub Actions'],
    img: '/img/bandmanager.webp', imgMovil: '/img/bandmanager-movil.webp',
  },
  {
    id: 'lineamagica', nombre: 'Línea Mágica', logo: LOGO_LINEA, url: 'https://www.lineamagica.es', repo: 'https://github.com/DiegoCalleB/Juicio-navide-o', gancho: { es: 'Seres mágicos por chat, en familia', en: 'Magical beings by chat, family-run' }, periodo: '2026',
    etiqueta: { es: 'Producto publicado · España y Latinoamérica', en: 'Live product · Spain and Latin America' },
    problema: {
      es: 'La magia de la Navidad dura poco y las cartas no contestan.',
      en: "Christmas magic doesn't last and letters never write back.",
    },
    solucion: {
      es: 'Una web en la que madres y padres contestan en directo desde el móvil como Papá Noel, los Reyes Magos, el Ratoncito Pérez o un elfo travieso —y los seres regionales: Olentzero, Tió de Nadal y Apalpador—, en un chat privado con su peque. Y cada ser tiene su voz: los mensajes se escuchan con la voz del personaje, generada con ElevenLabs y elegida una a una, también en euskera, catalán y gallego para los seres regionales.',
      en: 'A web app where parents reply live from their phone as Santa Claus, the Three Wise Men, the Tooth Mouse or a mischievous elf — plus regional figures such as Olentzero, the Tió de Nadal and the Apalpador — in a private chat with their child. And every character has its own voice: messages are heard in the character\'s voice, generated with ElevenLabs and cast one by one, including Basque, Catalan and Galician for the regional figures.',
    },
    resultado: {
      es: '{portales} portales creados en la campaña de Reyes y {peques} peques hablando en directo con sus seres. El precio es simple: los dos primeros seres son gratis y el tercero es un pase único de 3,99 €, con pagos por Stripe; estas Navidades ha estrenado además el Pase anual del Ratoncito Pérez. Privacidad desde el diseño: sin registro y solo el nombre de pila. El marketing lo hago yo de principio a fin: contenidos pensados para compartirse, nueve publicaciones en ocho medios y agendas de ocio familiar, comunidad en TikTok ({tiktok} seguidores) e Instagram (11.600 visualizaciones en 30 días) y muy poco gasto en medios pagados. Hasta ChatGPT ha empezado a traer familias: su primer portal llegó en plena Navidad.',
      en: '{portales} portals created in the Three Kings campaign and {peques} children talking live with their characters. Pricing is simple: the first two characters are free and the third is a one-off €3.99 pass, paid via Stripe; this Christmas it also launched the Tooth Mouse annual pass. Privacy by design: no sign-up, first name only. I run the marketing myself, end to end: content made to be shared, nine features across eight family-leisure outlets and listings, a community on TikTok ({tiktok} followers) and Instagram (11,600 views in 30 days) and very little paid-media spend. Even ChatGPT has started bringing families in: its first portal arrived right in the middle of Christmas.',
    },
    stack: ['Next.js', 'ElevenLabs', 'Stripe', 'Railway'],
    img: IMG_LINEA, imgMovil: IMG_LINEA, anchoMovil: true, demoDoble: { padres: 'https://www.lineamagica.es/embed/demo/portfolio/padres', peque: 'https://www.lineamagica.es/embed/demo/portfolio/peque' }, permisos: 'autoplay; fullscreen; gamepad; microphone', perfiles: ['producto'], sociales: [{ red: 'Instagram', url: 'https://www.instagram.com/lineamagica.es' }, { red: 'TikTok', url: 'https://www.tiktok.com/@lnea.mgica' }],
  },
  {
    id: 'barberia', nombre: 'Estilista IA para barberías', logo: IMG_BARBERIA, url: 'https://barberia-seubast.vercel.app', demo: 'https://barberia-seubast.vercel.app', permisos: 'autoplay; fullscreen; gamepad; camera', perfiles: ['producto'], img: IMG_BARBERIA, gancho: { es: 'Espejo con IA para barberías', en: 'An AI mirror for barbershops' }, periodo: '2026',
    etiqueta: { es: 'Demo B2B en producción', en: 'Live B2B demo' },
    problema: {
      es: 'Quien quiere un cambio de look no sabe qué pedir ni cómo le va a quedar, y la barbería pierde esa reserva.',
      en: 'People who want a new look do not know what to ask for or how it will suit them, and the barbershop loses that booking.',
    },
    solucion: {
      es: 'Un espejo con IA: el cliente se hace una foto y prueba los estilos del catálogo de su barbería antes de sentarse en el sillón. Cada barbería tiene su página propia, su QR para el escaparate y su botón de reserva.',
      en: 'An AI mirror: clients take a photo and try on the styles from their barbershop’s catalogue before sitting in the chair. Each shop gets its own page, a QR code for the window and its booking button.',
    },
    resultado: {
      es: 'Demo completa en producción: espejo IA, catálogo generado para cada barbería, panel del barbero y versión incrustable en la web del negocio. En preparación su venta online a barberías de toda España.',
      en: 'Full demo in production: AI mirror, a generated catalogue per shop, the barber’s dashboard and an embeddable version for the shop’s website. Its online sale to barbershops across Spain is in preparation.',
    },
    stack: ['TypeScript', 'React', 'Gemini', 'Vercel'],
  },
];

/** Laboratorio. */
export const laboratorio: { nombre: T; gancho: T; desc: T; url?: string; nota?: T; tipo: 'app' | 'juego'; imagen?: string; demo?: string; repo?: string; permisos?: string; perfiles?: PerfilVisita[] }[] = [
  { nombre: { es: "Silvestre's Restaurants", en: "Silvestre's Restaurants" }, gancho: { es: 'Gestión con IA para restaurantes', en: 'AI management for restaurants' }, desc: { es: 'El dolor de un restaurante es perder dinero sin verlo: un proveedor sube un precio y nadie se entera. Aquí el albarán se fotografía, la IA lo lee y lo cruza con lo pactado, y la app avisa en euros de cada sobreprecio y de cada albarán duplicado. Los escandallos quedan siempre al día, con el coste real de cada plato.', en: 'A restaurant bleeds money without noticing: a supplier raises a price and nobody sees it. Here you photograph the delivery note, AI reads it and checks it against the agreed prices, and the app flags every overcharge and duplicate note in euros. Recipe costing stays up to date, with the real cost of every dish.' }, url: 'https://restaurantes-silvestre.up.railway.app', demo: 'https://restaurantes-silvestre.up.railway.app', tipo: 'app', perfiles: ['producto'], imagen: IMG_REST },
  { nombre: { es: 'Armario Virtual', en: 'Virtual Wardrobe' }, gancho: { es: 'Estilista con IA usando tu armario', en: 'AI stylist using your own wardrobe' }, desc: { es: 'Para qué: sacarle partido al armario que ya tienes y dejar de comprar por impulso; el dolor es el armario lleno y la sensación de no tener qué ponerte. Cómo funciona: fotografías tu ropa y la visión artificial cataloga cada prenda (tipo, color, tejido, formalidad y temporada); con ese armario digital, un estilista con IA monta looks completos con lo que ya tienes, y el análisis de visajismo ajusta cada propuesta a tu rostro y a tu estilo.', en: 'Purpose: making the wardrobe you already own work harder, instead of buying on impulse; the pain is a full wardrobe and the feeling of having nothing to wear. How it works: you photograph your clothes and computer vision catalogues each garment (type, colour, fabric, formality and season); with that digital wardrobe, an AI stylist builds complete looks from what you already have, and a visagism analysis tunes each suggestion to your face and your style.'}, imagen: LOGO_ARMARIO, nota: { es: 'Demo integrada, datos ficticios', en: 'Built-in demo, made-up data' }, demo: '/demos/armario-virtual/', tipo: 'app', repo: 'https://github.com/DiegoCalleB/Armario_virtual', perfiles: ['producto'] },
  { nombre: { es: 'MyAIronCoach', en: 'MyAIronCoach' }, gancho: { es: 'Tu tabla del gym, guiada paso a paso', en: 'Your gym sheet, guided step by step' }, desc: { es: 'El dolor: entrenar con la tabla en papel (o en una foto borrosa) es un lío: no sabes qué ejercicio toca, ni las series que llevas, ni cuánto descansar. Fotografías la tabla y la IA la convierte en un plan guiado con temporizador: ejercicio a ejercicio, con sus series y sus descansos, mientras tú solo entrenas.', en: 'The pain: training from a paper sheet (or a blurry photo of it) is a mess: you lose track of the exercise, the sets and the rest times. You photograph the sheet and AI turns it into a guided plan with a timer: exercise by exercise, sets and rests included, while you just train.'}, imagen: LOGO_COACH, nota: { es: 'Demo integrada, datos ficticios', en: 'Built-in demo, made-up data' }, tipo: 'app', repo: 'https://github.com/DiegoCalleB/MyAIronCoach', perfiles: ['producto'], demo: '/demos/myaironcoach/' },
  { nombre: { es: 'MyMoney', en: 'MyMoney' }, gancho: { es: 'Cuentas e inversiones, de un vistazo', en: 'Accounts and investments at a glance' }, desc: { es: 'Para qué: ver todo tu dinero junto sin abrir cinco apps. Cómo funciona: un panel con el patrimonio total, las cuentas, las inversiones y su ganancia, y las facturas y alertas del mes; la demo pública va con datos ficticios, porque la app real es solo mía.', en: 'Purpose: seeing all your money in one place instead of opening five apps. How it works: a dashboard with total net worth, accounts, investments and their gains, plus the bills and alerts of the month; the public demo runs on made-up data, because the real app is mine alone.' }, nota: { es: 'Demo con datos ficticios', en: 'Demo with made-up data' }, tipo: 'app', imagen: LOGO_MYMONEY, demo: '/demos/mymoney/' },
  { nombre: { es: 'Gestión Familiar (¡Hecho!)', en: 'Family Management (¡Hecho!)' }, gancho: { es: 'Las cenas y las fechas de casa, en orden', en: 'Home dinners and dates, all sorted' }, desc: { es: 'La app real de mi casa, y nace de la carga mental de organizarla. Lee el menú del comedor del cole de las niñas y propone las cenas, para no repetir lo del mediodía y dejar la semana cuadrada. Y guarda en un solo sitio todas las fechas del hogar: cumples, citas y las caducidades de carnets y documentos, con aviso antes de que caduquen.', en: 'My family’s real app, born from the mental load of running a home. It reads the girls’ school lunch menu and plans the dinners, so they never eat the same thing twice in a day and the week plans itself. And it keeps every household date in one place: birthdays, appointments and expiring IDs and documents, with a warning before they lapse.' }, nota: { es: 'Demo con datos ficticios: la app real es solo de mi familia', en: "Demo with made-up data: the real app is family-only" } , tipo: 'app' , perfiles: ['producto'], imagen: IMG_HECHO, demo: 'https://yaestahecho.up.railway.app/demo' },
  { nombre: { es: 'Scroll Challenge', en: 'Scroll Challenge' }, gancho: { es: 'Precisión con un solo gesto', en: 'Precision with a single swipe' }, desc: { es: 'Juego de precisión con un solo gesto: deslizas y tu tiro tiene que clavarse en la zona perfecta. Una partida dura segundos y siempre pides otra. En el modo Fiesta juegan hasta 20 personas en el mismo móvil, con ruleta de castigos para el que falla.', en: 'A precision game with a single gesture: you swipe and your shot has to land in the perfect zone. A round takes seconds and you always want one more. In Party mode up to 20 people play on the same phone, with a punishment roulette for whoever misses.' }, url: 'https://play.google.com/store/apps/details?id=com.scrollchallenge.game', demo: 'https://scroll-challenge-web-production.up.railway.app', repo: 'https://github.com/DiegoCalleB/Scroll-Challenge', nota: { es: 'Jugable aquí mismo · En Google Play', en: 'Playable right here · On Google Play' } , tipo: 'juego' , perfiles: ['juegos'], imagen: LOGO_SCROLL },
  { nombre: { es: 'Six Seven', en: 'Six Seven' }, gancho: { es: 'Duelo de reflejos en el mismo móvil', en: 'Reflex duel on the same phone' }, desc: { es: 'Duelo de reflejos en el mismo móvil: gana quien reacciona antes cuando llega la señal, y con dos puntos de ventaja hay muerte súbita. Partidas de segundos contra un amigo, sin mandos ni cuentas: abrir y jugar.', en: 'A reflex duel on the same phone: whoever reacts first when the signal lands takes the point, and a two-point lead triggers sudden death. Rounds last seconds against a friend, no controllers or accounts: open and play.' }, url: 'https://untitled-835493640922.europe-west1.run.app', demo: 'https://untitled-835493640922.europe-west1.run.app', repo: 'https://github.com/DiegoCalleB/SixSeven', imagen: ICONO_SIXSEVEN, nota: { es: 'Jugable en la web · Rumbo a Google Play', en: 'Playable on the web · On its way to Google Play' }, tipo: 'juego', perfiles: ['juegos'] },
  { nombre: { es: 'La Cueva', en: 'La Cueva' }, gancho: { es: 'Vuela de oído, como un murciélago', en: 'Fly by ear, like a bat' }, desc: { es: 'Un juego que se juega con los oídos, no con los ojos: eres un murciélago y vuelas a ciegas por la gruta, guiándote solo por el eco, como la ecolocalización de verdad. Sin sonido no hay partida: ponte los cascos. Con ranking para comparar marcas.', en: 'A game played with your ears, not your eyes: you are a bat flying blind through the cave, guided only by the echo, like real echolocation. No sound, no game: put your headphones on. With a leaderboard to compare scores.' }, url: 'https://la-cueva-production.up.railway.app', demo: 'https://la-cueva-production.up.railway.app', nota: { es: 'Jugable en la web', en: 'Playable on the web' } , tipo: 'juego' , perfiles: ['juegos'], imagen: IMG_CUEVA },
  { nombre: { es: 'Muebles 3D', en: '3D Furniture' }, gancho: { es: 'Monta muebles en 3D paso a paso', en: 'Assemble furniture in 3D, step by step' }, desc: { es: 'El dolor: el manual en papel de un mueble, con sus dibujos planos, se hace bola a mitad del montaje. Aquí el mueble se construye en 3D pieza a pieza: giras el modelo, lo acercas y ves exactamente dónde va cada pieza y cada tornillo en cada paso, antes de tocar la de verdad.', en: 'The pain: a paper furniture manual, all flat drawings, falls apart halfway through the build. Here the piece of furniture is assembled in 3D, step by step: you rotate the model, zoom in and see exactly where every part and screw goes at each step, before touching the real one.'}, imagen: LOGO_MUEBLES , tipo: 'app', perfiles: ['producto'], demo: '/demos/muebles-3d/' },
  { nombre: { es: 'Draw Race', en: 'Draw Race' }, gancho: { es: 'Dibujas la trayectoria y el coche corre', en: 'Draw the line and the car races it' }, desc: { es: 'Un juego de carreras sin botones: con el dedo dibujas la trayectoria de tu coche y también su velocidad (rápido en las rectas, despacio en las curvas) y el coche corre exactamente lo que has dibujado. Si tu trazado se salta un sector, la vuelta no cuenta. Circuitos de fácil a difícil.', en: 'A racing game with no buttons: with your finger you draw your car’s path and its speed too (fast on the straights, slow into the corners) and the car runs exactly what you drew. Skip a sector and the lap does not count. Tracks from easy to hard.' }, url: 'https://draw-race.up.railway.app', demo: 'https://draw-race.up.railway.app', repo: 'https://github.com/DiegoCalleB/Sketch-speedway', nota: { es: 'Jugable en la web', en: 'Playable on the web' } , tipo: 'juego' , perfiles: ['juegos'], imagen: IMG_DRAWRACE },
  { nombre: { es: '¿Pero qué dices?', en: '¿Pero qué dices?' }, gancho: { es: 'Frases al revés que hay que adivinar', en: 'Reversed phrases to guess' }, desc: { es: 'Juego de fiesta para partirse de risa: grabas una frase, la app la pone al revés y tienes que imitarla tal y como suena; al darle la vuelta otra vez se entiende (más o menos) lo que has dicho. El resto tiene que adivinar la frase original. Con barajas para familia, amigos y empresa.', en: 'A party game for a laugh: you record a phrase, the app plays it backwards and you have to imitate it exactly as it sounds; reversed again, what you said (roughly) makes sense. Everyone else has to guess the original phrase. With decks for family, friends and work.'}, imagen: IMG_PERO, url: 'https://github.com/DiegoCalleB/-Pero-qu-dices-' , tipo: 'juego', perfiles: ['juegos'] },
];

/** `anos` alimenta la Onda (altura de cada barra = años reales en la etapa). */
export type Etapa = { periodo: T; anos: number; cargo: T; empresa: string; puntos: T[] };

export const trayectoria: Etapa[] = [
  {
    periodo: { es: 'Ene 2026 – actualidad', en: 'Jan 2026 – present' }, anos: 1, empresa: 'promoCAR (Kantar Insights)',
    cargo: { es: 'Head of Data & AI · Analista programador full stack', en: 'Head of Data & AI · Full-stack analyst programmer' },
    puntos: [
      { es: 'Defino e implanto la estrategia de IA de la empresa, aplicándola solo donde aporta valor.', en: "I define and roll out the company's AI strategy, applying it only where it adds value." },
      { es: 'Migración de aplicaciones de Access y VBA a Python (pandas, FastAPI, openpyxl) con Claude Code: procesos de varias horas que ahora tardan minutos y cambios más seguros gracias a los tests unitarios.', en: 'Migrated Access and VBA applications to Python (pandas, FastAPI, openpyxl) with Claude Code: processes that took hours now take minutes, and changes are safer thanks to unit tests.' },
      { es: 'APIs de LLM (Claude y OpenAI) para generar contenido, enriquecer y validar datos. OCR e IA documental (Azure AI) para extraer datos de ofertas de concesionarios.', en: 'LLM APIs (Claude and OpenAI) to generate content, enrich and validate data. OCR and document AI (Azure AI) to extract data from dealer offers.' },
    ],
  },
  {
    periodo: { es: 'Ene 2013 – Dic 2025', en: 'Jan 2013 – Dec 2025' }, anos: 13, empresa: 'promoCAR (Kantar Insights)',
    cargo: { es: 'Innovation & Development Consultant · Senior Analyst & Developer', en: 'Innovation & Development Consultant · Senior Analyst & Developer' },
    puntos: [
      { es: 'Responsable del desarrollo full stack (back y front) de la mayoría de las aplicaciones y webs de la empresa, internas y de cliente, incluidos los módulos Monitor, Analyzer, Shopper y Leaser.', en: "Owned the full-stack development (back end and front end) of most of the company's applications and websites, internal and client-facing, including the Monitor, Analyzer, Shopper and Leaser modules." },
      { es: 'Diseño y administración de todas las bases de datos SQL Server del negocio, con integración de datos por web scraping y procesos ETL.', en: "Designed and managed all of the business's SQL Server databases, with web-scraping data integration and ETL processes." },
      { es: 'Cálculos de beneficio promocional y financiación para analizar datos de mystery shopping en más de 20 mercados, para los principales grupos de automoción.', en: 'Promotional-benefit and financing calculations to analyse mystery-shopping data in 20+ markets, for leading automotive groups.' },
      { es: 'Informes y cuadros de mando en Power BI para clientes.', en: 'Client reports and Power BI dashboards.' },
      { es: 'Decisiones técnicas clave y resolución de todo tipo de incidencias, internas y de cliente.', en: 'Key technical decisions and resolution of all kinds of internal and client incidents.' },
      { es: 'Coordinación técnica de las empresas externas contratadas para ciertos desarrollos: control del proyecto, decisiones y soluciones a los problemas.', en: 'Technical coordination of the external firms hired for certain developments: project control, decisions and solutions to problems.' },
    ],
  },
  {
    periodo: { es: 'Ene 2009 – Ene 2013', en: 'Jan 2009 – Jan 2013' }, anos: 4, empresa: 'promoCAR (Kantar Insights)',
    cargo: { es: 'Programador VBA', en: 'VBA Developer' },
    puntos: [{ es: 'Aplicaciones y automatizaciones en VBA para la operativa e informes para clientes.', en: 'VBA applications and automations for operations and client reports.' }],
  },
  {
    periodo: { es: 'Ene 2007 – Dic 2008', en: 'Jan 2007 – Dec 2008' }, anos: 2, empresa: 'Ministerio de Educación',
    cargo: { es: 'Programador', en: 'Developer' },
    puntos: [{ es: 'Informes y mantenimiento de bases de datos y sitios web con VBA y SQL.', en: 'Reports and maintenance of databases and websites with VBA and SQL.' }],
  },
];

export const formacion: { titulo: T; centro: string; cuando: T; detalle?: T }[] = [
  { titulo: { es: 'Máster de Desarrollo con IA', en: "Master's in AI Development" }, centro: 'The Big School', cuando: { es: 'Certificado, noviembre de 2026', en: 'Certificate, November 2026' }, detalle: { es: 'Mi proyecto final fue BandManager.io: la plataforma completa, con su booking con IA, construida y publicada.', en: 'My final project was BandManager.io: the full platform, with its AI booking, built and live.' } },
  { titulo: { es: 'Máster de Marketing Digital con IA', en: "Master's in Digital Marketing with AI" }, centro: 'The Big School', cuando: { es: 'En curso', en: 'In progress' }, detalle: { es: 'Lo estoy aplicando sobre la marcha en Línea Mágica: SEO, GEO, redes sociales, campañas de pago medidas y relaciones con medios. Resultado por ahora: nueve publicaciones en ocho medios y agendas, {tiktok} seguidores en TikTok y el primer portal llegado desde ChatGPT.', en: "I'm applying it as I go on Línea Mágica: SEO, GEO, social media, measured paid campaigns and media relations. So far: nine features across eight outlets and listings, {tiktok} TikTok followers and the first portal arriving from ChatGPT." } },
  { titulo: { es: 'Técnico Superior en Desarrollo de Aplicaciones Informáticas', en: 'Higher Technical Diploma in Software Development' }, centro: 'IES Barajas, Madrid', cuando: { es: '2005 – 2007', en: '2005 – 2007' } },
];

export const competencias: { grupo: T; items: string[] }[] = [
  { grupo: { es: 'IA', en: 'AI' }, items: ['Agentes de IA', 'Gemini · Claude · OpenAI', 'RAG y pgvector', 'Replicate · fal.ai · ElevenLabs', 'Azure Content Understanding', 'Ollama'] },
  { grupo: { es: 'Desarrollo', en: 'Development' }, items: ['Python (pandas, FastAPI)', 'TypeScript', 'React · Next.js', 'Node.js y Express', 'SQL Server', 'PostgreSQL y Supabase', 'ASP.NET y VB.NET'] },
  { grupo: { es: 'Datos', en: 'Data' }, items: ['Power BI', 'ETL', 'Web scraping', 'Data matching'] },
  { grupo: { es: 'Método', en: 'Method' }, items: ['Claude Code · OpenCode', 'Tests (Vitest, Playwright)', 'CI/CD', 'Seguridad desde el diseño (OWASP)'] },
];

export const sobreMi = {
  idiomas: { es: 'Español nativo · Inglés B2 (profesional)', en: 'Spanish (native) · English B2 (professional)' } as T,
  aficiones: { es: 'Música (toco el bajo y el piano), ajedrez, malabares, esquí, billar americano y español, ping pong y pádel.', en: 'Music (I play bass and piano), chess, juggling, skiing, American pool and Spanish billiards, table tennis and padel.' } as T,
  parrafos: [
    {
      es: 'Soy desarrollador y llevo 18 años en la misma casa, promoCAR (Kantar Insights), donde lidero Data & AI y sigo programando cada día. Empecé automatizando con VBA y he ido subiendo peldaño a peldaño: datos, automatización y ahora agentes de IA trabajando sobre negocio real.',
      en: 'I am a developer and I have spent 18 years at the same company, promoCAR (Kantar Insights), where I lead Data & AI and still code every day. I started out automating with VBA and worked my way up step by step: data, automation and now AI agents working on real business.',
    },
    {
      es: 'Mis proyectos salen de cosas mías. Tocaba en grupos y llevar una banda era un caos de mensajes y hojas de cálculo, así que hice BandManager.io. Línea Mágica la hice para mis hijas. ¡Hecho! es la app que usamos en casa para organizarnos. Están publicados y los usa gente. Los hago yo solo, con agentes de IA.',
      en: 'My projects come from my own stuff. I used to play in bands and running one was a mess of messages and spreadsheets, so I built BandManager.io. I made Línea Mágica for my daughters. ¡Hecho! is the app we use at home to keep organised. They are published and people use them. I build them on my own, with AI agents.',
    },
    {
      es: 'Fuera del ordenador, la música sigue ahí: he tocado el bajo en la Walter Sax Big Band, en Repercusión y en Limando, y el piano lo toco cuando hay uno libre. Hago malabares de fuego con mazas, cariocas y diábolo. Juego al ajedrez. Esquío. Y me gusta mucho el billar americano y el español, el ping pong y el pádel. Se me dan bien.',
      en: 'Away from the computer, music is still there: I have played bass in the Walter Sax Big Band, in Repercusión and in Limando, and I play piano whenever there is a free one. I juggle fire with clubs, poi and diabolo. I play chess. I ski. And I really like American pool and Spanish billiards, table tennis and padel. I am good at them.',
    },
  ] as T[],
  // La foto de la sección es la que Diego mandó el 30 dic: él en primer plano en su rincón
  // de trabajo, sonriendo, con las coronas de las niñas detrás. La formal, en el héroe.
  foto: FOTO_CASUAL,
  // «Más allá del código»: fotos y el vídeo de la big band en Platea. En la del estudio
  // (Arritmia) Diego iba a los teclados, no al bajo: lo corrigió él el 30 dic. La del
  // Bernabéu es la versión limpia de su presentación del TFM; la de la plaza salió
  // el 30 dic por orden suya.
  piezas: [
    { titulo: { es: 'Arritmia', en: 'Arritmia' } as T, detalle: { es: 'Yo iba a los teclados, grabando nuestra primera maqueta.', en: 'I was on keyboards, recording our first demo.' } as T, img: FOTO_ESTUDIO },
    { titulo: { es: 'La big band', en: 'The big band' } as T, detalle: { es: 'La Walter Sax en directo, en Platea Madrid.', en: 'The Walter Sax live, at Platea Madrid.' } as T, youtube: '5vgPn5KvN2E', poster: POSTER_BAJO },
    { titulo: { es: 'El Bernabéu', en: 'The Bernabéu' } as T, detalle: { es: 'Con el contrabajo, con la Walter Sax Big Band.', en: 'With the upright bass, with the Walter Sax Big Band.' } as T, img: FOTO_BERNABEU },
    { titulo: { es: 'En escena', en: 'On stage' } as T, detalle: { es: 'El bajo en silueta, en directo.', en: 'The bass in silhouette, live.' } as T, img: FOTO_SILUETA },
    { titulo: { es: 'Malabares', en: 'Juggling' } as T, detalle: { es: 'Tres mazas en el aire, en el patio del cole.', en: 'Three clubs in the air, in the school playground.' } as T, img: FOTO_MAZAS },
    { titulo: { es: 'El piano', en: 'The piano' } as T, detalle: { es: 'Si hay un piano libre, me siento a tocarlo.', en: 'If there is a free piano, I sit down and play.' } as T, img: FOTO_PIANO },
  ] as { titulo: T; detalle: T; img?: string; youtube?: string; poster?: string }[],
  // Su trayectoria musical, tal como la cuenta en su presentación del TFM: por edades.
  // La foto de Repercusión de la presentación (la estrella roja) no se usa: es la imagen
  // que Diego no quiere en su escaparate; la parada se ilustra con la de Vallekas.
  trayectoriaTitulo: { es: 'Mi trayectoria musical', en: 'My musical journey' } as T,
  trayectoriaMusical: [
    { edad: { es: '15 años', en: 'Age 15' } as T, banda: 'THC', detalle: { es: 'Sala Laboratorio, Madrid (Tribunal), con mi hermano Fer detrás.', en: 'Sala Laboratorio, Madrid (Tribunal), with my brother Fer behind me.' } as T, img: TRAY_THC, grande: TRAY_THC_G },
    { edad: { es: '17 años', en: 'Age 17' } as T, banda: 'Arritmia', detalle: { es: 'Grabando nuestra primera maqueta. Yo iba a los teclados.', en: 'Recording our first demo. I was on keyboards.' } as T, img: TRAY_ARRITMIA, grande: TRAY_ARRITMIA_G },
    { edad: { es: '20 años', en: 'Age 20' } as T, banda: 'Limando', detalle: { es: 'Pradoluengo (Burgos).', en: 'Pradoluengo (Burgos).' } as T, img: TRAY_LIMANDO, grande: TRAY_LIMANDO_G },
    { edad: { es: '25 años', en: 'Age 25' } as T, banda: 'Walter Sax Big Band', detalle: { es: 'Estadio Santiago Bernabéu, con el contrabajo.', en: 'Santiago Bernabéu Stadium, on the upright bass.' } as T, img: FOTO_BERNABEU, grande: FOTO_BERNABEU },
    { edad: { es: '25 años', en: 'Age 25' } as T, banda: 'Walter Sax Big Band', detalle: { es: 'A contraluz.', en: 'Backlit.' } as T, img: FOTO_SILUETA, grande: FOTO_SILUETA },
    { edad: { es: '30–33 años', en: 'Ages 30–33' } as T, banda: 'Repercusión', detalle: { es: 'Compartiendo cartel con Siniestro Total y tocando ante miles de personas en la Batalla Naval de Vallekas.', en: 'Sharing a bill with Siniestro Total and playing to thousands at the Batalla Naval in Vallekas.' } as T, img: TRAY_VALLEKAS, grande: TRAY_VALLEKAS_G },
    { edad: { es: 'Hoy', en: 'Today' } as T, banda: 'Y siempre, la música', detalle: { es: 'Sigo tocando: el bajo, el piano y lo que se ponga por delante.', en: 'Still playing: the bass, the piano and whatever comes my way.' } as T, img: TRAY_CIERRE, grande: TRAY_CIERRE_G },
  ] as { edad: T; banda: string; detalle: T; img: string; grande: string }[],
};

/** Ficha que recibe Eco. Se genera de los mismos datos que pinta la web. */
export function fichaParaEco(): string {
  const l: Lang = 'es';
  const lineas = [
    `Nombre: ${contacto.nombre}. Ciudad: ${contacto.ciudad[l]}. Cargo: ${hero.cargo[l]}.`,
    `Resumen: ${hero.titular[l]} ${hero.bajada[l]}`,
    `Sobre mí: ${sobreMi.parrafos.map((p) => p[l]).join(' ')}`,
    `Contacto público: LinkedIn ${contacto.linkedin}.`,
    `Responsabilidad en promoCAR: ${responsabilidad.titulo[l]}. ${responsabilidad.intro[l]} Módulos: ${responsabilidad.modulos.join(', ')}. ${responsabilidad.puntos.map((p) => p[l]).join('; ')}.`,
    'Casos destacados en promoCAR:',
    ...casosPromocar.map((c) => `- ${c.titulo[l]}: ${c.problema[l]} ${c.solucion[l]} ${c.resultado[l]}`),
    'Trayectoria:',
    ...trayectoria.map((e) => `- ${e.periodo[l]}: ${e.cargo[l]} en ${e.empresa}. ${e.puntos.map((p) => p[l]).join(' ')}`),
    'Proyectos propios:',
    ...proyectos.map((p) => `- ${p.nombre} (${p.url}, ${p.etiqueta[l]}): ${p.problema[l]} ${p.solucion[l]} ${p.resultado[l]} Stack: ${p.stack.join(', ')}.`),
    `- Laboratorio de apps con IA: ${laboratorio.map((a) => `${a.nombre[l]} (${a.desc[l]}${a.nota ? ' ' + a.nota[l] : ''})`).join('; ')}.`,
    'Formación:',
    ...formacion.map((f) => `- ${f.titulo[l]}, ${f.centro} (${f.cuando[l]}).${f.detalle ? ' ' + f.detalle[l] : ''}`),
    `Competencias: ${competencias.map((c) => `${c.grupo[l]}: ${c.items.join(', ')}`).join('. ')}.`,
    `Idiomas: ${sobreMi.idiomas[l]}. Aficiones: ${sobreMi.aficiones[l]}`,
  ];
  return lineas.join('\n');
}
