import { useEffect, useRef, useState } from 'react';
import { casosPromocar, competencias, contacto, formacion, hero, laboratorio, lentes, proyectos, responsabilidad, sobreMi, ticker, trayectoria, type Lang, type PerfilVisita } from './data/perfil';
import { textos, type Textos } from './data/textos';
import { Contadores } from './components/Contadores';
import { PROMOCAR_LOGO } from './data/promocarLogo';
import { KANTAR_LOGO } from './data/kantarLogo';
import { EcoWidget } from './components/EcoWidget';
import { Publico } from './components/Publico';
import { Revelar } from './components/Revelar';
import { useIdioma, useTema, type PrefTema } from './lib/ajustes';
import { esParaTi, lenteDesdeBusqueda } from './lib/lentes';
import { useSeccionActiva } from './lib/seccion';

const SECCIONES = ['inicio', 'promocar', 'proyectos', 'trayectoria', 'formacion', 'contacto'] as const;

const Contenedor = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-5xl px-4 sm:px-6 ${className}`}>{children}</div>
);

const BotonCV = ({ lang, t, suave }: { lang: Lang; t: Textos; suave?: boolean }) => (
  <a href={contacto.cv[lang]} download className={`inline-flex items-center rounded-pill px-5 py-2.5 text-[15px] font-semibold transition-colors ${suave ? 'bg-sunken text-ink hover:bg-acc-soft hover:text-acc-ink' : 'bg-acc-ink text-surface'}`}>
    {t.cv}
  </a>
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
          {(['promocar', 'proyectos', 'trayectoria', 'formacion', 'contacto'] as const).map((k) => (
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
function DemoVivo({ id, url, titulo, t, demoAbierta, setDemoAbierta }: { id: string; url: string; titulo: string; t: Textos; demoAbierta: string | null; setDemoAbierta: (v: string | null) => void }) {
  const abierto = demoAbierta === id;
  const [grande, setGrande] = useState(false);
  const marco = <iframe src={url} title={titulo} loading="lazy" allow="autoplay; fullscreen; gamepad; camera; microphone" allowFullScreen className="h-full w-full flex-1 border-0 bg-sunken" />;
  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setDemoAbierta(abierto ? null : id)} aria-expanded={abierto} className="rounded-pill bg-acc-ink px-4 py-2 text-sm font-semibold text-surface">
          {abierto ? t.demo.cerrar : `▶ ${t.demo.probar}`}
        </button>
        {abierto && <button type="button" onClick={() => setGrande(true)} className="rounded-pill bg-sunken px-4 py-2 text-sm font-semibold text-ink-2 hover:text-acc-ink">⛶ {t.demo.grande}</button>}
        {abierto && <a href={url} target="_blank" rel="noopener" className="rounded-pill bg-sunken px-4 py-2 text-sm font-semibold text-ink-2 hover:text-acc-ink">{t.demo.abrir} ↗</a>}
      </div>
      {abierto && !grande && (
        <div className="relative left-1/2 mt-3 flex h-[86svh] min-h-[560px] w-[100vw] max-w-[100vw] -translate-x-1/2 overflow-hidden border-y border-line bg-sunken sm:rounded-m sm:border-x lg:left-0 lg:w-full lg:translate-x-0">
          {marco}
        </div>
      )}
      {abierto && grande && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/90 p-3 sm:p-5" role="dialog" aria-modal="true" aria-label={titulo}>
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="truncate text-sm font-semibold text-white">{titulo}</p>
            <button type="button" onClick={() => setGrande(false)} className="rounded-pill bg-white px-4 py-2 text-sm font-semibold text-black">✕ {t.demo.cerrar}</button>
          </div>
          <div className="flex min-h-0 flex-1 overflow-hidden rounded-m bg-sunken">
            {marco}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useIdioma();
  const [tema, setTema] = useTema();
  const [chat, setChat] = useState(false);
  const [filtro, setFiltro] = useState<'todo' | 'app' | 'juego'>('todo');
  const [demoAbierta, setDemoAbierta] = useState<string | null>(null);
  const [lente, setLente] = useState<PerfilVisita | null>(() => lenteDesdeBusqueda(window.location.search));
  const [copiado, setCopiado] = useState(false);
  const elegirLente = (v: PerfilVisita | null) => { setLente(v); setCopiado(false); const u = new URL(window.location.href); if (v) u.searchParams.set('ver', v); else u.searchParams.delete('ver'); window.history.replaceState(null, '', u); };
  const copiarVista = async () => { try { await navigator.clipboard.writeText(window.location.href); setCopiado(true); } catch { /* el portapapeles puede no estar disponible */ } };
  const irAProyectos = (f: 'todo' | 'app' | 'juego') => { setFiltro(f); document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' }); };
  const activa = useSeccionActiva(SECCIONES);
  const t = textos[lang];
  const [antes, despues] = hero.titular[lang].split(hero.destacado[lang]);

  return (
    <>
      <Cabecera t={t} lang={lang} setLang={setLang} tema={tema} setTema={setTema} activa={activa} />
      <main>
        <section id="inicio" className="pb-6 pt-4 sm:pt-10">
          <Contenedor className="grid max-w-3xl grid-cols-1 items-center gap-2">
            <div>
              <p className="entra text-sm font-medium text-acc-ink">{hero.cargo[lang]}</p>
              <h1 className="entra mt-3 text-[2rem] font-semibold leading-[1.06] tracking-tight [animation-delay:80ms] [overflow-wrap:anywhere] min-[400px]:text-4xl sm:text-5xl lg:text-6xl">
                {antes}<span className="text-acc">{hero.destacado[lang]}</span>{despues}
              </h1>
              <p className="entra mt-5 max-w-xl text-lg leading-relaxed text-ink-2 [animation-delay:160ms]">{hero.bajada[lang]}</p>
              <div className="entra mt-7 flex flex-wrap gap-3 [animation-delay:240ms]">
                <BotonCV lang={lang} t={t} />
                <BotonLinkedIn t={t} />
                <button type="button" onClick={() => setChat(true)} className="rounded-pill bg-sunken px-5 py-2.5 text-[15px] font-semibold hover:bg-acc-soft hover:text-acc-ink">{t.preguntar}</button>
                <a href="#contacto" className="rounded-pill px-3 py-2.5 text-[15px] font-semibold text-ink-2 hover:text-acc-ink">{t.escribeme}</a>
              </div>
              <nav aria-label={t.selector.titulo} className="entra mt-6 flex flex-wrap items-center gap-2 [animation-delay:320ms]">
                <span className="text-sm text-ink-3">{t.selector.titulo}:</span>
                <a href="#promocar" className="rounded-pill bg-sunken px-3.5 py-1.5 text-sm font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{t.selector.promocar}</a>
                <button type="button" onClick={() => irAProyectos('app')} className="rounded-pill bg-sunken px-3.5 py-1.5 text-sm font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{t.selector.apps}</button>
                <button type="button" onClick={() => irAProyectos('juego')} className="rounded-pill bg-sunken px-3.5 py-1.5 text-sm font-semibold text-ink-2 transition-colors hover:bg-acc-soft hover:text-acc-ink">{t.selector.juegos}</button>
              </nav>
              <div className="entra mt-4 flex flex-wrap items-center gap-2 [animation-delay:400ms]" role="group" aria-label={t.lente.titulo}>
                <span className="text-sm text-ink-3">{t.lente.titulo}</span>
                {(Object.keys(lentes) as PerfilVisita[]).map((k) => (
                  <button key={k} type="button" onClick={() => elegirLente(lente === k ? null : k)} aria-pressed={lente === k} className={`rounded-pill px-3.5 py-1.5 text-sm font-semibold transition-colors ${lente === k ? 'bg-acc-ink text-surface' : 'bg-sunken text-ink-2 hover:bg-acc-soft hover:text-acc-ink'}`}>{lentes[k].etiqueta[lang]}</button>
                ))}
                {lente && <button type="button" onClick={() => elegirLente(null)} className="rounded-pill px-3 py-1.5 text-sm font-semibold text-ink-2 hover:text-acc-ink">{t.lente.todo}</button>}
              </div>
              {lente && (
                <div className="entra mt-4 max-w-xl rounded-l bg-acc-soft p-4 [animation-delay:80ms]">
                  <p className="text-[15px] leading-relaxed text-ink-2">{lentes[lente].texto[lang]}</p>
                  <button type="button" onClick={copiarVista} className="mt-3 rounded-pill bg-surface px-3.5 py-1.5 text-sm font-semibold text-acc-ink shadow-sm hover:bg-sunken">{copiado ? t.lente.copiado : t.lente.copiar}</button>
                </div>
              )}
            </div>
          </Contenedor>

          <Contenedor className="mt-8"><Contadores lang={lang} /></Contenedor>
          <Cinta />
        </section>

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
            <div className={`grid gap-6 rounded-l bg-surface p-5 sm:p-7 lg:grid-cols-[1.1fr_1fr] lg:gap-10 ${lente === 'datos' ? 'ring-2 ring-acc' : ''}`}>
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
                        <dd className="mt-0.5 text-ink-2">{v[lang]}</dd>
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

        <Seccion id="proyectos" modulo="proyectos" titulo={t.proyectos.titulo} sub={t.proyectos.sub}>
          <div className="flex flex-col gap-6">
            {proyectos.map((p, i) => (
              <Revelar key={p.id}>
                <article className={`group grid gap-6 rounded-l bg-surface p-5 sm:p-7 ${p.img ? `lg:grid-cols-2 lg:gap-10 ${i % 2 ? 'lg:[&>figure]:order-first' : ''}` : ''} ${lente ? (esParaTi(p.perfiles, lente) ? 'ring-2 ring-acc' : 'opacity-60') : ''}`}>
                  <div>
                    <p className="text-sm text-ink-3 tnum">{p.periodo} · {p.etiqueta[lang]}{esParaTi(p.perfiles, lente) && <span className="ml-2 rounded-pill bg-acc-soft px-2 py-0.5 text-xs font-semibold text-acc-ink">{t.lente.paraTi}</span>}</p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.nombre}</h3>
                    <dl className={`mt-5 flex flex-col gap-4 text-[15px] leading-relaxed ${p.img ? '' : 'sm:grid sm:grid-cols-3 sm:gap-6'}`}>
                      {([['problema', p.problema], ['solucion', p.solucion], ['resultado', p.resultado]] as const).map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-sm font-semibold text-acc-ink">{t.proyectos[k]}</dt>
                          <dd className="mt-0.5 text-ink-2">{v[lang]}</dd>
                        </div>
                      ))}
                    </dl>
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                      {p.stack.map((s) => <li key={s} className="rounded-pill bg-sunken px-2.5 py-1 text-xs text-ink-2">{s}</li>)}
                    </ul>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener" className="mt-6 inline-flex rounded-pill bg-acc-soft px-4 py-2 text-sm font-semibold text-acc-ink hover:bg-sunken">
                        {t.proyectos.visitar} {p.url.replace(/^https:\/\/(www\.)?/, '')} ↗
                      </a>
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
                  {p.demo && (
                    <div className="lg:col-span-2">
                      <DemoVivo id={p.id} url={p.demo} titulo={p.nombre} t={t} demoAbierta={demoAbierta} setDemoAbierta={setDemoAbierta} />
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
                      <li key={a.nombre.es} className={`min-w-0 rounded-m bg-sunken px-4 py-3 text-sm ${demoAbierta === a.nombre.es ? 'sm:col-span-2 lg:col-span-3' : ''} ${lente ? (esParaTi(a.perfiles, lente) ? 'ring-2 ring-acc' : 'opacity-60') : ''}`}>
                        <div className="flex items-center gap-3">
                          {a.imagen ? <img src={a.imagen} alt="" loading="lazy" className="size-11 shrink-0 rounded-m object-cover" /> : <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-m bg-acc-soft text-lg font-bold text-acc-ink">{a.nombre.es.charAt(0)}</span>}
                          <div>{a.url ? <a href={a.url} target="_blank" rel="noopener" className="hover:text-acc-ink">{contenido} ↗</a> : contenido}</div>
                        </div>
                        {a.demo && <DemoVivo id={a.nombre.es} url={a.demo} titulo={a.nombre[lang]} t={t} demoAbierta={demoAbierta} setDemoAbierta={setDemoAbierta} />}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Revelar>
          </div>
        </Seccion>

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

        <Seccion id="contacto" titulo={t.contacto.titulo} sub={t.contacto.sub}>
          <Revelar>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${contacto.email}`} className="rounded-pill bg-acc-ink px-5 py-2.5 text-[15px] font-semibold text-surface">{t.contacto.email}</a>
              <a href={contacto.linkedin} target="_blank" rel="noopener" className="rounded-pill bg-sunken px-5 py-2.5 text-[15px] font-semibold hover:bg-acc-soft hover:text-acc-ink">{t.contacto.linkedin} ↗</a>
              <BotonCV lang={lang} t={t} suave />
            </div>
          </Revelar>
        </Seccion>
      </main>
      <Publico />
      <EcoWidget abierto={chat} setAbierto={setChat} seccion={activa} t={t} lang={lang} oculto={demoAbierta !== null} />
      <footer className="pb-16 sm:pb-20">
        <Contenedor><p className="text-sm text-ink-3">{t.pie}</p></Contenedor>
      </footer>
    </>
  );
}
