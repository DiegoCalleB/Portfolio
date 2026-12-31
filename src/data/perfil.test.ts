import { describe, expect, it } from 'vitest';
import { competencias, contacto, contadores, fichaParaEco, formacion, laboratorio, proyectos, responsabilidad, sobreMi, parrafosPersonal, ticker, type PerfilVisita } from './perfil';
import { anclaDe } from '../lib/anclas';
import { textos } from './textos';

const PERFILES: PerfilVisita[] = ['datos', 'producto', 'juegos'];
const esHttps = (u?: string) => u === undefined || u.startsWith('https://');
// Las demos externas van por https; las integradas viven en /demos/ dentro del propio portfolio (vía decidida por Diego el 30 dic: demo sin despliegue aparte).
const esDemoValida = (u?: string) => u === undefined || u.startsWith('https://') || u.startsWith('/demos/');
const perfilesValidos = (ps?: PerfilVisita[]) => ps === undefined || ps.every((p) => PERFILES.includes(p));

describe('proyectos', () => {
  it('ids únicos y fichas completas en los dos idiomas', () => {
    expect(new Set(proyectos.map((p) => p.id)).size).toBe(proyectos.length);
    for (const p of proyectos) {
      expect(p.nombre.length).toBeGreaterThan(0);
      expect(p.problema.es.length).toBeGreaterThan(0);
      expect(p.problema.en.length).toBeGreaterThan(0);
      expect(p.solucion.es.length).toBeGreaterThan(0);
      expect(p.solucion.en.length).toBeGreaterThan(0);
      expect(p.resultado.es.length).toBeGreaterThan(0);
      expect(p.resultado.en.length).toBeGreaterThan(0);
      expect(p.stack.length).toBeGreaterThan(0);
    }
  });
  it('enlaces y demos siempre https, y perfiles dentro de las tres vistas', () => {
    for (const p of proyectos) {
      expect(esHttps(p.url)).toBe(true);
      expect(esDemoValida(p.demo)).toBe(true);
      expect(perfilesValidos(p.perfiles)).toBe(true);
      for (const s of p.sociales ?? []) expect(esHttps(s.url)).toBe(true);
    }
  });
});

describe('laboratorio', () => {
  it('cada pieza es app o juego, con descripción en los dos idiomas', () => {
    for (const a of laboratorio) {
      expect(['app', 'juego']).toContain(a.tipo);
      expect(a.desc.es.length).toBeGreaterThan(0);
      expect(a.desc.en.length).toBeGreaterThan(0);
      expect(esHttps(a.url)).toBe(true);
      expect(esDemoValida(a.demo)).toBe(true);
      expect(perfilesValidos(a.perfiles)).toBe(true);
    }
  });
});


describe('promoCAR', () => {
  it('las cuatro áreas de responsabilidad están completas', () => {
    expect(responsabilidad.grupos).toHaveLength(4);
    for (const g of responsabilidad.grupos) {
      expect(g.titulo.es.length).toBeGreaterThan(0);
      expect(g.texto.es.length).toBeGreaterThan(0);
      expect(g.texto.en.length).toBeGreaterThan(0);
    }
  });
  it('los puntos cuentan el matching, el scraping promocional y Azure Content Understanding', () => {
    const todo = responsabilidad.puntos.map((p) => p.es.toLowerCase()).join(' ');
    expect(todo).toContain('matching');
    expect(todo).toContain('scraping');
    expect(todo).toContain('azure content understanding');
  });
});

describe('competencias y cinta', () => {
  it('grupos con items, y Azure Content Understanding con su nombre', () => {
    for (const c of competencias) expect(c.items.length).toBeGreaterThan(0);
    expect(competencias.flatMap((c) => c.items).join(' ')).toContain('Azure Content Understanding');
  });
  it('la cinta no repite tecnologías y trae Azure Content Understanding', () => {
    expect(new Set(ticker).size).toBe(ticker.length);
    expect(ticker).toContain('Azure Content Understanding');
  });
});

describe('contacto y contadores', () => {
  it('el LinkedIn enlazado es el perfil de Diego', () => {
    expect(contacto.linkedin).toBe('https://www.linkedin.com/in/diego-de-la-calle-berzal/');
  });
  it('sin email ni descarga de CV en el contacto (decisión de Diego, 28 dic)', () => {
    expect('cv' in contacto).toBe(false);
    expect('email' in contacto).toBe(false);
  });
  it('contadores positivos y etiquetados en los dos idiomas', () => {
    for (const c of contadores) {
      expect(c.valor).toBeGreaterThan(0);
      expect(c.etiqueta.es.length).toBeGreaterThan(0);
      expect(c.etiqueta.en.length).toBeGreaterThan(0);
    }
  });
});

