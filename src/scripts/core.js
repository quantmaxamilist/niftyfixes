// Site-wide behaviour: smooth scroll, reveals, header, menu, page transitions, cursor.
// Every page-specific element is null-checked so this runs clean on all pages.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ── smooth scroll ─────────────────────────────────────────────────────── */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
if (import.meta.env.DEV) window.__nf = { lenis, ScrollTrigger, gsap };
export const scroller = {
  stop: () => lenis && lenis.stop(),
  start: () => lenis && lenis.start(),
  to: (target, opts = {}) => (lenis ? lenis.scrollTo(target, { offset: -90, duration: 1, ...opts }) : (typeof target === 'number' ? window.scrollTo(0, target) : target.scrollIntoView())),
};
window.__nfScroll = scroller;

/* ── reveals: class toggles only, transform + opacity ──────────────────── */
const revealEls = [...document.querySelectorAll('[data-reveal], [data-rule]')];
const show = (el) => el.classList.add('is-in');
if (reduce || !('IntersectionObserver' in window)) revealEls.forEach(show);
else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
  revealEls.forEach((el) => io.observe(el));
  // sweep: a fast scroll must never leave content hidden above the fold line
  let sweepT = 0;
  const sweep = () => {
    const h = window.innerHeight;
    for (const el of revealEls) if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < h) { show(el); io.unobserve(el); }
  };
  window.addEventListener('scroll', () => { clearTimeout(sweepT); sweepT = setTimeout(sweep, 140); }, { passive: true });
}

/* ── header ────────────────────────────────────────────────────────────── */
const header = document.querySelector('[data-header]');
const actions = document.querySelector('[data-actions]');
if (header) {
  if (document.querySelector('main[data-solid-header]')) header.classList.add('is-solid');
  let last = -1;
  const onScroll = () => {
    const y = window.scrollY;
    const s = y > 24;
    if (s !== (last > 24)) header.classList.toggle('is-scrolled', s);
    if (actions) actions.classList.toggle('is-on', y > window.innerHeight * 0.55);
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── mobile menu ───────────────────────────────────────────────────────── */
const burger = document.querySelector('[data-burger]');
const menu = document.querySelector('[data-menu]');
if (burger && menu) {
  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); scroller.stop(); header && header.classList.add('is-solid'); }
    else { menu.classList.remove('is-open'); setTimeout(() => { menu.hidden = true; }, 300); scroller.start(); if (header && !document.querySelector('main[data-solid-header]')) header.classList.remove('is-solid'); }
  };
  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') setOpen(false); });
  window.matchMedia('(min-width: 1021px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
}

/* ── page transitions: ≤0.35s out, 0.4s in, never wait on media ────────── */
const panel = document.querySelector('[data-transition]');
const enter = () => {
  if (!panel) return;
  if (root.classList.contains('is-entering')) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      panel.style.transition = 'transform 0.4s cubic-bezier(0.65,0,0.35,1)';
      panel.style.transform = 'translateY(-100%)';
      root.classList.remove('is-entering');
      setTimeout(() => { panel.style.transition = 'none'; panel.style.transform = ''; }, 450);
    }));
  }
};
enter();
window.addEventListener('pageshow', (e) => { if (e.persisted && panel) { panel.style.transition = 'none'; panel.style.transform = ''; root.classList.remove('is-entering', 'is-leaving'); } });
if (panel && !reduce) {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download') || a.dataset.noTransition !== undefined) return;
    let url; try { url = new URL(a.href, location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    const samePage = url.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '');
    if (samePage) {
      if (url.hash) { const t = document.getElementById(url.hash.slice(1)); if (t) { e.preventDefault(); scroller.to(t); history.replaceState(null, '', url.hash); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); } }
      return;
    }
    e.preventDefault();
    try { sessionStorage.setItem('nf-nav', '1'); } catch {}
    root.classList.add('is-leaving');
    panel.style.transition = 'transform 0.3s cubic-bezier(0.7,0,0.84,0)';
    panel.style.transform = 'translateY(0)';
    setTimeout(() => { location.href = url.href; }, 300);
  });
}
// arriving on a #hash from another page
if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => scroller.to(t, { immediate: true }), 60); }

/* ── cursor: 24px ring + 6px dot, grows to 40px on links ───────────────── */
const cursor = document.querySelector('[data-cursor]');
if (cursor && fine && !reduce) {
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3.out' });
  cursor.classList.add('is-hidden');
  window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); cursor.classList.remove('is-hidden'); }, { passive: true });
  document.addEventListener('pointerover', (e) => { cursor.classList.toggle('is-link', !!(e.target.closest && e.target.closest('a, button, [role="button"], input, select, textarea, label, summary'))); }, { passive: true });
  document.addEventListener('pointerleave', () => cursor.classList.add('is-hidden'));
} else if (cursor) cursor.remove();

/* ── refresh ScrollTrigger only if the page height really changed after fonts ── */
if (document.fonts && document.fonts.ready) {
  const h0 = document.documentElement.scrollHeight;
  document.fonts.ready.then(() => { if (Math.abs(document.documentElement.scrollHeight - h0) > 4) ScrollTrigger.refresh(); });
}
