(() => {
  const all = (scope, selector) => Array.from(scope.querySelectorAll(selector));
  all(document, '[data-gallery]').forEach(gallery => {
    const own = selector => all(gallery,selector).filter(el=>el.closest('[data-gallery]')===gallery);
    const buttons = own('[data-choice]');
    const slides = own('[data-shot]');
    function reveal(i) {
      buttons.forEach((button,j)=>button.setAttribute('aria-pressed', String(i === j)));
      slides.forEach((slide,j)=>{slide.hidden = i !== j;});
    }
    buttons.forEach((button, i) => {
      button.addEventListener('click', () => reveal(i));
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        const index = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 :
          (i + (event.key === 'ArrowLeft' ? -1 : 1) + buttons.length) % buttons.length;
        buttons[index].focus({preventScroll:true});
        reveal(index);
      });
    });
  });

  const dialog = document.querySelector('dialog');
  const inspect = all(document, 'main button.inspect');
  if (!dialog || !inspect.length) return;
  const viewer = dialog.querySelector('.viewer');
  const target = viewer.querySelector('img');
  const frame = document.createElement('div');
  frame.className = 'view-window';
  viewer.append(frame);
  frame.append(target);
  const zoom = dialog.querySelector('[data-zoom]');
  const prev = dialog.querySelector('[data-prev]');
  const next = dialog.querySelector('[data-next]');
  const counter = dialog.querySelector('.pager span');
  let current = 0;
  function display(large=false,focusX=.5,focusY=.5) {
    if (!dialog.open) return;
    const img = inspect[current].querySelector('img');
    const iw = img.naturalWidth || Number(img.getAttribute('width'));
    const ih = img.naturalHeight || Number(img.getAttribute('height'));
    if (!iw || !ih) return;
    const [x,y,w,h] = img.dataset.region ? img.dataset.region.split(',').map(Number) : [0,0,iw,ih];
    const fit = Math.min(viewer.clientWidth/w,viewer.clientHeight/h);
    const scale = large ? Math.max(1,2*fit,viewer.clientWidth/w) : fit;
    frame.style.width = w*scale+'px';
    frame.style.height = h*scale+'px';
    Object.assign(target.style,{width:100*iw/w+'%',left:-100*x/w+'%',top:-100*y/h+'%'});
    target.classList.toggle('zoom',large);
    zoom.textContent = large ? '适应窗口' : '放大 ＋';
    viewer.scrollTo(large?focusX*w*scale-viewer.clientWidth/2:0,large?focusY*h*scale-viewer.clientHeight/2:0);
  }
  function show(i) {
    if (i < 0 || i >= inspect.length) return;
    current = i;
    const source = inspect[i].querySelector('img');
    target.src = source.src;
    target.alt = source.alt;
    const note = source.closest('.report-sequence')?.querySelector('.report-notes small');
    dialog.querySelector('p').textContent = note ? source.alt + ' · ' + note.textContent : source.alt;
    counter.textContent = (i + 1) + ' / ' + inspect.length;
    prev.disabled = i === 0;
    next.disabled = i === inspect.length - 1;
    display();
  }
  inspect.forEach((button,i) => button.addEventListener('click',()=>{dialog.showModal();show(i);}));
  prev.addEventListener('click',()=>show(current-1));
  next.addEventListener('click',()=>show(current+1));
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',event=>{
    if (target.classList.contains('zoom') || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(current+(event.key==='ArrowLeft'?-1:1));
  });
  function toggleZoom(event) {
    if (target.classList.contains('zoom')) {display();return;}
    const bounds=frame.getBoundingClientRect();
    if (event.currentTarget===target) display(true,(event.clientX-bounds.left)/bounds.width,(event.clientY-bounds.top)/bounds.height);
    else display(true);
  }
  zoom.addEventListener('click',toggleZoom);
  target.addEventListener('click',toggleZoom);
  target.addEventListener('load',()=>{if (!target.classList.contains('zoom')) display();});
  window.addEventListener('resize',()=>display());
})();