describe('fichaParaEco', () => {
  it('lleva el contacto público y ningún teléfono', () => {
    const ficha = fichaParaEco();
    expect(ficha).toContain(contacto.linkedin);
    expect(ficha).not.toContain('gmail');
    expect(ficha).toContain('BandManager.io');
    expect(ficha).not.toMatch(/\+34/);
    expect(ficha).not.toMatch(/\b\d{9}\b/);
    expect(ficha).not.toContain('660');
  });
});

describe('formación con su aplicación práctica', () => {
  it('el máster de desarrollo cuenta que su proyecto final fue BandManager', () => {
    const f = formacion.find((x) => x.titulo.es.includes('Desarrollo'));
    expect(f?.detalle?.es).toContain('BandManager.io');
  });
  it('el máster de marketing cuenta lo aplicado y conseguido en Línea Mágica', () => {
    const f = formacion.find((x) => x.titulo.es.includes('Marketing'));
    expect(f?.detalle?.es).toContain('Línea Mágica');
    expect(f?.detalle?.es).toContain('SEO');
    expect(f?.detalle?.es).toContain('nueve publicaciones en ocho medios');
  });
});

describe('enlaces a repos de GitHub (norma de Diego: solo públicos y sin datos sensibles)', () => {
  const conRepo = [...proyectos.filter((p) => p.repo).map((p) => p.repo!), ...laboratorio.filter((a) => a.repo).map((a) => a.repo!)];
  it('todos los repos enlazados son de su cuenta de GitHub', () => {
    expect(conRepo.length).toBeGreaterThan(0);
    for (const r of conRepo) expect(r).toMatch(/^https:\/\/github\.com\/DiegoCalleB\/[\w-]+$/);
  });
  it('Línea Mágica enlaza a su repo público', () => {
    expect(proyectos.find((p) => p.id === 'lineamagica')?.repo).toContain('Juicio-navide-o');
  });
  it('sin repo donde hay datos sensibles o de terceros: barbería, Restaurantes, ¡Hecho! y La Cueva', () => {
    expect(proyectos.find((p) => p.id === 'barberia')?.repo).toBeUndefined();
    expect(proyectos.find((p) => p.id === 'bandmanager')?.repo).toBeUndefined();
    for (const n of ['Restaurants', 'Gestión Familiar (¡Hecho!)', 'La Cueva', 'Muebles 3D']) {
      expect(laboratorio.find((a) => a.nombre.es.includes(n))?.repo).toBeUndefined();
    }
  });
});

describe('permisos de las demos: cada una pide solo lo que necesita', () => {
  it('solo la demo de Línea Mágica puede usar el micrófono', () => {
    const conMicro = proyectos.filter((p) => p.permisos?.includes('microphone')).map((p) => p.id);
    expect(conMicro).toEqual(['lineamagica']);
    expect(laboratorio.some((a) => a.permisos?.includes('microphone'))).toBe(false);
  });
  it('solo la demo de la barbería puede usar la cámara', () => {
    const conCamara = proyectos.filter((p) => p.permisos?.includes('camera')).map((p) => p.id);
    expect(conCamara).toEqual(['barberia']);
    expect(laboratorio.some((a) => a.permisos?.includes('camera'))).toBe(false);
  });
});

describe('Línea Mágica nombra a ElevenLabs (sus voces son el producto)', () => {
  it('la tarjeta lo dice en la solución y en el stack, en los dos idiomas', () => {
    const lm = proyectos.find((p) => p.id === 'lineamagica');
    expect(lm?.solucion.es).toContain('ElevenLabs');
    expect(lm?.solucion.en).toContain('ElevenLabs');
    expect(lm?.stack).toContain('ElevenLabs');
  });
});

