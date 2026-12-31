import { useEffect, useRef, useState } from 'react';
import { formatearCifra, obtenerStatsMagica, sustituirCifras, type StatsMagica } from './lib/cifras';
import { anclaDe } from './lib/anclas';
import { FOTO_DIEGO } from './data/fotoDiego';
import { casosPromocar, competencias, contacto, formacion, hero, laboratorio, proyectos, responsabilidad, sobreMi, ticker, trayectoria, type Lang } from './data/perfil';
import { textos, type Textos } from './data/textos';
import { Contadores } from './components/Contadores';
import { PROMOCAR_LOGO } from './data/promocarLogo';
import { KANTAR_LOGO } from './data/kantarLogo';
import { EcoWidget } from './components/EcoWidget';
import { Publico } from './components/Publico';
import { Revelar } from './components/Revelar';
import { useIdioma, useTema, type PrefTema } from './lib/ajustes';
import { useSeccionActiva } from './lib/seccion';

const SECCIONES = ['inicio', 'promocar', 'proyectos', 'trayectoria', 'formacion', 'sobremi', 'contacto'] as const;

const Contenedor = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-5xl px-4 sm:px-6 ${className}`}>{children}</div>
);

const BotonLinkedIn = ({ t }: { t: Textos }) => (
  <a href={contacto.linkedin} target="_blank" rel="noopener" className="inline-flex items-center rounded-pill bg-sunken px-5 py-2.5 text-[15px] font-semibold transition-colors hover:bg-acc-soft hover:text-acc-ink">
    {t.contacto.linkedin} ↗
  </a>
);

function Cabecera({ t, lang, setLang, tema, setTema, activa }: { t: Textos; lang: Lang; setLang: (l: Lang) => void; tema: PrefTema; setTema: (p: PrefTema) => void; activa: string }) {
  const barra = useRef<HTMLSpanElement>(null);
  const siguiente: Record<PrefTema, PrefTema> = { system: 'light', light: 'dark', dark: 'system' };

  useEffect(() => {
    const f = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (barra.current) barra.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    f();
    addEventListener('scroll', f, { passive: true });
    addEventListener('resize', f);
    return () => { removeEventListener('scroll', f); removeEventListener('resize', f); };
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-bg py-3">
      <Contenedor className="flex items-center gap-2 sm:gap-3">
        <a href="#inicio" className="mr-auto text-[15px] font-semibold tracking-tight">Diego de la Calle</a>
        <nav className="hidden gap-1 md:flex">
          {(['proyectos', 'trayectoria', 'formacion', 'sobremi', 'promocar', 'contacto'] as const).map((k) => (
            <a key={k} href={`#${k}`} className={`rounded-pill px-3 py-1.5 text-sm transition-colors ${activa === k ? 'bg-acc-soft text-acc-ink' : 'text-ink-2 hover:bg-sunken hover:text-ink'}`}>{t.nav[k]}</a>
          ))}
        </nav>
        <button onClick={() => setLang(lang === 'es' ? 'en' : 'es')} className="rounded-pill bg-sunken px-3 py-1.5 text-sm font-medium" aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}>
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
        <button onClick={() => setTema(siguiente[tema])} className="rounded-pill bg-sunken px-3 py-1.5 text-sm text-ink-2" title={t.tema[tema]}>
          {t.tema[tema]}
        </button>
      </Contenedor>
      <span ref={barra} aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-pill bg-acc" style={{ transform: 'scaleX(0)' }} />
    </header>
  );
}

function Seccion({ id, modulo, titulo, sub, children }: { id: string; modulo?: string; titulo: string; sub?: string; children: React.ReactNode }) {
  return (
    <section id={id} data-modulo={modulo} className="scroll-mt-16 py-14 sm:py-20">
      <Contenedor>
        <Revelar className="mb-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 items-end gap-[3px]" aria-hidden>
              {[55, 100, 70, 40].map((h, i) => <span key={i} className="barra-t w-1.5 rounded-pill bg-acc" style={{ height: `${h}%`, transitionDelay: `${i * 70}ms` }} />)}
            </span>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{titulo}</h2>
          </div>
          {sub && <p className="mt-3 max-w-2xl text-ink-2">{sub}</p>}
        </Revelar>
        {children}
      </Contenedor>
    </section>
  );
}

