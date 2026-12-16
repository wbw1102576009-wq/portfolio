(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== '') node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const button = (text, className, fn) => {
    const node = el('button', text, className);
    node.type = 'button';
    node.addEventListener('click', fn);
    return node;
  };

  // The inventory counts and transitions below are local examples only.
  const situations = {
    single: {
      tab:'single', title:'商品库存', items:[['蓝色','库存 1 台']],
      note:'查看库存明细，确认能否出售。',
      heading:'看到 1 台，能直接答应顾客吗？',
      reason:'同一款手机有不同的颜色和容量。这里一次只能查一种规格，库存总数里还有展示用的样机。先看这台手机的状态。',
      action:'查看这台手机的状态', next:'detail'
    },
    detail: {
      tab:'single', title:'库存明细', items:[['蓝色','可售 0 台',true]],
      note:'唯一的一台是展示样机，本例中不出售。',
      heading:'蓝色卖不了，黑色呢？',
      reason:'顾客问了两种颜色，导购才答了一半。要回答下一个问题，还得回去查同一容量的黑色款。',
      action:'返回列表，换查黑色', next:'black'
    },
    black: {
      tab:'single', title:'库存明细', items:[['黑色','可售 2 台']],
      note:'黑色有现货，可以向顾客推荐。',
      heading:'答案有了，能不能一次看完？',
      reason:'顾客在比较同一个机型。把颜色和可售量排在一起，导购就能一边看一边介绍，省去来回查找。',
      action:'试试同屏比较', next:'together'
    },
    together: {
      tab:'together', title:'本店现货', items:[['蓝色','仅样机 · 可售 0 台',true],['黑色','可售 2 台']],
      note:'可售量已扣除本例中不能出售的样机。',
      heading:'“蓝色只剩样机，黑色今天就能带走。”',
      reason:'保留顾客点名询问的蓝色款，写清缺货的原因。顾客选定黑色后，导购可以沿用刚才的选择开单。',
      action:'选黑色，带入销售单', next:'order'
    },
    order: {
      tab:'together', title:'开单前核对', items:[['黑色','选购 1 台']],
      note:'再次确认本店可售 2 台。此处为模拟，不生成订单。',
      heading:'查到的规格，一路带到开单',
      reason:'导购只需要核对顾客选好的颜色、容量和数量。在顾客最终决定前，库存还可能变化，试试看这时该怎么提醒。',
      action:'模拟黑色刚刚售罄', next:'changed'
    },
    changed: {
      tab:'together', title:'库存有变化', items:[['黑色','已售罄',true]],
      note:'原来的选择已保留。请与顾客确认其他规格后再开单。',
      heading:'先解释变化，再让导购继续',
      reason:'如果这段时间现货售完，及时说明哪个规格发生了变化。保留原来的选择，导购就知道下一步该和顾客确认什么。',
      action:'重置模拟库存', next:'together'
    },
    outside: {
      tab:'outside', title:'库存查询', items:[['蓝色','无法确认',true],['黑色','无法确认',true]],
      note:'本店库存由其他系统管理，请联系库房核实。',
      heading:'查不到数据，不能直接说没货',
      reason:'换到库存尚未接入的门店，系统给不出可靠的数字。说明原因和核实途径，导购才知道应该去哪里查。',
      action:'返回已接入的门店', next:'together'
    }
  };
  const views = [...document.querySelectorAll('[data-view]')];
  const scene = $('#scene'), reason = $('#stock-reason');
  function showStock(key, moveFocus = false) {
    const state = situations[key];
    views.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.view === state.tab)));
    reason.replaceChildren(el('h4',state.heading), el('p',state.reason));
    const head = el('div','','screen-title'), body = el('div','','screen-body');
    head.append(el('b',state.title),el('span',key === 'outside' ? '另一家店' : '当前门店'));
    for (const [color, value, warn] of state.items) {
      const line = el('div','','device');
      line.append(el('span','',color === '蓝色' ? 'swatch blue' : 'swatch'),
        el('b',color+' · 256G'),el('strong',value,warn?'warn':''));
      body.append(line);
    }
    body.append(el('p',state.note));
    const next = button(state.action,'primary',()=>showStock(state.next,true));
    scene.replaceChildren(head,body,next);
    if(moveFocus) next.focus({preventScroll:true});
  }
  views.forEach(btn=>btn.addEventListener('click',()=>showStock(btn.dataset.view)));
  showStock('single');

  // A single short practice session, including the decision point where the user stopped.
  const storageKey = 'retail:classroom:1';
  const paths = [
    {
      start:'它的续航很好，处理器也很快。',
      follow:'这些我听过了。我常在晚上拍孩子，照片会不会糊？',
      advice:'顾客还在问拍照。你会怎么继续？',
      options:['它有夜景模式，应该没问题。','您拍得多的是孩子跑动的时候，还是站着合影的时候？']
    },
    {
      start:'您平时怎么用手机？最担心它哪方面不够好？',
      follow:'晚上带孩子出去，他跑来跑去的，我总拍不清楚。',
      advice:'知道了他最在意什么，接下来呢？',
      options:['有夜景模式，晚上拍照肯定清楚。','暗处拍跑动的人容易糊。咱们找个光线暗点的地方，试拍几张动的？']
    }
  ];
  const firstPrompt = '优点我听明白了。那你说说，这台手机有什么缺点？';
  const dialogue = $('#dialogue'), practice = $('#practice'), pause = $('#pause'), reset = $('#reset'), status = $('#save-status');
  let choices = [], paused = false;
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (Array.isArray(saved?.choices) && saved.choices.length <= 2 && saved.choices.every(n=>n===0||n===1)) {
      choices = saved.choices; paused = saved.paused === true && choices.length < 2;
    }
  } catch { /* Local file previews can restrict storage. In-page pause still works. */ }
  function say(speaker, text, mine = false){
    const message = el('p','',mine?'mine':'');
    message.append(el('b',speaker),el('span',text));
    dialogue.append(message);
  }
  function renderLesson(focus = false) {
    try { sessionStorage.setItem(storageKey, JSON.stringify({choices,paused})); } catch {}
    const step = choices.length, path = paths[choices[0]];
    dialogue.replaceChildren();
    practice.replaceChildren();
    pause.hidden = paused || step === 2;
    reset.hidden = !paused && step === 0;
    if (paused) {
      say('刚才的顾客问题', step ? path.follow : firstPrompt);
      practice.append(el('h4','练习已暂停'),el('p','先去招呼顾客。回来后可以从刚才这句继续。'),
        button('接着练第'+(step+1)+'轮','primary',()=>{paused=false;renderLesson(true)}));
      status.textContent = '已保留本次练习进度';
    } else {
      say('顾客',firstPrompt);
      if (path) {
        say('你',path.start,true);
        say('顾客',path.follow);
      }
      if (step < 2) {
        practice.append(el('h4',step ? path.advice : '选一句回答，看看顾客怎么接'));
        const options = step ? path.options : paths.map(p=>p.start);
        options.forEach((label,i)=>{
          const option = button('','choice',()=>{choices.push(i);renderLesson(true)});
          option.append(el('b',i?'B':'A'),el('span',label));
          practice.append(option);
        });
        status.textContent = '第 '+(step+1)+' 轮，共 2 轮';
      } else {
        say('你',path.options[choices[1]],true);
        const [a,b] = choices;
        const feedback = [
          [
            ['还不知道顾客想拍什么场面', '晚上拍孩子，可能是一家人站好合影，也可能是孩子正在跑。先问清楚他通常怎么拍，再判断夜景模式能不能帮上忙。'],
            ['问得更具体了', '合影和抓拍对相机的要求不同。如果顾客说孩子总在跑，下一步可以邀请他试拍移动的物体。']
          ],
          [
            ['他担心的是跑动中的孩子会不会糊', '顾客已经说了光线暗、孩子在跑。只介绍夜景模式，还是回答不了这个问题。可以邀请他在相近的光线下试拍。'],
            ['从一句“有什么缺点”，聊到了怎么试', '你先问清使用场景，讲明暗光抓拍的局限，再请顾客验证。这能帮他判断手机是否适合自己。']
          ]
        ];
        const [heading,message] = feedback[a][b];
        practice.append(el('h4',heading),el('p',message),
          button('回到上一句，换个说法','primary',()=>{choices.pop();renderLesson(true)}));
        status.textContent = '两轮练习已完成';
      }
    }
    if(focus){
      const first = practice.querySelector('button');
      first.focus({preventScroll:true});
      const bounds = practice.getBoundingClientRect();
      const safe = document.querySelector('.retail-nav').getBoundingClientRect().bottom;
      if (bounds.bottom>innerHeight || bounds.top<safe) {
        const area = dialogue.closest('.lesson-grid');
        const anchor = area.offsetHeight < innerHeight-safe-28 ? area : practice;
        scrollBy(0,anchor.getBoundingClientRect().top-safe-14);
      }
    }
  }
  pause.addEventListener('click',()=>{paused=true;renderLesson(true)});
  reset.addEventListener('click',()=>{paused=false;choices=[];renderLesson(true)});
  renderLesson();

  // Keep every picture and anonymised record readable in both the website and the offline copy.
  const box = $('#imgLightbox'), photo = $('#lbImg'), view = box.querySelector('.view'), scale = $('#scale');
  function sizeImage(zoom) {
    if (zoom) photo.style.setProperty('--zoom-size',Math.max(photo.naturalWidth,photo.clientWidth*1.65)+'px');
    view.classList.toggle('enlarged',zoom);
    scale.textContent = zoom?'适应窗口':'放大';
    scale.setAttribute('aria-pressed',String(zoom));
    view.scrollTo(0,0);
  }
  for (const control of document.querySelectorAll('[data-zoom-src]')){
    control.setAttribute('aria-haspopup','dialog');
    control.addEventListener('click',()=>{
      const label = control.dataset.zoomCap || control.querySelector('img').alt;
      $('#lbCap').textContent=label;
      photo.alt=label;
      photo.src=control.dataset.zoomSrc;
      sizeImage(false);
      box.showModal();
    });
  }
  $('#lbClose').addEventListener('click',()=>box.close());
  scale.addEventListener('click',()=>sizeImage(!view.classList.contains('enlarged')));
  photo.addEventListener('click',()=>scale.click());
  view.addEventListener('click',event=>{if(event.target===view)box.close()});
})();
