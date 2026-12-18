// Case text and the two decisions stay visible without JavaScript.
// The only custom interaction is inspection of the original materials.
(() => {
  const dialog = document.querySelector('#viewer');
  const canvas = dialog.querySelector('.canvas');
  const photo = dialog.querySelector('img');
  const zoom = dialog.querySelector('#zoom');
  let focusX = .5, drag;
  function setZoom(on) {
    canvas.classList.toggle('zoom',on);
    zoom.textContent = on ? '看全图' : '放大';
    zoom.setAttribute('aria-pressed',String(on));
    if (!on) {
      photo.style.removeProperty('width');
      canvas.scrollTo(0,0);
      return;
    }
    const width = Math.max(photo.naturalWidth, photo.clientWidth * 2);
    photo.style.width = width + 'px';
    canvas.scrollLeft = width * focusX - canvas.clientWidth / 2;
    canvas.scrollTop = focusX === .5 ? 0 : photo.clientHeight * .12;
  }
  document.querySelectorAll('.enlarge').forEach(btn => {
    const pic = btn.querySelector('img');
    btn.setAttribute('aria-label','查看大图，' + pic.alt);
    btn.setAttribute('aria-haspopup','dialog');
    btn.addEventListener('click',async () => {
      const mark = btn.querySelector('i');
      focusX = mark ? (parseFloat(mark.style.getPropertyValue('--x')) + parseFloat(mark.style.getPropertyValue('--w'))/2)/100 : .5;
      dialog.querySelector('b').textContent = btn.parentElement.querySelector('figcaption').textContent;
      photo.alt = pic.alt;
      photo.src = pic.src;
      dialog.showModal();
      await photo.decode().catch(()=>{});
      if (dialog.open) setZoom(!!mark);
    });
  });
  zoom.onclick = () => setZoom(!canvas.classList.contains('zoom'));
  dialog.querySelector('#done').onclick = () => dialog.close();
  dialog.addEventListener('click',event=>{if (event.target === dialog) dialog.close()});
  dialog.addEventListener('close',()=>{drag = null;setZoom(false);photo.removeAttribute('src')});
  canvas.addEventListener('pointerdown',event=>{
    if (!canvas.classList.contains('zoom') || event.pointerType !== 'mouse' || event.button !== 0 || event.target !== photo) return;
    canvas.setPointerCapture(event.pointerId);
    drag = [event.clientX + canvas.scrollLeft,event.clientY + canvas.scrollTop];
    canvas.classList.add('drag');
  });
  canvas.addEventListener('pointermove',event=>{
    if (drag) canvas.scrollTo(drag[0]-event.clientX,drag[1]-event.clientY);
  });
  canvas.addEventListener('lostpointercapture',()=>{drag = null; canvas.classList.remove('drag')});
})();
