'use strict';
/* Chácara do Correia — v4 */
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Menu (celular e tablet) ---------- */
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
function fecharMenu() {
  if (!menu.classList.contains('open')) return;
  menu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}
menuBtn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(aberto));
  if (aberto) menu.querySelector('a').focus({ preventScroll: true });
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', fecharMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { fecharMenu(); menuBtn.focus(); } });
document.addEventListener('pointerdown', e => { if (menu.classList.contains('open') && !menu.contains(e.target) && !menuBtn.contains(e.target)) fecharMenu(); });
matchMedia('(min-width: 1025px)').addEventListener('change', fecharMenu);

/* ---------- Destaca no menu o assunto que está na tela ---------- */
const navLinks = [...document.querySelectorAll('[data-nav]')];
if ('IntersectionObserver' in window) {
  const ativo = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) navLinks.forEach(a => {
        const aqui = a.dataset.nav === e.target.id;
        a.classList.toggle('is-here', aqui);
        if (aqui) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(a => { const s = document.getElementById(a.dataset.nav); if (s) ativo.observe(s); });
}

/* ---------- Galeria: mostrar mais fotos ---------- */
const grid = document.getElementById('gallery-grid');
const moreBtn = document.querySelector('.show-more');
if (grid && moreBtn) {
  moreBtn.addEventListener('click', () => {
    const aberto = grid.classList.toggle('is-collapsed') === false;
    moreBtn.setAttribute('aria-expanded', String(aberto));
    moreBtn.querySelector('span').textContent = aberto ? moreBtn.dataset.less : moreBtn.dataset.more;
    if (aberto) grid.querySelector('.g-extra .g-photo')?.focus({ preventScroll: true });
    else grid.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });
  });
}

/* ---------- Ampliação de fotos ---------- */
const dialog = document.getElementById('lightbox');
const photos = [...document.querySelectorAll('[data-lightbox]')];
const stage = dialog.querySelector('.photo-stage');
const lightboxImage = stage.querySelector('img');
const zoomIn = dialog.querySelector('.zoom-in'), zoomOut = dialog.querySelector('.zoom-out'), zoomLevel = dialog.querySelector('.zoom-level');
let current = 0, lastFocus, scale = 1;
function applyZoom(next = 1) {
  scale = Math.min(3, Math.max(1, next));
  const fit = Math.min(stage.clientWidth / (lightboxImage.naturalWidth || 1), stage.clientHeight / (lightboxImage.naturalHeight || 1), 1);
  stage.classList.toggle('is-zoomed', scale > 1);
  lightboxImage.style.width = scale > 1 ? `${lightboxImage.naturalWidth * fit * scale}px` : '';
  zoomLevel.textContent = `${Math.round(scale * 100)}%`;
  zoomIn.disabled = scale >= 3; zoomOut.disabled = scale <= 1;
  stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
  stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
}
function showPhoto(i) {
  current = (i + photos.length) % photos.length;
  const b = photos[current];
  applyZoom(1);
  lightboxImage.src = b.dataset.lightbox;
  lightboxImage.alt = b.dataset.caption;
  dialog.querySelector('p').textContent = `Foto ${current + 1} de ${photos.length} — ${b.dataset.caption}`;
}
function openPhoto(i, trigger) {
  if (i < 0) return;
  lastFocus = trigger; showPhoto(i);
  dialog.showModal(); document.body.style.overflow = 'hidden';
  applyZoom(1); dialog.querySelector('.close-dialog').focus();
}
photos.forEach((b, i) => b.addEventListener('click', () => openPhoto(i, b)));
document.querySelectorAll('[data-open-photo]').forEach(b => b.addEventListener('click', () => openPhoto(photos.findIndex(p => p.dataset.lightbox === b.dataset.openPhoto), b)));
zoomIn.addEventListener('click', () => applyZoom(scale + .5));
zoomOut.addEventListener('click', () => applyZoom(scale - .5));
dialog.querySelector('.zoom-reset').addEventListener('click', () => applyZoom(1));
lightboxImage.addEventListener('load', () => applyZoom(scale));
window.addEventListener('resize', () => { if (dialog.open) applyZoom(scale); });
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.querySelector('.photo-prev').addEventListener('click', () => showPhoto(current - 1));
dialog.querySelector('.photo-next').addEventListener('click', () => showPhoto(current + 1));
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { document.body.style.overflow = ''; lastFocus?.focus({ preventScroll: true }); });
dialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' && scale === 1) showPhoto(current - 1);
  if (e.key === 'ArrowRight' && scale === 1) showPhoto(current + 1);
});
let drag = null;
stage.addEventListener('pointerdown', e => {
  if (scale <= 1 || e.pointerType !== 'mouse' || e.button !== 0) return;
  drag = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop };
  stage.setPointerCapture(e.pointerId); stage.classList.add('is-dragging'); e.preventDefault();
});
stage.addEventListener('pointermove', e => { if (drag) { stage.scrollLeft = drag.left + drag.x - e.clientX; stage.scrollTop = drag.top + drag.y - e.clientY; } });
function stopDrag() { drag = null; stage.classList.remove('is-dragging'); }
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => stage.addEventListener(ev, stopDrag));
let tx = 0, ty = 0;
lightboxImage.addEventListener('touchstart', e => { tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY; }, { passive: true });
lightboxImage.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if (scale === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) showPhoto(current + (dx < 0 ? 1 : -1));
}, { passive: true });

/* ---------- Vídeos: só um tocando por vez ---------- */
const videos = [...document.querySelectorAll('video')];
videos.forEach(v => v.addEventListener('play', () => videos.forEach(o => { if (o !== v) o.pause(); })));

/* ---------- Botão "Topo" ---------- */
const back = document.querySelector('.back-to-start');
function updateBack() { back.classList.toggle('is-hidden', scrollY < 400); }
addEventListener('scroll', updateBack, { passive: true }); updateBack();

/* ---------- Entrada suave dos blocos ao rolar ---------- */
if ('IntersectionObserver' in window && !calmo) {
  const alvos = document.querySelectorAll('.guide-head,.guide-list li,.sec-head,.area,.gallery,.videos,.local,.plan-card,.faq,.contact-in');
  alvos.forEach(el => el.classList.add('rv'));
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: .08, rootMargin: '0px 0px -40px 0px' });
  alvos.forEach(el => obs.observe(el));
}

/* ---------- Voltar ao topo: sobe até o começo e coloca o foco no início ---------- */
document.querySelectorAll('[data-topo]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  scrollTo({ top: 0, behavior: calmo ? 'auto' : 'smooth' });
  history.replaceState(null, '', location.pathname);
  document.querySelector('.brand').focus({ preventScroll: true });
}));
