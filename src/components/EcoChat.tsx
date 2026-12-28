import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/perfil';
import type { Textos } from '../data/textos';
import { respuestaLocal, type Msg } from '../lib/ecoCore';
import { obtenerStatsMagica, type StatsMagica } from '../lib/cifras';
import { FOTO_DIEGO } from '../data/fotoDiego';

const Avatar = () => <img src={FOTO_DIEGO} alt="" aria-hidden className="size-9 shrink-0 select-none rounded-full object-cover" />;

/** Cuerpo del chat de Diego 24/7. */
export function EcoChat({ t, lang }: { t: Textos['eco']; lang: Lang }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [texto, setTexto] = useState('');
  const [cargando, setCargando] = useState(false);
  const [aviso, setAviso] = useState<{ texto: string; tipo: 'limite' | 'error' } | null>(null);
  const [stats, setStats] = useState<StatsMagica | null>(null);
  useEffect(() => { let vivo = true; obtenerStatsMagica().then((s) => { if (vivo) setStats(s); }); return () => { vivo = false; }; }, []);
  const lista = useRef<HTMLDivElement>(null);

  useEffect(() => { lista.current?.scrollTo({ top: lista.current.scrollHeight, behavior: 'smooth' }); }, [msgs, cargando]);
  async function preguntar(pregunta: string) {
    const q = pregunta.trim();
    if (!q || cargando) return;
    const nuevos: Msg[] = [...msgs, { role: 'user', text: q }];
    setMsgs(nuevos); setTexto(''); setAviso(null); setCargando(true);
    // Diego 24/7 responde en el propio navegador, con los datos de esta web: sin claves, sin servidor y sin coste.
    await new Promise((r) => setTimeout(r, 400));
    setMsgs([...nuevos, { role: 'eco', text: respuestaLocal(nuevos, lang, stats) }]);
    setCargando(false);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col px-4 pb-4 sm:px-5 sm:pb-5">
      <div ref={lista} aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
        <div className="flex items-start gap-3">
          <Avatar />
          <p className="rounded-m bg-sunken px-4 py-2.5 text-[15px] leading-relaxed">{t.saludo}</p>
        </div>
        {msgs.map((m, i) =>
          m.role === 'user' ? (
            <p key={i} className="ml-12 self-end rounded-m bg-acc-soft px-4 py-2.5 text-[15px] leading-relaxed text-ink">{m.text}</p>
          ) : (
            <div key={i} className="flex items-start gap-3">
              <Avatar />
              <p className="whitespace-pre-line rounded-m bg-sunken px-4 py-2.5 text-[15px] leading-relaxed">{m.text}</p>
            </div>
          ),
        )}
        {cargando && (
          <div className="ml-12 flex items-center gap-3" role="status">
            <div className="onda-viva flex h-6 items-end gap-1" aria-hidden>
              {[60, 100, 75, 90, 50].map((h, i) => <span key={i} className="w-1.5 rounded-pill bg-acc" style={{ height: `${h}%` }} />)}
            </div>
            <span className="text-sm text-ink-2">{t.pensando}</span>
          </div>
        )}
        {aviso && <p className="ml-12 text-sm text-ink-2">{aviso.texto}</p>}
      </div>

      {msgs.length === 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {t.sugerencias.map((s) => (
            <button key={s} onClick={() => preguntar(s)} className="rounded-pill bg-sunken px-3.5 py-1.5 text-sm text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{s}</button>
          ))}
        </div>
      )}

      <form onSubmit={(e) => { e.preventDefault(); preguntar(texto); }} className="mt-3 flex gap-2">
        <label className="sr-only" htmlFor="eco-input">{t.placeholder}</label>
        <input
          id="eco-input" value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={500} placeholder={t.placeholder} autoComplete="off"
          className="min-w-0 flex-1 rounded-pill bg-sunken px-4 py-2.5 text-[15px] text-ink placeholder:text-ink-3 focus:outline-none focus-visible:outline-2 focus-visible:outline-acc"
        />
        <button type="submit" disabled={cargando || !texto.trim()} className="rounded-pill bg-acc-ink px-5 py-2.5 text-[15px] font-semibold text-surface transition-opacity disabled:opacity-40">{t.enviar}</button>
      </form>
      <p className="mt-2 text-xs text-ink-3">{t.aviso}</p>
    </div>
  );
}
