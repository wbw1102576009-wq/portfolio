// Keep the three navigation and inventory originals together when opened as a set.
(() => {
  const trigger = document.querySelector('[data-open-nav]');
  const dialog = document.querySelector('dialog');
  const originals = [...document.querySelectorAll('.menus .inspect, .tab-pair [data-shot="1"] .inspect')];
  const prev = dialog.querySelector('[data-prev]');
  const next = dialog.querySelector('[data-next]');
  const count = dialog.querySelector('.pager span');
  let index = -1;
  function show(i) {
    if (i < 0 || i >= originals.length) return;
    index = i;
    originals[i].click();
    count.textContent = (i + 1) + ' / ' + originals.length;
    prev.disabled = i === 0;
    next.disabled = i === originals.length - 1;
  }
  trigger.addEventListener('click', () => show(0));
  dialog.addEventListener('close', () => { index = -1; });
  function move(event, delta) {
    if (index === -1) return;
    event.stopImmediatePropagation();
    show(index + delta);
  }
  prev.addEventListener('click', e => move(e, -1), true);
  next.addEventListener('click', e => move(e, 1), true);
  dialog.addEventListener('keydown', e => {
    if (dialog.querySelector('img.zoom')) return;
    if (e.key === 'ArrowLeft') move(e, -1);
    if (e.key === 'ArrowRight') move(e, 1);
  }, true);
})();
