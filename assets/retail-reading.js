// All data belongs to the two examples. No network calls or model-generated scores.
(() => {
  const menu = document.querySelector('.collection-menu');
  menu?.addEventListener('click', e => {
    if (e.target.closest('a[href^="#"]')) menu.open = false;
  });
  const stock = {
    available: ['3 台','2 台','有现货','可直接向顾客推荐蓝色款。'],
    empty: ['0 台','2 台','蓝色已售罄','可推荐同容量的银色款。'],
    unknown: ['待核实','待核实','库存待核实','请先向库房确认数量。']
  };
  const dialogue = {
    short: ['这款续航好，出差很合适。','你回应了出差续航。顾客还担心夜间拍摄，可以先问孩子通常在室内还是户外活动。'],
    follow: ['这款续航适合出差。晚上拍孩子，您一般在家里拍，还是在户外拍？','两点都回应了。下一步可以找相同光线下的样片，和顾客一起判断拍摄效果能不能接受。']
  };
  function bind(key, values, fields, after) {
    const options = document.querySelectorAll('[data-' + key + ']');
    for (const option of options) option.addEventListener('click', () => {
      const selection = option.dataset[key];
      for (const button of options) button.setAttribute('aria-pressed', String(button === option));
      fields.forEach((id,i) => document.getElementById(id).textContent = values[selection][i]);
      after?.(selection);
    });
  }
  bind('stock', stock, ['blue-count','silver-count','stock-label','advice'],
    key => document.querySelector('.stock-view').dataset.view = key);
  bind('answer', dialogue, ['answer','feedback']);
})();

// Toggle between a module inventory and a reading of the same observations in context.
(() => {
  const flat = document.getElementById('by-module');
  const grouped = document.getElementById('by-scene');
  const notes = [...grouped.querySelectorAll('.clues p')];
  const modules = [...notes].sort((a, b) => a.firstChild.textContent.localeCompare(b.firstChild.textContent, 'zh-CN'));
  for (const note of modules) flat.append(note.cloneNode(true));
  const key = document.getElementById('sort-note');
  const caption = key.textContent;
  const toggles = document.querySelectorAll('[data-sort]');
  for (const button of toggles) button.addEventListener('click', () => {
    const scene = button.dataset.sort === 'scene';
    toggles.forEach(b => b.setAttribute('aria-pressed',String(b === button)));
    grouped.hidden = !scene;
    flat.hidden = scene;
    key.textContent = scene ? caption : '按功能登记，方便分给对应的产品团队。换到「按场景看」，可以看到哪些问题值得一起解决。';
  });
  const pause = document.getElementById('pause');
  const grid = document.querySelector('.practice-grid');
  const message = document.getElementById('resume-note');
  const lastAnswer = () => document.querySelector('[data-answer][aria-pressed="true"]').dataset.answer;
  pause.addEventListener('click', () => {
    const paused = !grid.hidden;
    grid.hidden = paused;
    pause.setAttribute('aria-expanded',String(!paused));
    pause.textContent = paused ? '继续上次练习' : '顾客来了，暂停练习';
    message.textContent = paused
      ? lastAnswer() === 'short' ? '上次答了出差续航，接着聊夜间拍摄。' : '上次问到了拍摄环境，下一步可以对照样片。'
      : '已回到刚才的回答。';
  });
  grid.addEventListener('click', () => {message.textContent=''});
})();

// Reveal evidence for saved links to a diagram or demo that now lives in a disclosure.
(() => {
  function revealTarget() {
    const target = document.getElementById(location.hash.slice(1));
    const disclosure = target?.closest('details');
    if (!disclosure || disclosure.open || !disclosure.classList.contains('further')) return;
    disclosure.open = true;
    target.scrollIntoView({block:'start',behavior:'instant'});
  }
  window.addEventListener('hashchange', revealTarget);
  revealTarget();
})();

// The ten consecutive parts of the original table use the same zoom dialog.
(() => {
  const dialog = document.getElementById('viewer');
  const bar = document.getElementById('sheet-nav');
  const sheets = [...document.querySelectorAll('.source-ledger .enlarge')];
  const canvas = dialog.querySelector('.canvas');
  const photo = canvas.querySelector('img');
  const zoom = document.getElementById('zoom');
  const prev = bar.querySelector('[data-prev]');
  const next = bar.querySelector('[data-next]');
  let current = 0;
  function position(i){
    current=i;
    dialog.classList.add('sheet-open');
    bar.hidden=false;
    prev.disabled=i===0;
    next.disabled=i===sheets.length-1;
    bar.querySelector('span').textContent=(i+1)+' / '+sheets.length;
    document.getElementById('viewer-title').textContent='台账原图 · '+sheets[i].querySelector('img').alt.split('，')[0];
  }
  function show(i){
    if(i<0 || i>=sheets.length)return;
    if(!dialog.open){sheets[i].click();return}
    if(canvas.classList.contains('zoom'))zoom.click();
    const target=sheets[i].querySelector('img');
    photo.src=target.src;
    photo.alt=target.alt;
    position(i);
    canvas.scrollTo(0,0);
  }
  sheets.forEach((el,i)=>el.addEventListener('click',()=>position(i)));
  for(const btn of document.querySelectorAll('button[data-sheet]'))btn.addEventListener('click',()=>show(Number(btn.dataset.sheet)));
  prev.addEventListener('click',()=>show(current-1));
  next.addEventListener('click',()=>show(current+1));
  dialog.addEventListener('keydown',e=>{
    if(!bar.hidden&&!canvas.classList.contains('zoom')&&['ArrowRight','ArrowLeft'].includes(e.key)){
      e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1));
    }
  });
  dialog.addEventListener('close',()=>{bar.hidden=true;dialog.classList.remove('sheet-open')});
})();

// A local preview server may drop a request when several work samples open at once.
document.querySelectorAll('main img').forEach((img,i)=>{
  if(img.src.startsWith('data:')) return;
  function retry(){
    img.removeEventListener('error',retry);
    setTimeout(()=>{
      if(img.isConnected && !img.naturalWidth){
        const url=new URL(img.src);
        url.searchParams.set('retry','1');
        img.src=url.href;
      }
    },350+33*i);
  }
  if(img.complete && !img.naturalWidth)retry();
  else img.addEventListener('error',retry,{once:true});
});
