/**
 * Anclas de las piezas del portfolio: del nombre a un id estable para poder
 * enlazar cada tarjeta desde el índice «De un vistazo».
 * 'Línea Mágica' → 'linea-magica'; '¿Pero qué dices?' → 'pero-que-dices'.
 */
export function anclaDe(nombre: string): string {
  return nombre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
