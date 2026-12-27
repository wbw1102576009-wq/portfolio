(() => {
  const gallery = document.getElementById('selected');
  const track = gallery.querySelector('.work-track');
  const cards = [...track.querySelectorAll('.work-card')];
  const [prev, next] = gallery.querySelectorAll('.work-nav button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const last = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const stride = () => cards[1].offsetLeft - cards[0].offsetLeft;
  function update() {
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= last() - 1;
    track.classList.toggle('has-previous', !prev.disabled);
    gallery.classList.toggle('all-visible', last() <= 1);
  }
  function slide(left, instant = false) {
    track.scrollTo({ left: Math.max(0, Math.min(left, last())), behavior: instant || reduced.matches ? 'instant' : 'smooth' });
  }
  prev.addEventListener('click', () => slide(track.scrollLeft - stride()));
  next.addEventListener('click', () => slide(track.scrollLeft + stride()));
  track.addEventListener('scroll', update, {passive: true});
  new ResizeObserver(update).observe(track);

  // Returning by #project or browser history can focus the old link. Keep the
  // focus and scroll position, but do not present it as a keyboard selection.
  let preview = null;
  let drag = null;
  const historyReturn = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  function returning() {
    track.classList.add('is-restoring');
    clearPreview();
  }
  if (historyReturn || cards.some(card => '#' + card.id === location.hash)) returning();
  document.addEventListener('keydown', e => {
    if (['Tab','ArrowLeft','ArrowRight','Home','End'].includes(e.key)) {
      track.classList.remove('is-restoring');
      clearPreview();
    }
  }, true);
  window.addEventListener('pagehide', returning);

  // Only a moving pointer opens the preview. A stationary cursor on Back
  // and a tap on a touch screen should both leave the card at rest.
  function clearPreview() {
    if (!preview) return;
    preview.classList.remove('is-preview');
    preview.style.removeProperty('--shift-x');
    preview.style.removeProperty('--shift-y');
    preview = null;
  }
  const relative = n => Math.max(-1, Math.min(1, 2 * n - 1));
  track.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.buttons || drag) return;
    const card = e.target.closest('.work-card');
    if (preview !== card) {
      clearPreview();
      if (!card) return;
      preview = card;
      preview.classList.add('is-preview');
    }
    if (!preview || reduced.matches) return;
    const rect = preview.querySelector('.work-art').getBoundingClientRect();
    preview.style.setProperty('--shift-x', (relative((e.clientX - rect.left) / rect.width) * 2).toFixed(1) + 'px');
    preview.style.setProperty('--shift-y', (relative((e.clientY - rect.top) / rect.height) * 3).toFixed(1) + 'px');
  });
  track.addEventListener('pointerleave', clearPreview);
  track.addEventListener('pointercancel', clearPreview);
  window.addEventListener('blur', clearPreview);

  function reveal(card, instant) {
    const style = getComputedStyle(track);
    const left = card.offsetLeft - parseFloat(style.paddingLeft);
    const right = card.offsetLeft + card.offsetWidth + parseFloat(style.paddingRight) - track.clientWidth;
    if (left < track.scrollLeft - 1 || right > track.scrollLeft + 1) slide(left, instant);
  }
  track.addEventListener('focusin', e => {
    if (!track.classList.contains('is-restoring') && cards.includes(e.target) && e.target.matches(':focus-visible')) reveal(e.target, true);
  });
  gallery.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const index = cards.indexOf(e.target);
    const target = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: cards.length - 1}[e.key];
    if (target === undefined) return;
    e.preventDefault();
    if (index < 0 && e.key.startsWith('Arrow')) {
      (e.key === 'ArrowLeft' ? prev : next).click();
    } else {
      cards[Math.max(0, Math.min(target, cards.length - 1))].focus({preventScroll: true});
    }
  });

  // Native touch/trackpad scrolling; capture the mouse only after it moves.
  let blockClick = false;
  track.addEventListener('pointerdown', e => {
    blockClick = false;
    if (e.pointerType !== 'mouse' || e.button !== 0 || !e.isPrimary || last() <= 1) return;
    drag = {id: e.pointerId, start: e.clientX, origin: track.scrollLeft, moving: false};
  });
  track.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId || !(e.buttons & 1)) return;
    const dx = drag.start - e.clientX;
    if (!drag.moving) {
      if (Math.abs(dx) < 6) return;
      clearPreview();
      drag.moving = true;
      track.setPointerCapture(e.pointerId);
      track.classList.add('is-dragging');
    }
    track.scrollLeft = drag.origin + dx;
  });
  function finish(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const {origin, moving} = drag;
    drag = null;
    if (!moving) return;
    blockClick = true;
    const step = stride(), x = track.scrollLeft;
    const stops = cards.map((_, i) => Math.min(i * step, last()));
    let end = stops.reduce((a, b) => Math.abs(x - a) <= Math.abs(x - b) ? a : b);
    if (Math.abs(x - origin) > 38 && Math.abs(end - origin) < 1) {
      end = x > origin ? stops.find(s => s > origin) : stops.findLast(s => s < origin);
    }
    track.classList.remove('is-dragging');
    slide(end ?? x);
  }
  track.addEventListener('pointerup', finish);
  track.addEventListener('pointercancel', finish);
  track.addEventListener('lostpointercapture', finish);
  track.addEventListener('click', e => {
    if (blockClick && e.detail) e.preventDefault();
    blockClick = false;
  }, true);

  function showLinkedWork() {
    const card = cards.find(el => '#' + el.id === location.hash);
    if (card) reveal(card, true);
  }
  window.addEventListener('hashchange', showLinkedWork);
  window.addEventListener('pageshow', event => {
    if (event.persisted) returning();
    else if (!track.dataset.restored && !historyReturn) showLinkedWork();
    update();
  });
  update();
})();
