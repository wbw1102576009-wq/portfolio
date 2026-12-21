// Shared project controls. Static links and the native disclosure also work offline.
(() => {
  const bar = document.querySelector('.folio-bar');
  const end = document.querySelector('.folio-end');
  if (!bar || !end) return;
  const menu = bar.querySelector('.folio-menu');
  const toggle = menu.querySelector('summary');
  const progress = bar.querySelector('.folio-progress');
  const back = bar.querySelector('.folio-back');
  const mobileRail = document.querySelector('#srMobileBtn');
  const key = 'wb:portfolio-entry';

  // The two homepage chapters both open 01. Respect the entrance and its scroll offset.
  try {
    const entry = JSON.parse(sessionStorage.getItem(key));
    if (bar.dataset.project === '01' && entry?.id === 'results') {
      document.querySelectorAll('.folio-back').forEach(a => a.href = 'index.html#results');
    }
  } catch {}
  function closeOutside(e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  }
  document.addEventListener('click', closeOutside, true);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    toggle.focus({preventScroll:true});
  });
  window.addEventListener('pagehide', () => { menu.open = false; });

  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('.folio-end a, .folio-bar a');
    if (!link || link.target === '_blank') return;
    if (link.matches('.folio-top')) {
      e.preventDefault();
      if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
      back.focus({preventScroll:true});
      window.scrollTo({top:0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      return;
    }
    // An explicit destination (e.g. contact) takes priority over an earlier card.
    if (link.pathname.endsWith('/index.html')) {
      try {
        const entry = JSON.parse(sessionStorage.getItem(key));
        if (entry && '#' + entry.id !== link.hash) sessionStorage.removeItem(key);
      } catch {}
    }
  });

  let frame = 0;
  function measure() {
    frame = 0;
    const range = document.documentElement.scrollHeight - innerHeight;
    const ratio = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
    progress.style.transform = 'scaleX(' + ratio + ')';
    if (mobileRail) {
      const atEnd = end.getBoundingClientRect().top < innerHeight - 12;
      mobileRail.classList.toggle('folio-away', atEnd);
      if (atEnd && mobileRail.getAttribute('aria-expanded') === 'true') mobileRail.click();
    }
  }
  function update() {
    if (!frame) frame = requestAnimationFrame(measure);
  }
  for (const ev of ['scroll','resize','pageshow','load']) window.addEventListener(ev, update, {passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(document.body);
  measure();
})();

// Keep chapter navigation independent of the portfolio menu.
(() => {
 const rail=document.querySelector('main > nav[aria-label]');
 if(!rail) return;
 const chapters=[...rail.querySelectorAll('a[href^="#"]')]
   .map(link=>({link,section:document.getElementById(link.hash.slice(1))}))
   .filter(item=>item.section);
 if(!chapters.length) return;
 let current, threshold;
 function mark(){
  const lastVisible=rail.hasAttribute("data-mark-end") && scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
  const active=lastVisible ? chapters[chapters.length-1] : chapters.filter(item=>item.section.getBoundingClientRect().top<=threshold).pop();
  if(active===current) return;
  current?.link.removeAttribute('aria-current');
  current=active;
  if(!current) return;
  current.link.setAttribute('aria-current','location');
  const tab=current.link.getBoundingClientRect(), bounds=rail.getBoundingClientRect();
  if(tab.left<bounds.left||tab.right>bounds.right) rail.scrollLeft+=tab.left-bounds.left-8;
 }
 function measure(){
  threshold=parseFloat(getComputedStyle(chapters[0].section).scrollMarginTop)+1;
  mark();
 }
 addEventListener('scroll',mark,{passive:true});
 addEventListener('resize',measure);
 addEventListener('load',measure);
 measure();
})();
