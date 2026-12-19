 'use strict';
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav-links');
function fecharMenu(){if(!nav)return;nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menu');}
if(toggle&&nav){toggle.addEventListener('click',()=>{const aberto=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(aberto));toggle.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',fecharMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){fecharMenu();toggle.focus();}});
document.addEventListener('pointerdown',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target))fecharMenu();});}
const dialog=document.querySelector('#lightbox'),photos=[...document.querySelectorAll('[data-lightbox]')];let current=0,lastFocus;
const stage=dialog.querySelector('.photo-stage'),lightboxImage=stage.querySelector('img'),zoomIn=dialog.querySelector('.zoom-in'),zoomOut=dialog.querySelector('.zoom-out'),zoomLevel=dialog.querySelector('.zoom-level');
let scale=1;
function applyZoom(next=1){
  scale=Math.min(3,Math.max(1,next));
  const fit=Math.min(stage.clientWidth/(lightboxImage.naturalWidth||1),stage.clientHeight/(lightboxImage.naturalHeight||1),1);
  stage.classList.toggle('is-zoomed',scale>1);
  lightboxImage.style.width=scale>1?`${lightboxImage.naturalWidth*fit*scale}px`:'';
  zoomLevel.textContent=`${Math.round(scale*100)}%`;
  zoomIn.disabled=scale>=3;zoomOut.disabled=scale<=1;
  stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2;
}
function showPhoto(i){current=(i+photos.length)%photos.length;const b=photos[current];applyZoom(1);lightboxImage.src=b.dataset.lightbox;lightboxImage.alt=b.dataset.caption;dialog.querySelector('p').textContent=`${current+1} / ${photos.length} — ${b.dataset.caption}`;}
function openPhoto(i,trigger){if(i<0)return;lastFocus=trigger;showPhoto(i);dialog.showModal();document.body.style.overflow='hidden';applyZoom(1);dialog.querySelector('.close-dialog').focus();}
photos.forEach((b,i)=>b.addEventListener('click',()=>openPhoto(i,b)));
document.querySelectorAll('[data-open-photo]').forEach(b=>b.addEventListener('click',()=>openPhoto(photos.findIndex(p=>p.dataset.lightbox===b.dataset.openPhoto),b)));
zoomIn.addEventListener('click',()=>applyZoom(scale+.5));zoomOut.addEventListener('click',()=>applyZoom(scale-.5));dialog.querySelector('.zoom-reset').addEventListener('click',()=>applyZoom(1));
lightboxImage.addEventListener('load',()=>applyZoom(scale));window.addEventListener('resize',()=>{if(dialog.open)applyZoom(scale)});
dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog.querySelector('.photo-prev').addEventListener('click',()=>showPhoto(current-1));dialog.querySelector('.photo-next').addEventListener('click',()=>showPhoto(current+1));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{document.body.style.overflow='';lastFocus?.focus({preventScroll:true});});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&scale===1)showPhoto(current-1);if(e.key==='ArrowRight'&&scale===1)showPhoto(current+1);});
let drag=null;
stage.addEventListener('pointerdown',e=>{if(scale<=1||e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,y:e.clientY,left:stage.scrollLeft,top:stage.scrollTop};stage.setPointerCapture(e.pointerId);stage.classList.add('is-dragging');e.preventDefault();});
stage.addEventListener('pointermove',e=>{if(drag){stage.scrollLeft=drag.left+drag.x-e.clientX;stage.scrollTop=drag.top+drag.y-e.clientY;}});
function stopDrag(){drag=null;stage.classList.remove('is-dragging');}stage.addEventListener('pointerup',stopDrag);stage.addEventListener('pointercancel',stopDrag);stage.addEventListener('lostpointercapture',stopDrag);
const backToStart=document.querySelector('.back-to-start');function updateBack(){backToStart.classList.toggle('is-hidden',window.scrollY<280);}window.addEventListener('scroll',updateBack,{passive:true});updateBack();
const videos=[...document.querySelectorAll('video')];videos.forEach(v=>v.addEventListener('play',()=>videos.forEach(other=>{if(other!==v)other.pause();})));
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.body.classList.add('js-ready');const obs=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('reveal');obs.unobserve(e.target);}},{threshold:.12});document.querySelectorAll('.topic-list,.contact-inner').forEach(el=>obs.observe(el));}

// Navegação por toque na galeria.
let touchStartX=0,touchStartY=0;
lightboxImage.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].clientX;touchStartY=e.changedTouches[0].clientY;},{passive:true});
lightboxImage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchStartX,dy=e.changedTouches[0].clientY-touchStartY;if(scale===1&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)showPhoto(current+(dx<0?1:-1));},{passive:true});

// Tópicos: um aberto por vez, abre pelo endereço (#fotos, #videos...) e pausa vídeos ao fechar.
const topics=[...document.querySelectorAll('details.topic')];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
topics.forEach(t=>t.addEventListener('toggle',()=>{if(t.open){topics.forEach(o=>{if(o!==t)o.open=false;});requestAnimationFrame(()=>{const top=t.getBoundingClientRect().top;if(top<0||top>innerHeight*.5)t.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});});}else t.querySelectorAll('video').forEach(v=>v.pause());}));
function openFromHash(h){const el=h&&h.length>1?document.getElementById(decodeURIComponent(h.slice(1))):null;if(!el)return;const t=el.matches('details.topic')?el:el.closest('details.topic');if(t){t.open=true;t.scrollIntoView({block:'start'});}}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>setTimeout(()=>openFromHash(a.getAttribute('href')))));
window.addEventListener('hashchange',()=>openFromHash(location.hash));if(location.hash)openFromHash(location.hash);
const moreBtn=document.querySelector('.show-more'),grid=document.getElementById('gallery-grid');
if(moreBtn&&grid)moreBtn.addEventListener('click',()=>{const open=grid.classList.toggle('is-collapsed')===false;moreBtn.setAttribute('aria-expanded',String(open));moreBtn.textContent=open?moreBtn.dataset.less:moreBtn.dataset.more;});