describe('la sección «Sobre mí»', () => {
  it('tiene su historia en los dos idiomas y sin datos de su familia', () => {
    expect(sobreMi.parrafos.length).toBeGreaterThanOrEqual(3);
    for (const p of sobreMi.parrafos) {
      expect(p.es.length).toBeGreaterThan(40);
      expect(p.en.length).toBeGreaterThan(40);
    }
    const todo = sobreMi.parrafos.map((p) => p.es + ' ' + p.en).join(' ');
    expect(todo).not.toContain('Emma');
    expect(todo).not.toContain('Alba');
    expect(todo).toContain('Arritmia');
    // Recorte de Diego (31 dic): el inventario de aficiones no vive en los párrafos.
    expect(todo).not.toContain('malabares');
    expect(todo).not.toContain('ping pong');
    expect(fichaParaEco()).toContain('Sobre mí:');
  });
  it('la foto de «Sobre mí» es la desenfadada, no la formal de LinkedIn', () => {
    expect(sobreMi.foto.startsWith('data:image/webp;base64,')).toBe(true);
  });
  it('«Más allá del código»: solo música — Arritmia, Platea, el Bernabéu, la silueta y el piano; los malabares salieron en el recorte personal del 31 dic', () => {
    expect(sobreMi.piezas).toHaveLength(5);
    expect(sobreMi.piezas.map((f) => f.titulo.es)).toEqual(['Arritmia', 'La big band', 'El Bernabéu', 'En escena', 'El piano']);
    const video = sobreMi.piezas[1];
    expect(video.youtube).toBe('5vgPn5KvN2E');
    expect(video.poster?.startsWith('data:image/webp;base64,')).toBe(true);
    for (const f of [sobreMi.piezas[0], sobreMi.piezas[2], sobreMi.piezas[3], sobreMi.piezas[4]]) {
      expect(f.img?.startsWith('data:image/webp;base64,')).toBe(true);
    }
    // En Arritmia iba a los teclados (corrección de Diego, 30 dic), no al bajo.
    expect(sobreMi.piezas[0].detalle.es).toContain('teclados');
    for (const f of sobreMi.piezas) {
      expect(f.titulo.en.length).toBeGreaterThan(0);
      expect(f.detalle.es.length).toBeGreaterThan(0);
      expect(f.detalle.en.length).toBeGreaterThan(0);
    }
  });

  it('la trayectoria musical abre en Arritmia: la parada de THC salió del portfolio por decisión de Diego (30 dic)', () => {
    expect(sobreMi.trayectoriaMusical.map((p) => p.banda)).toEqual(['Arritmia', 'Limando', 'Walter Sax Big Band', 'Walter Sax Big Band', 'Repercusión', 'Y siempre, la música']);
    expect(sobreMi.trayectoriaMusical.map((p) => p.edad.es)).toEqual(['15–17 años', '20 años', '25 años', '25 años', '30–33 años', 'Hoy']);
    for (const p of sobreMi.trayectoriaMusical) {
      expect(p.img.startsWith('data:image/webp;base64,')).toBe(true);
      // Cada parada lleva su versión grande: las fotos se pueden ampliar (pedido de Diego, 30 dic).
      expect(p.grande.startsWith('data:image/webp;base64,')).toBe(true);
      expect(p.detalle.en.length).toBeGreaterThan(0);
    }
  });
});

describe('la demo de ¡Hecho!', () => {
  it('apunta a la ruta pública /demo de su propia app, con la nota de datos ficticios', () => {
    const hecho = laboratorio.find((a) => a.nombre.es.includes('¡Hecho!'));
    expect(hecho?.demo).toBe('https://yaestahecho.up.railway.app/demo');
    expect(hecho?.nota?.es).toContain('datos ficticios');
  });
});

describe('las dos apps rescatadas: Armario Virtual y MyAIronCoach', () => {
  it('están en el laboratorio con su repo público y su demo integrada en el portfolio', () => {
    const espejo = laboratorio.find((a) => a.nombre.es === 'Armario Virtual');
    const coach = laboratorio.find((a) => a.nombre.es === 'MyAIronCoach');
    expect(espejo?.repo).toContain('Armario_virtual');
    expect(coach?.repo).toContain('MyAIronCoach');
    expect(espejo?.nota?.es).toBe('Demo integrada, datos ficticios');
    expect(coach?.nota?.es).toBe('Demo integrada, datos ficticios');
    expect(espejo?.demo).toBe('/demos/armario-virtual/');
    expect(coach?.demo).toBe('/demos/myaironcoach/');
  });
  it('Armario Virtual no se vende como fin de máster: el TFM de Diego fue BandManager (corrección suya)', () => {
    const espejo = laboratorio.find((a) => a.nombre.es === 'Armario Virtual');
    expect(espejo?.desc.es).not.toContain('fin de máster');
    expect(espejo?.desc.en).not.toContain('final project');
    expect(espejo?.desc.es).toContain('visión artificial');
  });
});