function Cinta() {
  return (
    <div aria-hidden className="mascara-lados mt-8 overflow-hidden">
      <div className="ticker text-sm text-ink-3">
        {[0, 1].map((c) => (
          <ul key={c} className={`flex shrink-0 gap-2 pr-2 ${c ? 'ticker-copia' : ''}`}>
            {ticker.map((x) => <li key={x} className="rounded-pill bg-surface px-3.5 py-1.5">{x}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Demo en vivo incrustada: se carga solo cuando el visitante la abre. */
function DemoVivo({ id, url, titulo, t, demoAbierta, setDemoAbierta, permisos, doble }: { id: string; url: string; titulo: string; t: Textos; demoAbierta: string | null; setDemoAbierta: (v: string | null) => void; permisos?: string; doble?: { padres: string; peque: string } }) {
  const abierto = demoAbierta === id;
  const [grande, setGrande] = useState(false);
  useEffect(() => {
    if (!grande) return;
    const alTeclear = (e: KeyboardEvent) => { if (e.key === 'Escape') setGrande(false); };
    addEventListener('keydown', alTeclear);
    return () => removeEventListener('keydown', alTeclear);
  }, [grande]);
  const marco = doble ? (
    <div className="flex min-h-0 flex-1 flex-col gap-px bg-line sm:flex-row">
      {([['padres', doble.padres], ['peque', doble.peque]] as const).map(([k, src]) => (
        <div key={k} className="flex min-h-0 flex-1 flex-col bg-sunken sm:min-w-0">
          <p className="border-b border-line bg-surface px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink-2">{t.demo[k]}</p>
          <iframe src={src} title={`${titulo} — ${t.demo[k]}`} allow={permisos ?? 'autoplay; fullscreen; gamepad'} allowFullScreen className="h-full w-full flex-1 border-0 bg-sunken" />
        </div>
      ))}
    </div>
  ) : <iframe src={url} title={titulo} loading="lazy" allow={permisos ?? 'autoplay; fullscreen; gamepad'} allowFullScreen className="h-full w-full flex-1 border-0 bg-sunken" />;
  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => { if (abierto) setGrande(false); setDemoAbierta(abierto ? null : id); }} aria-expanded={abierto} className="rounded-pill bg-acc-ink px-4 py-2 text-sm font-semibold text-surface">
          {abierto ? t.demo.cerrar : `▶ ${t.demo.probar}`}
        </button>
        {abierto && <button type="button" onClick={() => setGrande(true)} className="rounded-pill bg-sunken px-4 py-2 text-sm font-semibold text-ink-2 hover:text-acc-ink">⛶ {t.demo.grande}</button>}
        {abierto && <a href={url} target="_blank" rel="noopener" className="rounded-pill bg-sunken px-4 py-2 text-sm font-semibold text-ink-2 hover:text-acc-ink">{t.demo.abrir} ↗</a>}
      </div>
      {abierto && (
        <div className={grande ? 'fixed inset-0 z-50 flex flex-col bg-black/90 p-3 sm:p-5' : '-mx-5 mt-3 flex h-[86svh] min-h-[560px] flex-col overflow-hidden border-y border-line bg-sunken sm:-mx-7 sm:rounded-m sm:border-x lg:mx-0'} role={grande ? 'dialog' : undefined} aria-modal={grande || undefined} aria-label={grande ? titulo : undefined}>
          {grande && (
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="truncate text-sm font-semibold text-white">{titulo}</p>
              <button type="button" onClick={() => setGrande(false)} className="rounded-pill bg-white px-4 py-2 text-sm font-semibold text-black">✕ {t.demo.cerrar}</button>
            </div>
          )}
          <div key="marco" className="flex min-h-0 flex-1 overflow-hidden bg-sunken sm:rounded-m">
            {marco}
          </div>
        </div>
      )}
    </div>
  );
}

// Vídeo de YouTube con fachada: enseña la portada y solo carga el reproductor al tocar.
// Así la página no arrastra el iframe de YouTube hasta que alguien quiere verlo.
function ClipYoutube({ id, poster, titulo }: { id: string; poster: string; titulo: string }) {
  const [activo, setActivo] = useState(false);
  if (activo) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={titulo}
        className="aspect-[4/3] w-full"
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => setActivo(true)} aria-label={titulo} className="group relative block w-full cursor-pointer">
      <img src={poster} alt={titulo} loading="lazy" className="aspect-[4/3] w-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-black/60 text-white transition group-hover:bg-black/75">
          <svg viewBox="0 0 24 24" className="ml-1 size-6 fill-current" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </span>
    </button>
  );
}


type FotoGaleria = { src: string; titulo: string; detalle: string };
type EstadoGaleria = { fotos: FotoGaleria[]; indice: number; dir: number } | null;

/** Galería a pantalla completa de «Sobre mí»: la usan la vista principal y la personal. */
function Galeria({ galeria, setGaleria, t }: { galeria: EstadoGaleria; setGaleria: React.Dispatch<React.SetStateAction<EstadoGaleria>>; t: Textos }) {
  const toqueX = useRef<number | null>(null);
  const deslizo = useRef(false);
  const arrastre = useRef<HTMLDivElement>(null);
  const irA = (delta: number) => setGaleria((g) => (g ? { ...g, indice: (g.indice + delta + g.fotos.length) % g.fotos.length, dir: delta } : g));
  const irDirecto = (i: number) => setGaleria((g) => (g ? { ...g, indice: i, dir: i > g.indice ? 1 : -1 } : g));
  useEffect(() => {
    if (!galeria) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGaleria(null);
      if (e.key === 'ArrowRight') irA(1);
      if (e.key === 'ArrowLeft') irA(-1);
    };
    window.addEventListener('keydown', alTeclear);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', alTeclear); document.body.style.overflow = ''; };
  }, [galeria]);
  useEffect(() => {
    if (!galeria) return;
    const n = galeria.fotos.length;
    for (const d of [-1, 1]) { const im = new Image(); im.src = galeria.fotos[(galeria.indice + d + n) % n].src; }
  }, [galeria]);
  if (!galeria) return null;
  return (
  <div className="fixed inset-0 z-[80] flex touch-none flex-col items-center justify-center gap-4 bg-black/90 p-4 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-label={galeria.fotos[galeria.indice].titulo}
    onClick={() => { if (!deslizo.current) setGaleria(null); }}
    onTouchStart={(e) => { toqueX.current = e.touches[0].clientX; if (arrastre.current) arrastre.current.style.transition = 'none'; }}
    onTouchMove={(e) => {
      if (toqueX.current === null || !arrastre.current) return;
      arrastre.current.style.transform = `translateX(${Math.round((e.touches[0].clientX - toqueX.current) * 0.55)}px)`;
    }}
    onTouchEnd={(e) => {
      if (toqueX.current === null) return;
      const dx = e.changedTouches[0].clientX - toqueX.current;
      toqueX.current = null;
      if (arrastre.current) { arrastre.current.style.transition = 'transform .25s ease'; arrastre.current.style.transform = ''; }
      if (Math.abs(dx) > 40) { deslizo.current = true; irA(dx < 0 ? 1 : -1); setTimeout(() => { deslizo.current = false; }, 60); }
    }}>
    <button type="button" onClick={(e) => { e.stopPropagation(); setGaleria(null); }} aria-label={t.sobremi.cerrar} className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white hover:bg-white/20">×</button>
    {galeria.fotos.length > 1 && (
      <>
        <button type="button" onClick={(e) => { e.stopPropagation(); irA(-1); }} aria-label={t.sobremi.anterior} className="absolute left-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 pb-1 text-3xl leading-none text-white transition hover:bg-white/20 active:scale-90">‹</button>
        <button type="button" onClick={(e) => { e.stopPropagation(); irA(1); }} aria-label={t.sobremi.siguiente} className="absolute right-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 pb-1 text-3xl leading-none text-white transition hover:bg-white/20 active:scale-90">›</button>
      </>
    )}
    <div ref={arrastre} className="flex w-full items-center justify-center will-change-transform">
      <img key={galeria.indice} src={galeria.fotos[galeria.indice].src} alt={galeria.fotos[galeria.indice].titulo} style={galeria.dir === 0 ? { animationDuration: '.35s' } : undefined} onClick={(e) => e.stopPropagation()} className={`${galeria.dir === 0 ? 'entra' : galeria.dir > 0 ? 'galeria-der' : 'galeria-izq'} max-h-[78vh] w-auto max-w-full rounded-m object-contain`} />
    </div>
    <div className="max-w-xl text-center" onClick={(e) => e.stopPropagation()}>
      <p className="text-[15px] text-white/85"><span className="font-semibold text-white">{galeria.fotos[galeria.indice].titulo}.</span> {galeria.fotos[galeria.indice].detalle}</p>
      {galeria.fotos.length > 1 && (
        <div className="mt-2.5 flex items-center justify-center gap-3">
          <div className="flex gap-1.5">
            {galeria.fotos.map((f, i) => (
              <button key={i} type="button" onClick={() => irDirecto(i)} aria-label={`${i + 1} / ${galeria.fotos.length}: ${f.titulo}`} className={`h-1.5 rounded-full transition-all duration-300 ${i === galeria.indice ? 'w-5 bg-white' : 'w-1.5 bg-white/35 hover:bg-white/60'}`} />
            ))}
          </div>
          <p className="text-xs font-medium tracking-wide text-white/50">{galeria.indice + 1} / {galeria.fotos.length}</p>
        </div>
      )}
    </div>
  </div>
  );
}

/** La sección de proyectos entera (índice, tarjetas y laboratorio): la misma en las dos vistas. */
function BloqueProyectos({ t, lang, stats, demoAbierta, setDemoAbierta, filtro, setFiltro }: { t: Textos; lang: Lang; stats: StatsMagica | null; demoAbierta: string | null; setDemoAbierta: (v: string | null) => void; filtro: 'todo' | 'app' | 'juego'; setFiltro: (f: 'todo' | 'app' | 'juego') => void }) {
  return (
    <Seccion id="proyectos" modulo="proyectos" titulo={t.proyectos.titulo} sub={t.proyectos.sub}>
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-sm text-ink-2">{t.proyectos.vistazo}</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {proyectos.map((p) => (
              <li key={p.id}>
                <a href={`#pieza-${p.id}`} className="flex h-full items-center gap-3 rounded-m bg-surface px-3.5 py-3 transition-colors hover:bg-acc-soft">
                  {p.logo && <img src={p.logo} alt="" className="size-10 shrink-0 rounded-m object-cover" />}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight">{p.nombre}</span>
                    <span className="block text-xs leading-snug text-ink-2">{p.gancho[lang]}</span>
                  </span>
                </a>
              </li>
            ))}
            {laboratorio.map((a) => (
              <li key={a.nombre.es}>
                <a href={`#pieza-${anclaDe(a.nombre.es)}`} onClick={() => setFiltro('todo')} className="flex h-full items-center gap-3 rounded-m bg-surface px-3.5 py-3 transition-colors hover:bg-acc-soft">
                  {a.imagen ? <img src={a.imagen} alt="" loading="lazy" className="size-10 shrink-0 rounded-m object-cover" /> : <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-m bg-acc-soft text-base font-bold text-acc-ink">{a.nombre.es.charAt(0)}</span>}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight">{a.nombre[lang]}</span>
                    <span className="block text-xs leading-snug text-ink-2">{a.gancho[lang]}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {proyectos.map((p, i) => (
          <Revelar key={p.id}>
            <article id={`pieza-${p.id}`} className={`scroll-mt-24 group grid gap-6 rounded-l bg-surface p-5 sm:p-7 ${p.img ? `lg:grid-cols-2 lg:gap-10 ${i % 2 ? 'lg:[&>figure]:order-first' : ''}` : ''}`}>
              <div>
                <div className="flex items-center gap-3.5">
                  {p.logoVideo
                    ? <video src={p.logoVideo} poster={p.logo} autoPlay muted loop playsInline aria-hidden className="size-12 shrink-0 rounded-m object-cover" />
                    : p.logo && <img src={p.logo} alt="" aria-hidden className="size-12 shrink-0 rounded-m object-cover" />}
                  <div>
                    <p className="text-sm text-ink-3 tnum">{p.periodo} · {p.etiqueta[lang]}</p>
                    <h3 className="mt-0.5 text-2xl font-semibold tracking-tight">{p.nombre}</h3>
                  </div>
                </div>
                <dl className={`mt-5 flex flex-col gap-4 text-[15px] leading-relaxed ${p.img ? '' : 'sm:grid sm:grid-cols-3 sm:gap-6'}`}>
                  {([['problema', p.problema], ['solucion', p.solucion], ['resultado', p.resultado]] as const).map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-sm font-semibold text-acc-ink">{t.proyectos[k]}</dt>
                      <dd className="mt-0.5 text-ink-2">{sustituirCifras(v[lang], stats, lang)}</dd>
                    </div>
                  ))}
                </dl>
                {p.id === 'lineamagica' && stats && (
                  <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-ink-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-acc-ink"><span aria-hidden className="size-2 animate-pulse rounded-full bg-emerald-500" />{t.proyectos.vivo.titulo}</span>
                    <span><strong className="tnum font-semibold text-ink">{formatearCifra(stats.portales, lang)}</strong> {t.proyectos.vivo.portales}</span>
                    <span><strong className="tnum font-semibold text-ink">{formatearCifra(stats.peques, lang)}</strong> {t.proyectos.vivo.peques}</span>
                    <span><strong className="tnum font-semibold text-ink">{formatearCifra(stats.tiktok, lang)}</strong> {t.proyectos.vivo.tiktok}</span>
                    <span><strong className="tnum font-semibold text-ink">{formatearCifra(stats.instagram, lang)}</strong> {t.proyectos.vivo.instagram}</span>
                  </p>
                )}
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                  {p.stack.map((s) => <li key={s} className="rounded-pill bg-sunken px-2.5 py-1 text-xs text-ink-2">{s}</li>)}
                </ul>
                {(p.url || p.repo) && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener" className="inline-flex rounded-pill bg-acc-soft px-4 py-2 text-sm font-semibold text-acc-ink hover:bg-sunken">
                        {t.proyectos.visitar} {p.url.replace(/^https:\/\/(www\.)?/, '')} ↗
                      </a>
                    )}
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener" className="inline-flex rounded-pill bg-sunken px-4 py-2 text-sm font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">
                        {t.proyectos.repo} ↗
                      </a>
                    )}
                  </div>
                )}
                {p.sociales && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.sociales.map((s) => (
                      <a key={s.red} href={s.url} target="_blank" rel="noopener" className="rounded-pill bg-sunken px-3.5 py-1.5 text-sm font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{s.red} ↗</a>
                    ))}
                  </div>
                )}
              </div>
              {p.img && (
                <figure className="self-start overflow-hidden rounded-m bg-sunken">
                  <div aria-hidden className="flex items-center gap-1.5 px-3 py-2">
                    {[0, 1, 2].map((d) => <span key={d} className="size-2 rounded-full bg-ink-3/40" />)}
                    <span className="ml-3 truncate rounded-pill bg-surface px-3 py-0.5 text-[11px] text-ink-3">{p.url?.replace(/^https:\/\/(www\.)?/, '')}</span>
                  </div>
                  <div className={"aspect-[16/10] overflow-hidden " + (p.anchoMovil ? "" : "max-sm:aspect-[9/12]")}>
                    <picture>
                      {p.imgMovil && <source media="(max-width: 640px)" srcSet={p.imgMovil} />}
                      <img src={p.img} alt={p.nombre} loading="lazy" className="h-full w-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.04]" />
                    </picture>
                  </div>
                </figure>
              )}
              {(p.demo || p.demoDoble) && (
                <div className="lg:col-span-2">
                  <DemoVivo id={p.id} url={p.demo ?? p.url ?? p.demoDoble?.padres ?? ''} titulo={p.nombre} t={t} demoAbierta={demoAbierta} setDemoAbierta={setDemoAbierta} permisos={p.permisos} doble={p.demoDoble} />
                </div>
              )}
            </article>
          </Revelar>
        ))}

        <Revelar>
          <div className="rounded-l bg-surface p-5 sm:p-7">
            <h3 className="text-xl font-semibold tracking-tight">{t.proyectos.lab}</h3>
            <p className="mt-1 text-ink-2">{t.proyectos.labSub}</p>
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t.selector.titulo}>
              {([['todo', t.selector.todo], ['app', t.selector.apps], ['juego', t.selector.juegos]] as const).map(([f, etiqueta]) => (
                <button key={f} type="button" onClick={() => setFiltro(f)} aria-pressed={filtro === f} className={`rounded-pill px-3.5 py-1.5 text-sm font-semibold transition-colors ${filtro === f ? 'bg-acc-ink text-surface' : 'bg-sunken text-ink-2 hover:bg-acc-soft hover:text-acc-ink'}`}>{etiqueta}</button>
              ))}
            </div>
            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {laboratorio.filter((a) => filtro === 'todo' || a.tipo === filtro).map((a) => {
                const contenido = (<><span className="font-semibold">{a.nombre[lang]}</span><span className="text-ink-2"> · {a.desc[lang]}</span>{a.nota && <span className="mt-1.5 block w-fit rounded-pill bg-acc-soft px-2 py-0.5 text-xs text-acc-ink">{a.nota[lang]}</span>}</>);
                return (
                  <li key={a.nombre.es} id={`pieza-${anclaDe(a.nombre.es)}`} className={`scroll-mt-24 min-w-0 rounded-m bg-sunken px-4 py-3 text-sm ${demoAbierta === a.nombre.es ? 'sm:col-span-2 lg:col-span-3' : ''}`}>
                    <div className="flex items-center gap-3">
                      {a.imagen ? <img src={a.imagen} alt="" loading="lazy" className="size-11 shrink-0 rounded-m object-cover" /> : <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-m bg-acc-soft text-lg font-bold text-acc-ink">{a.nombre.es.charAt(0)}</span>}
                      <div>{a.url ? <a href={a.url} target="_blank" rel="noopener" className="hover:text-acc-ink">{contenido} ↗</a> : contenido}</div>
                    </div>
                    {a.repo && <p className="mt-2"><a href={a.repo} target="_blank" rel="noopener" className="rounded-pill bg-surface px-2.5 py-1 text-xs font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{t.proyectos.repo} ↗</a></p>}
                    {a.demo && <DemoVivo id={a.nombre.es} url={a.demo} titulo={a.nombre[lang]} t={t} demoAbierta={demoAbierta} setDemoAbierta={setDemoAbierta} permisos={a.permisos} />}
                  </li>
                );
              })}
            </ul>
          </div>
        </Revelar>
      </div>
    </Seccion>
  );
}

