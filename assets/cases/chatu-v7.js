// Keep the chosen step and its explanation visible together on short screens.
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const bar = document.querySelector('.folio-bar');
  function reveal(active, detail) {
    if (!active || !detail || window.innerWidth > 880) return;
    const head = (bar?.getBoundingClientRect().bottom || 0) + 12;
    const choice = active.getBoundingClientRect();
    const result = detail.getBoundingClientRect();
    const edge = window.innerHeight - 16;
    const top = Math.min(choice.top, result.top);
    const bottom = Math.max(choice.bottom, result.bottom);
    // If the two cannot both fit, prioritise the new content.
    const shift = bottom - top > edge - head
      ? Math.min(result.top - head, result.bottom - edge)
      : top < head ? top - head : bottom - edge;
    if ((top < head || bottom > edge) && Math.abs(shift) > 3) {
      window.scrollBy({top:shift, behavior:motion.matches ? 'instant' : 'smooth'});
    }
  }
  for (const group of document.querySelectorAll('.cu-part [data-gallery]')) {
    function update(event) {
      if (!event.target.closest('[data-choice]')) return;
      if (event.type === 'keydown' && !['Home','End','ArrowLeft','ArrowRight'].includes(event.key)) return;
      reveal(group.querySelector('[data-choice][aria-pressed=true]'),group.querySelector('[data-shot]:not([hidden])'));
    }
    group.addEventListener('click', update);
    group.addEventListener('keydown', update);
  }

  const comparison = document.querySelector('.evolution');
  const tabs = Array.from(comparison.querySelectorAll('[data-phase-key]'));
  const captions = [
    [
        "设计出发点",
        "把资料、机器人和发布渠道分开管理，方便团队复用同一份资料。",
        "为什么要改",
        "老师只想听听机器人怎么说话，却要先建知识库，再到「应用场景」里找音色。"
    ],
    [
        "第一次调整",
        "我把人设和音色移到机器人设置里。老师创建机器人时就能定好说话方式。",
        "为什么还要改",
        "试问前仍要建知识库。即使只是想试试对话，资料没备齐也得先过这一关。"
    ],
    [
        "第二次调整",
        "我把试问提前到创建机器人之后。老师能先听语气、试对话，再决定要补哪些资料。",
        "为什么保留知识库",
        "回答本校政策需要校方资料。知识库独立维护，同一份资料可以供多个机器人使用。"
    ]
];
  function selectStage(index) {
    comparison.dataset.phase = index;
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(index === i)));
    comparison.querySelectorAll('.route-choice strong, .route-choice p').forEach((part,i) => { part.textContent = captions[index][i]; });
    comparison.querySelector('.u-source b').textContent = index === 2 ? '按需补资料' : '建知识库';
    reveal(tabs[index], comparison.querySelector('#route-preview'));
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectStage(index));
    tab.addEventListener('keydown', e => {
      const next = {Home:0, End:tabs.length-1, ArrowLeft:(index+tabs.length-1)%tabs.length, ArrowRight:(index+1)%tabs.length}[e.key];
      if (!Number.isInteger(next)) return;
      e.preventDefault();
      tabs[next].focus({preventScroll:true});
      selectStage(next);
    });
  });

})();