describe('cada producto con su logo y su marca (norma de Diego)', () => {
  it('solo BandManager lleva el logo animado en vídeo, y apunta a su webm', () => {
    for (const p of proyectos) {
      if (p.id === 'bandmanager') expect(p.logoVideo).toBe('/bandmanager-login-animation.webm');
      else expect(p.logoVideo, p.id).toBeUndefined();
    }
  });
  it('todos los proyectos llevan imagen: marca real o la visual propia de su producto (exigencia de Diego del 29 dic)', () => {
    for (const p of proyectos) {
      expect(p.logo, p.id).toBeTruthy();
    }
  });
  it('todas las piezas del laboratorio llevan imagen: marca real, arte del producto o su monograma (exigencia de Diego del 29 dic)', () => {
    for (const a of laboratorio) {
      expect(a.imagen, a.nombre.es).toBeTruthy();
    }
  });
});

describe('la demo doble de Línea Mágica (panel de padres + pantalla del peque)', () => {
  it('apunta a las dos vistas oficiales del portal demo compartido', () => {
    const lm = proyectos.find((p) => p.id === 'lineamagica');
    expect(lm?.demoDoble).toEqual({
      padres: 'https://www.lineamagica.es/embed/demo/portfolio/padres',
      peque: 'https://www.lineamagica.es/embed/demo/portfolio/peque',
    });
    expect(lm?.demo).toBeUndefined();
  });
  it('es la única demo doble del portfolio', () => {
    expect(proyectos.filter((p) => p.demoDoble).map((p) => p.id)).toEqual(['lineamagica']);
  });

  it('cada pieza tiene su gancho corto para el índice «De un vistazo», en los dos idiomas', () => {
    for (const p of proyectos) {
      expect(p.gancho.es.length).toBeGreaterThan(8);
      expect(p.gancho.en.length).toBeGreaterThan(8);
    }
    for (const a of laboratorio) {
      expect(a.gancho.es.length).toBeGreaterThan(8);
      expect(a.gancho.en.length).toBeGreaterThan(8);
    }
  });

  it('las anclas del índice son únicas: cada tarjeta lleva a un sitio distinto', () => {
    const anclas = [...proyectos.map((p) => p.id), ...laboratorio.map((a) => anclaDe(a.nombre.es))];
    expect(new Set(anclas).size).toBe(anclas.length);
  });
});

describe('vista personal (/personal)', () => {
  it('la autodescripción es la exacta de Diego, en sus palabras', () => {
    expect(textos.es.personal.rol).toBe('Analista, desarrollador, creador de contenido, marketing digital');
    expect(textos.en.personal.rol.length).toBeGreaterThan(0);
    expect(textos.es.personal.intro.length).toBeGreaterThan(0);
  });

  it('muestra las 14 piezas personales: 3 proyectos y 11 del laboratorio', () => {
    expect(proyectos.length + laboratorio.length).toBe(14);
  });

  it('sin promoCAR ni Kantar en nada de lo que la vista personal enseña', () => {
    // El primer párrafo de «Sobre mí» es el de promoCAR: la vista personal lo salta a propósito.
    expect(sobreMi.parrafos[0].es).toContain('promoCAR');
    const visible = JSON.stringify({
      proyectos, laboratorio,
      parrafos: sobreMi.parrafos.slice(1),
      piezas: sobreMi.piezas, trayectoriaMusical: sobreMi.trayectoriaMusical,
      idiomas: sobreMi.idiomas,
      personal: [textos.es.personal, textos.en.personal],
      ui: [textos.es.proyectos, textos.es.sobremi, textos.es.contacto, textos.es.pie],
    });
    expect(visible).not.toContain('promoCAR');
    expect(visible).not.toContain('Kantar');
  });
});

describe('la vista personal recorta más que la principal (decisión de Diego, 31 dic)', () => {
  it('sus párrafos no llevan promoCAR ni la frase del piano, y la principal sí la conserva', () => {
    expect(parrafosPersonal).toHaveLength(2);
    const txt = parrafosPersonal.map((p) => p.es + ' ' + p.en).join(' ');
    expect(txt).toContain('Arritmia');
    expect(txt.toLowerCase()).not.toContain('piano');
    expect(txt).not.toContain('promoCAR');
    expect(sobreMi.parrafos[2].es).toContain('El piano lo toco desde los 6 años.');
  });
});