/** «Más allá del código»: piezas y trayectoria musical de «Sobre mí», igual en las dos vistas. */
function BloqueFueraCodigo({ t, lang, setGaleria }: { t: Textos; lang: Lang; setGaleria: React.Dispatch<React.SetStateAction<EstadoGaleria>> }) {
  const fotosBloque: FotoGaleria[] = sobreMi.piezas.filter((f) => f.img).map((f) => ({ src: f.img ?? '', titulo: f.titulo[lang], detalle: f.detalle[lang] }));
  const fotosTrayectoria: FotoGaleria[] = sobreMi.trayectoriaMusical.map((p) => ({ src: p.grande, titulo: p.banda, detalle: `${p.edad[lang]} · ${p.detalle[lang]}` }));
  return (
    <>
    {sobreMi.piezas.length > 0 && (
      <>
        <h3 className="mt-10 text-lg font-semibold tracking-tight">{t.sobremi.fuera}</h3>
        <p className="mt-1 text-sm text-ink-3">{t.sobremi.ampliar}</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sobreMi.piezas.map((f) => (
            <li key={f.titulo.es} className="overflow-hidden rounded-m bg-surface">
              {f.youtube && f.poster ? (
                <ClipYoutube id={f.youtube} poster={f.poster} titulo={f.titulo[lang]} />
              ) : (
                <button type="button" onClick={() => setGaleria({ fotos: fotosBloque, indice: fotosBloque.findIndex((x) => x.src === f.img), dir: 0 })} className="block w-full cursor-zoom-in" aria-label={`${t.sobremi.ampliar}: ${f.titulo[lang]}`}>
                  <img src={f.img} alt={f.titulo[lang]} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </button>
              )}
              <p className="px-4 py-3 text-sm text-ink-2"><span className="font-semibold text-ink">{f.titulo[lang]}.</span> {f.detalle[lang]}</p>
            </li>
          ))}
        </ul>
        <h4 className="mt-10 text-base font-semibold tracking-tight">{sobreMi.trayectoriaTitulo[lang]}</h4>
        <ol className="mt-5 space-y-6 border-l border-line pl-6">
          {sobreMi.trayectoriaMusical.map((p, i) => (
            <li key={`${p.banda}-${p.edad.es}`} className="relative flex items-start gap-4">
              <span aria-hidden className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-acc" />
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-baseline gap-x-2.5">
                  <span className="rounded-pill bg-sunken px-2.5 py-0.5 text-xs font-semibold text-acc-ink">{p.edad[lang]}</span>
                  <span className="font-semibold tracking-tight">{p.banda}</span>
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{p.detalle[lang]}</p>
              </div>
              <button type="button" onClick={() => setGaleria({ fotos: fotosTrayectoria, indice: i, dir: 0 })} className="shrink-0 cursor-zoom-in" aria-label={`${t.sobremi.ampliar}: ${p.banda}`}>
                <img src={p.img} alt={p.banda} loading="lazy" className="size-20 rounded-m object-cover sm:size-24" />
              </button>
            </li>
          ))}
        </ol>
      </>
    )}
    </>
  );
}

