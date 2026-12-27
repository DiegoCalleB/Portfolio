import type { PerfilVisita } from '../data/perfil';

const VALIDAS: readonly string[] = ['datos', 'producto', 'juegos'];

/** Lee la vista por perfil del parámetro ?ver= (p. ej. «?ver=datos»). Un valor desconocido equivale a no traer vista. */
export function lenteDesdeBusqueda(busqueda: string): PerfilVisita | null {
  const v = new URLSearchParams(busqueda).get('ver');
  return v !== null && VALIDAS.includes(v) ? (v as PerfilVisita) : null;
}

/** ¿La pieza es «para ti» con esta vista activa? Sin vista activa nada se marca ni se atenúa. */
export function esParaTi(perfiles: PerfilVisita[] | undefined, lente: PerfilVisita | null): boolean {
  return lente !== null && (perfiles?.includes(lente) ?? false);
}
