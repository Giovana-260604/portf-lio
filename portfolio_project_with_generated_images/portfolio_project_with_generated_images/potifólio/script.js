document.addEventListener('DOMContentLoaded', () => {
  const darkButtons = Array.from(document.querySelectorAll('[id^="darkToggle"]'));
  function setTheme(theme){ if(theme === 'dark'){ document.documentElement.setAttribute('data-theme','dark'); darkButtons.forEach(b => b.setAttribute('aria-pressed','true')) } else { document.documentElement.removeAttribute('data-theme'); darkButtons.forEach(b => b.setAttribute('aria-pressed','false')) } localStorage.setItem('theme', theme); }
  darkButtons.forEach(btn => btn.addEventListener('click', () => { const pressed = btn.getAttribute('aria-pressed') === 'true'; setTheme(pressed ? 'light' : 'dark'); }));
  const saved = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(saved);

  const slidesEl = document.getElementById('slides');
  if(slidesEl){
    const slides = Array.from(slidesEl.children);
    let index = 0;
    const indicators = document.getElementById('indicators');
    function goTo(i){ index = (i + slides.length) % slides.length; slidesEl.style.transform = `translateX(-${index * 100}%)`; if(indicators) Array.from(indicators.children).forEach((b,idx)=> b.setAttribute('aria-selected', String(idx===index))); }
    if(indicators){ slides.forEach((_,i)=> { const btn = document.createElement('button'); btn.setAttribute('role','tab'); btn.setAttribute('aria-selected', String(i===0)); btn.addEventListener('click', ()=> goTo(i)); indicators.appendChild(btn); }); }
    const prev = document.getElementById('prevBtn'), next = document.getElementById('nextBtn');
    if(prev) prev.addEventListener('click', ()=> goTo(index-1));
    if(next) next.addEventListener('click', ()=> goTo(index+1));
    const viewport = document.querySelector('.carousel-viewport');
    if(viewport){ viewport.addEventListener('keydown', (e) => { if(e.key==='ArrowLeft') goTo(index-1); if(e.key==='ArrowRight') goTo(index+1); }); viewport.setAttribute('tabindex','0'); }
  }
});
