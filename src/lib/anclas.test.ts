import { describe, expect, it } from 'vitest';
import { anclaDe } from './anclas';

describe('anclaDe', () => {
  it('pasa los nombres reales del portfolio a anclas limpias', () => {
    expect(anclaDe('Línea Mágica')).toBe('linea-magica');
    expect(anclaDe('¿Pero qué dices?')).toBe('pero-que-dices');
    expect(anclaDe('Gestión Familiar (¡Hecho!)')).toBe('gestion-familiar-hecho');
    expect(anclaDe('BandManager.io')).toBe('bandmanager-io');
    expect(anclaDe('MyAIronCoach')).toBe('myaironcoach');
    expect(anclaDe('Muebles 3D')).toBe('muebles-3d');
    expect(anclaDe("Silvestre's Restaurants")).toBe('silvestre-s-restaurants');
  });
});
