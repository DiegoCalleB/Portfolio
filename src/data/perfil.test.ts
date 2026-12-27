import { describe, expect, it } from 'vitest';
import { competencias, contacto, contadores, fichaParaEco, laboratorio, lentes, proyectos, responsabilidad, ticker, type PerfilVisita } from './perfil';

const PERFILES: PerfilVisita[] = ['datos', 'producto', 'juegos'];
const esHttps = (u?: string) => u === undefined || u.startsWith('https://');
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
      expect(esHttps(p.demo)).toBe(true);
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
      expect(esHttps(a.demo)).toBe(true);
      expect(perfilesValidos(a.perfiles)).toBe(true);
    }
  });
});

describe('vistas por perfil', () => {
  it('las lentes son exactamente las tres vistas, con etiqueta y texto', () => {
    expect(Object.keys(lentes).sort()).toEqual([...PERFILES].sort());
    for (const k of PERFILES) {
      expect(lentes[k].etiqueta.es.length).toBeGreaterThan(0);
      expect(lentes[k].etiqueta.en.length).toBeGreaterThan(0);
      expect(lentes[k].texto.es.length).toBeGreaterThan(0);
      expect(lentes[k].texto.en.length).toBeGreaterThan(0);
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
  it('los CV cuelgan de /cv/ y el email es un email', () => {
    expect(contacto.cv.es.startsWith('/cv/')).toBe(true);
    expect(contacto.cv.es.endsWith('.pdf')).toBe(true);
    expect(contacto.cv.en.startsWith('/cv/')).toBe(true);
    expect(contacto.cv.en.endsWith('.pdf')).toBe(true);
    expect(contacto.email).toContain('@');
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
    expect(ficha).toContain(contacto.email);
    expect(ficha).toContain('BandManager.io');
    expect(ficha).not.toMatch(/\+34/);
    expect(ficha).not.toMatch(/\b\d{9}\b/);
    expect(ficha).not.toContain('660');
  });
});
