import { initField } from './field';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Theme toggle */
$('[data-theme-toggle]')?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('mk-theme', next); } catch {}
});

/* Header state + mobile menu */
const header = $('[data-header]');
const onScroll = () => header?.classList.toggle('scrolled', scrollY > 24);
onScroll(); addEventListener('scroll', onScroll, { passive: true });

const menu = $('[data-menu]');
const menuBtn = $('[data-menu-toggle]');
const setMenu = (open: boolean) => {
  menu?.classList.toggle('open', open);
  menu?.setAttribute('aria-hidden', String(!open));
  menuBtn?.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};
menuBtn?.addEventListener('click', () => setMenu(!menu?.classList.contains('open')));
$$('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

/* Scroll reveal */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal]').forEach((el) => io.observe(el));

/* Active nav link */
const links = $$<HTMLAnchorElement>('[data-nav]');
if (links.length) {
  const ids = links.map((l) => l.dataset.nav!);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle('active', l.dataset.nav === e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ids.forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  const hero = document.getElementById('overview');
  if (hero) new IntersectionObserver(([e]) => { if (e.isIntersecting) links.forEach((l) => l.classList.remove('active')); }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
}

/* Count-up metrics */
const fmt = (n: number) => n.toLocaleString('en-US');
$$<HTMLElement>('[data-count]').forEach((el) => {
  const target = Number(el.dataset.count);
  if (!target || Number.isNaN(target)) return;
  const pre = el.dataset.prefix ?? '', suf = el.dataset.suffix ?? '';
  const final = el.textContent ?? '';
  if (reduce) return;
  el.textContent = `${pre}0${suf}`;
  const obs = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    const t0 = performance.now(), dur = 1400;
    const tick = (t: number) => {
      const k = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - k, 3);
      el.textContent = k < 1 ? `${pre}${fmt(Math.round(target * eased))}${suf}` : final;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
  obs.observe(el);
});

/* Card spotlight (delegated) */
document.addEventListener('pointermove', (e) => {
  const card = (e.target as Element).closest?.<HTMLElement>('.spot');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
});

/* Statement: words light up with scroll */
const stmt = $('[data-words]');
if (stmt && !reduce) {
  const words = $$('.w', stmt);
  const update = () => {
    const r = stmt.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.35)));
    const lit = Math.round(p * words.length * 1.08);
    words.forEach((w, i) => w.classList.toggle('lit', i < lit));
  };
  update(); addEventListener('scroll', update, { passive: true }); addEventListener('resize', update);
} else if (stmt) { $$('.w', stmt).forEach((w) => w.classList.add('lit')); }

/* Hero: tilt flattens on scroll + particle field */
const report = $('[data-report]');
const stage = $('[data-showcase]');
const loadReport = () => {
  if (!report || report.classList.contains('loaded')) return;
  report.classList.add('loaded');
  $$<HTMLElement>('[data-rcount]', report).forEach((el, i) => {
    const target = Number(el.dataset.rcount);
    if (!target || Number.isNaN(target)) return;
    const pre = el.dataset.prefix ?? '', suf = el.dataset.suffix ?? '', final = el.textContent ?? '';
    el.textContent = `${pre}0${suf}`;
    const t0 = performance.now() + 250 + i * 110, dur = 1500;
    const tick = (t: number) => {
      const k = Math.min(Math.max((t - t0) / dur, 0), 1), ez = 1 - Math.pow(1 - k, 3);
      el.textContent = k < 1 ? `${pre}${fmt(Math.round(target * ez))}${suf}` : final;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
};
if (report && reduce) report.classList.add('loaded');
if (report && stage && !reduce) {
  const narrow = () => innerWidth < 900;
  let raf = 0;
  const rise = () => {
    raf = 0;
    const r = stage.getBoundingClientRect();
    const vh = innerHeight;
    // 0 when the report just peeks above the fold, 1 once it has stood fully upright
    // long, gentle scroll range: the report starts ~80% laid back and stands up slowly
    const p = Math.min(1, Math.max(0, (vh * 0.97 - r.top) / (vh * 0.97 - vh * 0.1)));
    const e = p * p * (3 - 2 * p); // smoothstep: soft start, soft landing
    const maxTilt = narrow() ? 52 : 68;
    report.style.setProperty('--tilt', `${(maxTilt * (1 - e)).toFixed(2)}deg`);
    report.style.setProperty('--sc', (0.8 + 0.2 * e).toFixed(4));
    report.style.setProperty('--ty', '0px');
    stage.style.setProperty('--p', e.toFixed(3));
    if (!report.classList.contains('loaded') && p > 0.62) loadReport();
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(rise); };
  rise(); addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue);
}
const field = $<HTMLCanvasElement>('[data-field]');
if (field) initField(field);

/* Case-study tabs (drill-through viewer) */
const tabs = $$<HTMLButtonElement>('[data-cs-tab]');
const panels = $$('[data-cs-panel]');
const pick = (slug: string) => {
  tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.csTab === slug)));
  panels.forEach((p) => (p.hidden = p.dataset.csPanel !== slug));
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pick(t.dataset.csTab!));
  t.addEventListener('keydown', (e) => {
    const n = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const nx = tabs[(i + n + tabs.length) % tabs.length];
    nx.focus(); pick(nx.dataset.csTab!);
  });
});

/* Work filter + search */
const grid = $('[data-grid]');
if (grid) {
  const cards = $$<HTMLElement>('.work', grid);
  const chips = $$<HTMLButtonElement>('[data-filter]');
  const search = $<HTMLInputElement>('[data-search]');
  const empty = $('[data-empty]');
  const live = $('[data-live]');
  let cat = 'All';
  const apply = () => {
    const q = (search?.value ?? '').trim().toLowerCase();
    let shown = 0;
    cards.forEach((c) => {
      const ok = (cat === 'All' || c.dataset.cat === cat) && (!q || (c.dataset.text ?? '').includes(q));
      const was = !c.hidden;
      c.hidden = !ok;
      if (ok) { shown++; if (!was && !reduce) { c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); } }
    });
    empty?.classList.toggle('show', shown === 0);
    if (live) live.textContent = `${shown} ${shown === 1 ? 'item' : 'items'} shown`;
  };
  chips.forEach((b) => b.addEventListener('click', () => {
    cat = b.dataset.filter!;
    chips.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    apply();
  }));
  search?.addEventListener('input', apply);
}
