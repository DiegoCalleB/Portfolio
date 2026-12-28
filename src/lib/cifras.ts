import type { Lang } from '../data/perfil.js';

/** Cifras públicas de Línea Mágica, servidas por su endpoint de estadísticas. */
export interface StatsMagica {
  portales: number;
  familias: number;
  peques: number;
  tiktok: number;
  instagram: number;
}

/** Última foto verificada del endpoint (29 dic 2026): se usa solo si la lectura en vivo falla. */
export const STATS_RESERVA: StatsMagica = { portales: 681, familias: 395, peques: 518, tiktok: 843, instagram: 103 };

const URL_STATS = 'https://www.lineamagica.es/api/stats-public';

let cache: Promise<StatsMagica | null> | null = null;

/** Lee las cifras una sola vez por carga de página; tarjeta y asistente comparten la lectura. */
export function obtenerStatsMagica(): Promise<StatsMagica | null> {
  if (!cache) {
    cache = (async () => {
      try {
        if (typeof fetch !== 'function') return null;
        const ctrl = new AbortController();
        const corte = setTimeout(() => ctrl.abort(), 4000);
        const r = await fetch(URL_STATS, { signal: ctrl.signal });
        clearTimeout(corte);
        if (!r.ok) return null;
        const j = (await r.json()) as Record<string, unknown>;
        const n = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null);
        const s = { portales: n(j.portales), familias: n(j.familias), peques: n(j.peques), tiktok: n(j.tiktok), instagram: n(j.instagram) };
        return Object.values(s).every((v) => v !== null) ? (s as StatsMagica) : null;
      } catch {
        return null;
      }
    })();
  }
  return cache;
}

/** Agrupa los miles a mano (1.234 en español, 1,234 en inglés) para que salga igual en navegador y en tests. */
export function formatearCifra(v: number, lang: Lang): string {
  const sep = lang === 'en' ? ',' : '.';
  return String(Math.trunc(v)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

/** Sustituye las marcas {portales}, {peques}, {familias}, {tiktok} e {instagram} por la cifra viva o la de reserva. */
export function sustituirCifras(texto: string, stats: StatsMagica | null | undefined, lang: Lang): string {
  const s = stats ?? STATS_RESERVA;
  const f = (v: number) => formatearCifra(v, lang);
  return texto
    .replaceAll('{portales}', f(s.portales))
    .replaceAll('{peques}', f(s.peques))
    .replaceAll('{familias}', f(s.familias))
    .replaceAll('{tiktok}', f(s.tiktok))
    .replaceAll('{instagram}', f(s.instagram));
}