function CabeceraPersonal({ t, lang, setLang, tema, setTema }: { t: Textos; lang: Lang; setLang: (l: Lang) => void; tema: PrefTema; setTema: (p: PrefTema) => void }) {
  const siguiente: Record<PrefTema, PrefTema> = { system: 'light', light: 'dark', dark: 'system' };
  return (
    <header className="sticky top-0 z-30 bg-bg py-3">
      <Contenedor className="flex items-center gap-2 sm:gap-3">
        <a href="/personal" className="mr-auto text-[15px] font-semibold tracking-tight">Diego de la Calle</a>
        <button onClick={() => setLang(lang === 'es' ? 'en' : 'es')} className="rounded-pill bg-sunken px-3 py-1.5 text-sm font-medium" aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}>
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
        <button onClick={() => setTema(siguiente[tema])} className="rounded-pill bg-sunken px-3 py-1.5 text-sm text-ink-2" title={t.tema[tema]}>
          {t.tema[tema]}
        </button>
      </Contenedor>
    </header>
  );
}

/**
 * Vista personal (/personal): solo los proyectos personales de Diego, con su
 * autodescripción. Sin promoCAR en ninguna forma: ni bloque profesional, ni
 * módulos, ni el asistente (que sabe de promoCAR). Misma fuente de datos que
 * la vista principal: lo que se actualice allí se actualiza aquí solo.
 */
