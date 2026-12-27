import { describe, expect, it } from 'vitest';
import { esParaTi, lenteDesdeBusqueda } from './lentes';

describe('lenteDesdeBusqueda', () => {
  it('acepta las tres vistas válidas', () => {
    expect(lenteDesdeBusqueda('?ver=datos')).toBe('datos');
    expect(lenteDesdeBusqueda('?ver=producto')).toBe('producto');
    expect(lenteDesdeBusqueda('?ver=juegos')).toBe('juegos');
  });
  it('convive con otros parámetros', () => {
    expect(lenteDesdeBusqueda('?utm=x&ver=datos&lang=es')).toBe('datos');
  });
  it('un valor desconocido o ausente es no traer vista', () => {
    expect(lenteDesdeBusqueda('?ver=Datos')).toBeNull();
    expect(lenteDesdeBusqueda('?ver=prensa')).toBeNull();
    expect(lenteDesdeBusqueda('?ver=')).toBeNull();
    expect(lenteDesdeBusqueda('?otra=1')).toBeNull();
    expect(lenteDesdeBusqueda('')).toBeNull();
  });
});

describe('esParaTi', () => {
  it('marca solo las piezas de la vista activa', () => {
    expect(esParaTi(['producto'], 'producto')).toBe(true);
    expect(esParaTi(['datos', 'juegos'], 'datos')).toBe(true);
    expect(esParaTi(['producto'], 'datos')).toBe(false);
  });
  it('sin vista activa o sin perfiles, nada se marca', () => {
    expect(esParaTi(['producto'], null)).toBe(false);
    expect(esParaTi(undefined, 'datos')).toBe(false);
    expect(esParaTi([], 'datos')).toBe(false);
  });
});
