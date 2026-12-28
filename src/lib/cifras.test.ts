import { describe, expect, it } from 'vitest';
import { STATS_RESERVA, sustituirCifras, type StatsMagica } from './cifras';
import { formacion, proyectos } from '../data/perfil';

const vivas: StatsMagica = { portales: 702, familias: 401, peques: 533, tiktok: 901, instagram: 110 };

describe('sustituirCifras', () => {
  it('pone las cifras vivas cuando llegan', () => {
    expect(sustituirCifras('Más de {portales} portales y {peques} peques, {tiktok} en TikTok', vivas, 'es'))
      .toBe('Más de 702 portales y 533 peques, 901 en TikTok');
  });
  it('sin lectura en vivo usa la reserva verificada', () => {
    expect(sustituirCifras('{tiktok} seguidores', null, 'es')).toBe(`${STATS_RESERVA.tiktok} seguidores`);
    expect(sustituirCifras('{portales} portales', undefined, 'es')).toBe(`${STATS_RESERVA.portales} portales`);
  });
  it('agrupa los miles según el idioma', () => {
    const mil: StatsMagica = { ...vivas, portales: 1234 };
    expect(sustituirCifras('{portales}', mil, 'es')).toBe('1.234');
    expect(sustituirCifras('{portales}', mil, 'en')).toBe('1,234');
  });
  it('no toca el texto sin marcas', () => {
    expect(sustituirCifras('Sin cifras aquí.', vivas, 'es')).toBe('Sin cifras aquí.');
  });
});

describe('las cifras de Línea Mágica no van escritas a mano (orden de Diego: en vivo o casi)', () => {
  const lm = proyectos.find((p) => p.id === 'lineamagica');
  it('el resultado de la tarjeta usa las marcas', () => {
    expect(lm?.resultado.es).toContain('{portales}');
    expect(lm?.resultado.es).toContain('{peques}');
    expect(lm?.resultado.es).toContain('{tiktok}');
    expect(lm?.resultado.en).toContain('{portales}');
    expect(lm?.resultado.en).toContain('{tiktok}');
  });
  it('el detalle del máster de marketing usa la marca de TikTok', () => {
    const marketing = formacion.find((f) => f.titulo.es.includes('Marketing'));
    expect(marketing?.detalle?.es).toContain('{tiktok}');
    expect(marketing?.detalle?.en).toContain('{tiktok}');
  });
});