function VistaPersonal() {
  const [lang, setLang] = useIdioma();
  const [tema, setTema] = useTema();
  const [filtro, setFiltro] = useState<'todo' | 'app' | 'juego'>('todo');
  const [demoAbierta, setDemoAbierta] = useState<string | null>(null);
  const [galeria, setGaleria] = useState<EstadoGaleria>(null);
  const [stats, setStats] = useState<StatsMagica | null>(null);
  useEffect(() => { let vivo = true; obtenerStatsMagica().then((st) => { if (vivo) setStats(st); }); return () => { vivo = false; }; }, []);
  const t = textos[lang];
  return (
    <>
      <a href="#contenido" className="saltar-contenido">{t.saltar}</a>
      <CabeceraPersonal t={t} lang={lang} setLang={setLang} tema={tema} setTema={setTema} />
      <main id="contenido">
        <section id="inicio" className="pb-6 pt-4 sm:pt-10">
          <Contenedor className="grid max-w-3xl grid-cols-1 items-center gap-2">
            <div>
              <img src={sobreMi.foto} alt="Diego de la Calle Berzal" className="entra mb-5 size-24 rounded-2xl border border-line object-cover sm:size-28" />
              <p className="entra text-sm font-medium text-acc-ink">Diego de la Calle Berzal</p>
              <h1 className="entra mt-3 text-[2rem] font-semibold leading-[1.06] tracking-tight [animation-delay:80ms] [overflow-wrap:anywhere] min-[400px]:text-4xl sm:text-5xl lg:text-6xl">{t.personal.rol}.</h1>
              <p className="entra mt-5 max-w-xl text-lg leading-relaxed text-ink-2 [animation-delay:160ms]">{t.personal.intro}</p>
              <div className="entra mt-7 flex flex-wrap gap-3 [animation-delay:240ms]">
                <BotonLinkedIn t={t} />
                <a href="#proyectos" className="rounded-pill bg-sunken px-5 py-2.5 text-[15px] font-semibold hover:bg-acc-soft hover:text-acc-ink">{t.personal.ver}</a>
              </div>
            </div>
          </Contenedor>
        </section>

        <BloqueProyectos t={t} lang={lang} stats={stats} demoAbierta={demoAbierta} setDemoAbierta={setDemoAbierta} filtro={filtro} setFiltro={setFiltro} />

        <Seccion id="sobremi" titulo={t.sobremi.titulo}>
          <Revelar>
            <div className="flex max-w-2xl flex-col gap-4">
              {sobreMi.parrafos.slice(1).map((p, i) => (
                <p key={i} className="leading-relaxed text-ink-2">{p[lang]}</p>
              ))}
            </div>
            <p className="mt-5 text-sm"><span className="font-semibold">{t.formacion.idiomas}:</span> <span className="text-ink-2">{sobreMi.idiomas[lang]}</span></p>
            <p className="mt-1 text-sm"><span className="font-semibold">{t.formacion.aficiones}:</span> <span className="text-ink-2">{sobreMi.aficiones[lang]}</span></p>
            <BloqueFueraCodigo t={t} lang={lang} setGaleria={setGaleria} />
          </Revelar>
        </Seccion>

        <Seccion id="contacto" titulo={t.contacto.titulo} sub={t.contacto.sub}>
          <Revelar>
            <div className="flex flex-wrap gap-3">
              <a href={contacto.linkedin} target="_blank" rel="noopener" className="rounded-pill bg-acc-ink px-5 py-2.5 text-[15px] font-semibold text-surface hover:bg-acc-soft hover:text-acc-ink">{t.contacto.linkedin} ↗</a>
            </div>
          </Revelar>
        </Seccion>

        <div className="pb-6">
          <Contenedor>
            <Revelar>
              <div className="flex flex-wrap items-center gap-4 rounded-l bg-surface p-5 sm:p-7">
                <p className="min-w-0 flex-1 text-[15px] leading-relaxed text-ink-2">{t.personal.completo}</p>
                <a href="/" className="rounded-pill bg-acc-ink px-5 py-2.5 text-[15px] font-semibold text-surface hover:bg-acc-soft hover:text-acc-ink">{t.personal.botonCompleto} ↗</a>
              </div>
            </Revelar>
          </Contenedor>
        </div>
      </main>
      <Galeria galeria={galeria} setGaleria={setGaleria} t={t} />
      <footer className="pb-16 sm:pb-20">
        <Contenedor><p className="text-sm text-ink-3">{t.pie} <a href="https://github.com/DiegoCalleB/Portfolio" target="_blank" rel="noopener" className="font-semibold text-ink-2 hover:text-acc-ink">{t.proyectos.repo} ↗</a></p></Contenedor>
      </footer>
    </>
  );
}

