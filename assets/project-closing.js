(() => {
  const end = document.querySelector('#case-closing');
  const cover = end.querySelector('#project-cover');
  const index = [...end.querySelectorAll('.folio-index button')];
  const title = cover.querySelector('b');
  const kind = cover.querySelector('.work-kind');
  const count = cover.querySelector('.work-count');
  const caption = cover.querySelector('.folio-next-name');
  const thumb = cover.querySelector('.folio-thumb');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const active = index.findIndex(item => item.dataset.url === '#top');
  let current = active;
  function show(n, direction = Math.sign(n-current)){
    const next = (n + index.length) % index.length;
    if (next === current) return;
    index[current].setAttribute('aria-pressed','false');
    current = next;
    const selected = index[next];
    selected.setAttribute('aria-pressed','true');
    const item = selected.dataset;
    kind.textContent = next !== active ? '作品集' : '当前作品';
    count.textContent = selected.textContent;
    title.textContent = item.title;
    caption.textContent = item.caption;
    thumb.className = 'folio-thumb folio-art-' + (next + 1);
    cover.setAttribute('href', item.url);
    cover.setAttribute('aria-label',(next !== active ? '查看作品，' : '回到当前作品开头，') + item.title + ' ' + item.caption);
    if (!reduced.matches && cover.animate) {
      for (const el of [cover.querySelector('.folio-step-label'), cover.querySelector('.folio-stage')]) {
        el.getAnimations().forEach(a => a.cancel());
        el.animate([{translate:(direction*34)+'px 0',opacity:.26},{translate:'0 0',opacity:1}],
          {duration:320,easing:'cubic-bezier(.18,.72,.26,1)'});
      }
    }
  }
  index.forEach((el,i) => el.addEventListener('click', () => show(i)));
  end.querySelector('.work-prev').addEventListener('click', () => show(current-1));
  end.querySelector('.work-next').addEventListener('click', () => show(current+1));
  end.addEventListener('keydown', e => {
    if (!e.target.closest('.work-carousel,.folio-index') || e.altKey || e.metaKey || e.ctrlKey) return;
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    show(current+(e.key === 'ArrowRight' ? 1 : -1));
    if (index.includes(e.target)) index[current].focus({preventScroll:true});
  });

  let drag = null, suppressClick = false;
  cover.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    suppressClick = false;
    drag = {id:e.pointerId,x:e.clientX,y:e.clientY};
    cover.setPointerCapture(e.pointerId);
  });
  cover.addEventListener('pointermove',e=>{
    if (e.pointerId !== drag?.id) return;
    const dx=e.clientX-drag.x;
    if (!suppressClick && Math.abs(dx)>8 && Math.abs(dx)>Math.abs(e.clientY-drag.y)) {
      suppressClick=true; cover.classList.add('work-hold');
    }
    if(suppressClick)cover.style.setProperty('--drag-x',Math.min(56,Math.max(-56,dx*.34))+'px');
  });
  function finish(e){
    if (e.pointerId !== drag?.id) return;
    const dx=e.clientX-drag.x;
    const swipe=Math.abs(dx)>Math.min(54,cover.clientWidth*.09) && Math.abs(dx)>Math.abs(e.clientY-drag.y);
    drag=null;
    cover.classList.remove('work-hold');
    cover.style.removeProperty('--drag-x');
    if (e.type === 'pointerup' && swipe){
      suppressClick=true;
      show(current+(dx<0?1:-1));
    }
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) cover.addEventListener(type,finish);
  cover.addEventListener('click',e=>{
    if(suppressClick && e.detail>0)e.preventDefault();
    suppressClick=false;
  });
})();