function VistaPrincipal() {
  const [lang, setLang] = useIdioma();
  const [tema, setTema] = useTema();
  const [chat, setChat] = useState(false);
  const [filtro, setFiltro] = useState<'todo' | 'app' | 'juego'>('todo');
  const [demoAbierta, setDemoAbierta] = useState<string | null>(null);
  const [galeria, setGaleria] = useState<EstadoGaleria>(null);
  const [stats, setStats] = useState<StatsMagica | null>(null);
  useEffect(() => { let vivo = true; obtenerStatsMagica().then((s) => { if (vivo) setStats(s); }); return () => { vivo = false; }; }, []);
  const irAProyectos = (f: 'todo' | 'app' | 'juego') => { setFiltro(f); document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' }); };
  const activa = useSeccionActiva(SECCIONES);
  const t = textos[lang];
  const [antes, despues] = hero.titular[lang].split(hero.destacado[lang]);

  return (
    <>
      <a href="#contenido" className="saltar-contenido">{t.saltar}</a>
      <Cabecera t={t} lang={lang} setLang={setLang} tema={tema} setTema={setTema} activa={activa} />
      <main id="contenido">
        <section id="inicio" className="pb-6 pt-4 sm:pt-10">
          <Contenedor className="grid max-w-3xl grid-cols-1 items-center gap-2">
            <div>
              <img src={FOTO_DIEGO} alt="Diego de la Calle Berzal" className="entra mb-5 size-24 rounded-full border border-line object-cover sm:size-28" />
              <p className="entra text-sm font-medium text-acc-ink">{hero.cargo[lang]}</p>
              <h1 className="entra mt-3 text-[2rem] font-semibold leading-[1.06] tracking-tight [animation-delay:80ms] [overflow-wrap:anywhere] min-[400px]:text-4xl sm:text-5xl lg:text-6xl">
                {antes}<span className="text-acc">{hero.destacado[lang]}</span>{despues}
              </h1>
              <p className="entra mt-5 max-w-xl text-lg leading-relaxed text-ink-2 [animation-delay:160ms]">{hero.bajada[lang]}</p>
              <div className="entra mt-7 flex flex-wrap gap-3 [animation-delay:240ms]">
                <BotonLinkedIn t={t} />
                <button type="button" onClick={() => setChat(true)} className="rounded-pill bg-sunken px-5 py-2.5 text-[15px] font-semibold hover:bg-acc-soft hover:text-acc-ink">{t.preguntar}</button>
              </div>
              <nav aria-label={t.selector.titulo} className="entra mt-6 flex flex-wrap items-center gap-2 [animation-delay:320ms]">
                <span className="text-sm text-ink-3">{t.selector.titulo}:</span>
                <button type="button" onClick={() => irAProyectos('app')} className="rounded-pill bg-sunken px-3.5 py-1.5 text-sm font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{t.selector.apps}</button>
                <button type="button" onClick={() => irAProyectos('juego')} className="rounded-pill bg-sunken px-3.5 py-1.5 text-sm font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{t.selector.juegos}</button>
                <a href="#promocar" className="rounded-pill bg-sunken px-3.5 py-1.5 text-sm font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{t.selector.promocar}</a>
                <a href="#sobremi" className="rounded-pill bg-sunken px-3.5 py-1.5 text-sm font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{t.selector.sobremi}</a>
              </nav>
            </div>
          </Contenedor>

          <Contenedor className="mt-8"><Contadores lang={lang} /></Contenedor>
          <Cinta />
        </section>

        <BloqueProyectos t={t} lang={lang} stats={stats} demoAbierta={demoAbierta} setDemoAbierta={setDemoAbierta} filtro={filtro} setFiltro={setFiltro} />

        <Seccion id="trayectoria" modulo="trayectoria" titulo={t.trayectoria.titulo} sub={t.trayectoria.sub}>
          <ol className="flex flex-col gap-4">
            {trayectoria.map((e, i) => (
              <Revelar key={i}>
                <li className="grid gap-4 rounded-l bg-surface p-5 sm:grid-cols-[88px_1fr] sm:p-7">
                  <div className="flex items-end gap-3 sm:flex-col sm:items-start">
                    <span className="w-3 rounded-pill" style={{ height: 12 + e.anos * 6, background: `var(--mod-${i + 1})` }} aria-hidden />
                    <span className="text-sm text-ink-2 tnum">{t.trayectoria.anos(e.anos)}</span>
                  </div>
                  <div>
                    <p className="text-sm text-ink-3 tnum">{e.periodo[lang]} · {e.empresa}</p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight">{e.cargo[lang]}</h3>
                    <ul className="mt-3 flex flex-col gap-2 text-[15px] leading-relaxed text-ink-2">
                      {e.puntos.map((p, j) => <li key={j}>{p[lang]}</li>)}
                    </ul>
                  </div>
                </li>
              </Revelar>
            ))}
          </ol>
        </Seccion>

        <Seccion id="formacion" modulo="formacion" titulo={t.formacion.titulo}>
          <Revelar>
            <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
              <ul className="flex flex-col gap-3">
                {formacion.map((f) => (
                  <li key={f.titulo.es} className="rounded-m bg-surface px-5 py-4">
                    <p className="font-semibold">{f.titulo[lang]}</p>
                    <p className="text-sm text-ink-2">{f.centro} · {f.cuando[lang]}</p>
                    {f.detalle && <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{sustituirCifras(f.detalle[lang], stats, lang)}</p>}
                  </li>
                ))}
                <li className="rounded-m bg-surface px-5 py-4 text-sm">
                  <p><span className="font-semibold">{t.formacion.idiomas}:</span> <span className="text-ink-2">{sobreMi.idiomas[lang]}</span></p>
                  <p className="mt-1"><span className="font-semibold">{t.formacion.aficiones}:</span> <span className="text-ink-2">{sobreMi.aficiones[lang]}</span></p>
                </li>
              </ul>
              <div className="flex flex-col gap-4 rounded-l bg-surface p-5 sm:p-7">
                {competencias.map((c) => (
                  <div key={c.grupo.es}>
                    <p className="text-sm font-semibold text-acc-ink">{c.grupo[lang]}</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {c.items.map((s) => <li key={s} className="rounded-pill bg-sunken px-3 py-1 text-sm text-ink-2">{s}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Revelar>
        </Seccion>

        <Seccion id="sobremi" modulo="formacion" titulo={t.sobremi.titulo}>
          <Revelar>
            <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
              <img src={sobreMi.foto} alt="Diego de la Calle Berzal" className="size-28 shrink-0 rounded-2xl border border-line object-cover sm:size-36" />
              <div className="flex max-w-2xl flex-col gap-4">
                {sobreMi.parrafos.map((p, i) => (
                  <p key={i} className={`leading-relaxed ${i === 0 ? 'text-ink' : 'text-ink-2'}`}>{p[lang]}</p>
                ))}
              </div>
            </div>
            <BloqueFueraCodigo t={t} lang={lang} setGaleria={setGaleria} />
          </Revelar>
        </Seccion>

        <Seccion id="promocar" modulo="trayectoria" titulo={t.promocar.titulo} sub={t.promocar.sub}>
          <Revelar className="mb-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-14 items-center rounded-m bg-white px-4 shadow-sm">
                <img src={PROMOCAR_LOGO} alt="promoCAR" loading="lazy" className="h-9 w-auto" />
              </span>
              <span className="flex h-14 items-center rounded-m bg-white px-4 shadow-sm">
                <img src={KANTAR_LOGO} alt="Kantar" loading="lazy" className="h-7 w-auto" />
              </span>
            </div>
          </Revelar>
          <Revelar className="mb-4">
            <div className={`grid gap-6 rounded-l bg-surface p-5 sm:p-7 lg:grid-cols-[1.1fr_1fr] lg:gap-10`}>
              <div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{responsabilidad.titulo[lang]}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{responsabilidad.intro[lang]}</p>
                <p className="mt-5 text-sm font-semibold text-acc-ink">{t.promocar.modulos}</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {responsabilidad.modulos.map((m, k) => (
                    <li key={m} className="flex items-center gap-2 rounded-pill bg-sunken px-3.5 py-1.5 text-sm font-semibold">
                      <span aria-hidden className="h-4 w-1.5 rounded-pill" style={{ background: `var(--mod-${k + 1})` }} />{m}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid content-center gap-5 sm:grid-cols-2">
                {responsabilidad.grupos.map((g) => (
                  <div key={g.titulo.es}>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-acc-ink">{g.titulo[lang]}</h4>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{g.texto[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </Revelar>

          <div className="grid gap-4 lg:grid-cols-3">
            {casosPromocar.map((c, i) => (
              <Revelar key={c.titulo.es} retraso={i * 100} className="h-full">
                <article className="flex h-full flex-col rounded-l bg-surface p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                  <h3 className="text-lg font-semibold tracking-tight">{c.titulo[lang]}</h3>
                  <dl className="mt-4 flex flex-1 flex-col gap-3 text-[15px] leading-relaxed">
                    {([['problema', c.problema], ['solucion', c.solucion], ['resultado', c.resultado]] as const).map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-sm font-semibold text-acc-ink">{k === 'solucion' ? t.promocar.solucion : t.proyectos[k]}</dt>
                        <dd className="mt-0.5 text-ink-2">{sustituirCifras(v[lang], stats, lang)}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
                    {c.stack.map((x) => <li key={x} className="rounded-pill bg-sunken px-2.5 py-1 text-xs text-ink-2">{x}</li>)}
                  </ul>
                </article>
              </Revelar>
            ))}
          </div>
        </Seccion>

        <Seccion id="contacto" titulo={t.contacto.titulo} sub={t.contacto.sub}>
          <Revelar>
            <div className="flex flex-wrap gap-3">
              <a href={contacto.linkedin} target="_blank" rel="noopener" className="rounded-pill bg-acc-ink px-5 py-2.5 text-[15px] font-semibold text-surface hover:bg-acc-soft hover:text-acc-ink">{t.contacto.linkedin} ↗</a>
            </div>
          </Revelar>
        </Seccion>

        <div className="pb-6">
          <Contenedor>
            <Revelar>
              <div className="flex flex-wrap items-center gap-4 rounded-l bg-surface p-5 sm:p-7">
                <p className="min-w-0 flex-1 text-[15px] leading-relaxed text-ink-2">{t.personal.completo}</p>
                <a href="/" className="rounded-pill bg-acc-ink px-5 py-2.5 text-[15px] font-semibold text-surface hover:bg-acc-soft hover:text-acc-ink">{t.personal.botonCompleto} ↗</a>
              </div>
            </Revelar>
          </Contenedor>
        </div>
      </main>
      <Publico />
      <Galeria galeria={galeria} setGaleria={setGaleria} t={t} />
      <EcoWidget abierto={chat} setAbierto={setChat} seccion={activa} t={t} lang={lang} oculto={demoAbierta !== null} />
      <footer className="pb-16 sm:pb-20">
        <Contenedor><p className="text-sm text-ink-3">{t.pie} <a href="https://github.com/DiegoCalleB/Portfolio" target="_blank" rel="noopener" className="font-semibold text-ink-2 hover:text-acc-ink">{t.proyectos.repo} ↗</a></p></Contenedor>
      </footer>
    </>
  );
}

const ES_PERSONAL = typeof window !== 'undefined' && window.location.pathname.replace(/\/+$/, '').replace(/\.html$/, '') === '/personal';

export default function App() {
  return ES_PERSONAL ? <VistaPersonal /> : <VistaPrincipal />;
}
