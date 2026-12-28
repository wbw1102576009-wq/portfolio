(()=>{
 const $=s=>document.querySelector(s);
 const art=$('.thread-art');
 art.innerHTML='<svg viewBox="0 0 740 550" preserveAspectRatio="none" fill="none" stroke="#579c81" stroke-width="0.8" aria-hidden="true">'+ Array.from({length:17},(_,n)=>'<path d="M-5 '+(335+n*4)+' C120 '+(495+5*n)+' 262 '+(565-n*5)+' 451 '+(373-6*n)+' S630 '+(12+3*n)+' 758 '+(108+n*4)+'"/>').join('')+'</svg>';
 const links=[...document.querySelectorAll('.track a')];
 const title=$('.folio-title');
 const jump=document.createElement('details');jump.className='quick';
 jump.innerHTML='<summary aria-label="跳转到本页章节">欧叶云 <svg class="ico"><use href="#chevron"/></svg></summary><nav>'+links.map(a=>a.outerHTML).join('')+'</nav>';
 title.after(jump);
 const rail=$('.track'), deep=$('#fieldwork'), items=[...jump.querySelectorAll('a')];
 links.forEach(link=>{
   link.addEventListener('click',()=>link.classList.add('suppress-tip'));
   link.addEventListener('pointerleave',()=>link.classList.remove('suppress-tip'));
 });
 function reflectSection(){
   const here=links.findIndex(a=>a.hasAttribute('aria-current'));
   items.forEach((a,i)=>i===here?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 }
 new MutationObserver(reflectSection).observe(rail,{subtree:true,attributes:true,attributeFilter:['aria-current']});
 reflectSection();
 jump.addEventListener('toggle',()=>{
   if(!jump.open) return;
   const current=jump.querySelector('a[aria-current]'),menu=jump.querySelector('nav');
   if(current) menu.scrollTop=current.offsetTop - menu.clientHeight/2;
 });
 // Tint each marker against its actual background as the dark chapter scrolls by.
 let frame;
 function contrast(){
   frame=0;
   if(!rail.offsetWidth)return;
   const {top,bottom}=deep.getBoundingClientRect();
   const centers=links.map(a=>{const box=a.getBoundingClientRect();return box.top+box.height/2});
   links.forEach((a,i)=>a.classList.toggle('on-dark',centers[i]>=top&&centers[i]<bottom));
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(contrast)}
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule);
 contrast();
 document.addEventListener('click',e=>{if(!jump.contains(e.target)||e.target.closest('a'))jump.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&jump.open){jump.open=false;jump.firstElementChild.focus()}});
})();

;
(()=>{
  const strokes=['M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M7 5l10 4','M5 3h14v18l-4-2-3 2-3-2-4 2zM9 8h6m-6 5h4','M4 20V9m5 11V4m5 16v-8m5 8V6','M2 8l10-5 10 5-10 5zM5 10v6q7 5 14 0v-6m3-2v7'];
  document.querySelectorAll('.mob-tasks b').forEach((b,i)=>b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" class="ico"><path d="'+strokes[i]+'"/></svg>'));
  const map=document.querySelector('.partner-map');
  const readout=document.getElementById('partner-task');
  const parties=[...map.querySelectorAll('button')];
  const jobs=[
    ['OPPO','对照各地销量和库存，判断哪些地区需要补货。新机上市前，通过小 O 课堂向门店介绍产品和销售要点。'],
    [readout.firstElementChild.textContent,readout.lastElementChild.textContent],
    ['当地代理商','结合自有经营数据核算门店业绩、管理销售团队。业务员巡店时核对缺货情况，协调补货。']
  ];
  function switchParty(index){
    parties.forEach((party,i)=>party.setAttribute('aria-pressed',i===index));
    map.querySelectorAll('.exchange').forEach((link,i)=>link.classList.toggle('connected',i===index||i===index-1));
    readout.firstElementChild.textContent=jobs[index][0];
    readout.lastElementChild.textContent=jobs[index][1];
  }
  parties.forEach((button,i)=>{
    button.addEventListener('click',()=>switchParty(i));
    button.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();
      const order=matchMedia('(max-width: 780px)').matches?[0,2,1]:[0,1,2];
      const index=order[(order.indexOf(i)+(['ArrowRight','ArrowDown'].includes(e.key)?1:2))%3];
      parties[index].focus({preventScroll:true});
      switchParty(index);
    });
  });
  switchParty(1);
})();

;
;(() => {
 const choices = [...document.querySelectorAll('.interview-picks button')];
 const focus = document.querySelector('.interview-focus');
 const doc = document.querySelector('#interviews .paper-index button');
 if (!focus || !doc) return;
 const content = [
   [...Array.from(focus.children, n => n.textContent), 'interview-outline-guide.png', '导购访谈提纲'],
   ['观察店长如何安排当天的工作','店长要根据客流和销量判断目标进度，分配当天的销售任务。','分清每天要看哪些指标，什么情况下才需要追查明细。','field5/traffic.jpg','客流查询实拍'],
   ['跟完一批货的入库过程','同一批货里有多种机型，库管要核数量，也要核对每台手机的串号。','区分哪些环节可以整批处理，哪些必须逐台核验。','ledger-03.png','收货调研记录'],
   ['追踪一次跨店补货','业务员要在多家门店之间巡访，协调各店货源。','从门店报缺货追到确认补货量，梳理谁提供数据、谁做决定。','interview-outline-rep.png','业务员访谈提纲'],
   ['从区域业绩追到具体门店','运营主管需要比较不同门店的销售表现，找出差异。','对照区域报表和单店明细，确认指标口径和数据来源。','field5/region.jpg','区域报表实拍']
 ];
 function select(i) {
   choices.forEach((button, n) => button.setAttribute('aria-pressed', i === n));
   const row = content[i];
   Array.from(focus.children).forEach((el, n) => el.textContent = row[n]);
   const source = 'retail-evidence/' + row[3];
   doc.dataset.src = source;
   doc.dataset.title = row[4];
   doc.querySelector('img').src = source;
   doc.querySelector('.sou').textContent = row[4];
   doc.classList.toggle('is-frame', row[3].endsWith('.jpg'));
   if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
     [doc, focus].forEach(el => el.animate([{opacity:.5, transform:'translateY(4px)'},{opacity:1, transform:'none'}],{duration:220}));
   }
 }
 choices.forEach((b, i) => {
   b.addEventListener('click', () => select(i));
   b.addEventListener('keydown', event => {
     const delta = {ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[event.key];
     if (!delta) return;
     event.preventDefault();
     const next = (i + delta + choices.length) % choices.length;
     choices[next].focus();
     select(next);
   });
 });
})();

;
;(() => {
 const groups = document.querySelectorAll('#trace .capture-spread, #trace .ledger-rack');
 groups.forEach(group => group.addEventListener('keydown', event => {
   if (event.altKey || event.ctrlKey || event.metaKey) return;
   const buttons = [...group.children];
   const i = buttons.indexOf(event.target.closest('button'));
   if (i < 0) return;
   const next = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:buttons.length-1}[event.key];
   if (next === undefined) return;
   event.preventDefault();
   buttons[(next+buttons.length)%buttons.length].focus();
 }));
})();

;
;(()=>{
const icons=["M4 13h24v14H4zM3 13l4-8h18l4 8M10 13 12 5m10 8-2-8M9 27v-8h6v8m4-8h5", "M7 4h18v25l-4-3-5 3-5-3-4 3V4zm5 7h8m-8 6h6", "M3 9 16 3l13 6v14l-13 6-13-6V9zm0 0 13 7 13-7M16 16v13M10 6l13 7v6", "M22 5H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h4M9 11h8m-8 5h3m14 4a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm-2 4 5 5", "M5 3h8a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm14 5h8q2 0 2 2v17q0 2-2 2h-8m-11-9h2m12 5h2", "M3 10h24l-6-6m6 6-6 6m8 6H5l6-6m-6 6 6 6", "M6 11a12 12 0 1 1-1 9M6 4v8h8m3-3v8l5 3", "M16 9a5 5 0 1 1-10 0 5 5 0 0 1 10 0zM2 27v-3a9 7 0 0 1 18 0v3m1-22a5 5 0 0 1 0 9m3 4q6 2 6 9"];
const events=[
 ['09:30','晨会','晨会结束，开门迎客','在商场中庭开完晨会，导购回店清扫、整理展机，10 点到门口迎宾。','商场晨会 · 开店准备','extras/display-table.png','展台陈列',1,11.8],
 ['10:10','补录订单','补录昨天的国补订单','导购开始补录昨天的订单。20 分钟后快递送到，得先去收货。','手记未注明录入系统名称','extras/service-desk.jpeg','门店服务台',13.2,4],
 ['10:30','收货','扫码不顺，改成手工收货','部分设备的条码难以识别，导购改用手工方式。到 10:50，这批货才收完。','收货入库 · 手工核对','may-stockroom.jpg','库房理货',17.5,8.4],
 ['11:32','接待查货','同一位顾客，要查两个地方','先翻企业微信收藏，确认这款机型有哪些权益。再去欧叶云看库存，确认哪些店有货可调。','企业微信 → 欧叶云','extras/phone-demo.png','展台接待',37.4,8.5],
 ['11:48','估价开单','旧机估价和新机开单同时进行','顾客决定购买。导购用一部手机给旧机估价，另一部手机开单。12:05，旧机估价完成。','两部手机 · 同时操作','extras/shop-floor.jpeg','门店营业现场',46,12.1],
 ['12:15','迁移资料','开完单，帮顾客迁移资料','顾客需要把旧手机的资料迁到新机上。由于资料较多，这一步又花了约半小时。','新旧手机 · 换机服务','extras/customer-lounge.jpeg','门店休息区',58.3,7.8],
 ['13:40','继续补单','接着补录上午搁下的订单','午饭后继续补录国补订单。14:00，导购又去更换门店海报。','距上次补录 3 小时 30 分','','',78.6,4.2],
 ['17:18','再次接待','又一位顾客进店','这次接待又要介绍权益、查库存、调货，最后才能开单。','接待顾客 · 跨店协调','','',90.5,4.3]
];
// Only map tools named in the memo. Order entry wasn't attributed to a specific app.
const lanes=[
 ['开店','',''],
 ['','','','系统录入'],
 ['手工收货','',''],
 ['介绍权益','查询库存','企业微信'],
 ['确认购买','','两部手机'],
 ['换机服务','','新旧手机'],
 ['','','','继续录入'],
 ['接待顾客','','']
];
const at=s=>document.querySelector('#day '+s);
const rail=at('.shift-route'), pic=at('.day-photo'), note=at('.note-screen i'), text=at('.shift-text'), turns=at('.turn').querySelectorAll('button'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let current=0;
const nodes=events.map(([hour,action],i)=>{
 const btn=document.createElement('button');
 const [floor,cloud,tool,unclear]=lanes[i];
 const axis=[floor,cloud,tool].map((label,k)=>
   '<span class="shift-axis axis-'+k+'">'+(label?'<span>'+label+'</span>':'')+'</span>'
 ).join('');
 btn.type='button';
 btn.innerHTML='<span class="shift-moment"><svg class="ico" aria-hidden="true" viewBox="0 0 32 32"><path d="'+icons[i]+'"/></svg><time>'+hour+'</time><b>'+action+'</b></span>'+axis+
   (unclear?'<span class="shift-unnamed">'+unclear+'</span>':'');
 btn.setAttribute('aria-label',[hour+' '+action,floor,cloud?'欧叶云'+cloud:'',tool,unclear?'录入系统未注明':'','查看手记'].filter(Boolean).join('，'));
 btn.setAttribute('aria-controls','shift-note');
 btn.onclick=()=>select(i);
 btn.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)) return;
  e.preventDefault();
  const index=e.key==='Home'?0:e.key==='End'?7:(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:7))%8;
  nodes[index].focus({preventScroll:true});select(index);
 };
 rail.append(btn);return btn;
});
const noteBox=at('.notebook'),toolbar=at('.shift-tool'),legend=at('.shift-legend');
function keepColumnVisible(node,behavior) {
 if(rail.scrollWidth<=rail.clientWidth) return;
 const bounds=rail.getBoundingClientRect(), col=node.getBoundingClientRect();
 const first=legend.getBoundingClientRect().right;
 if(col.left<first || col.right>bounds.right) {
    const delta=(col.left+col.right-first-bounds.right)/2;
    rail.scrollBy({left:delta,behavior});
 }
}
function revealEntry(i) {
 const behavior=reduce.matches?'instant':'smooth';
 keepColumnVisible(nodes[i],behavior);
 const safeTop=(document.querySelector('.folio-bar')?.getBoundingClientRect().bottom||0)+8;
 const available=window.innerHeight-safeTop-10;
 const start=toolbar.getBoundingClientRect().top;
 const end=noteBox.getBoundingClientRect().bottom;
 // Prefer a stable frame containing the arrows, the selected column and its full entry.
 // If the viewport is exceptionally short, keep the time button and text together.
 const top=end-start<=available ? start : rail.getBoundingClientRect().top;
 const target=end-top<=available ? end : text.getBoundingClientRect().bottom+6;
 const distance=Math.min(top-safeTop,Math.max(0,target-window.innerHeight+10));
 if(Math.abs(distance)>1) window.scrollBy({top:distance,behavior});
}
function select(i,reveal=true) {
 const [hour,,heading,body,method,url,caption,top,height]=events[i];
 current=i;
 nodes.forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
 note.style.top=top+'%';note.style.height=height+'%';
 at('#shift-count').textContent=(i+1)+' / 8';
 [hour,heading,body,method].forEach((s,k)=>text.children[k].textContent=s);
 at('.return-gap').hidden=!!url;
 if(!url) [i===6?'10:10':'11:32',i===6?'收货　接待　换机':'两次接待都要查库存',hour].forEach((item,k)=>at('.return-gap').children[k].textContent=item);
 at('.day-evidence').hidden=!url;
 if(url){
  const path=url.startsWith('assets/')?url:'retail-evidence/'+url;
  pic.dataset.src=pic.children[0].src=path;
  pic.dataset.title=pic.children[0].alt=at('figcaption').textContent='门店实拍 · '+caption;
 }
 if(reveal) revealEntry(i);
 if(reveal&&!reduce.matches)text.animate([{opacity:.5,translate:'4px 0'},{opacity:1,translate:'0'}],{duration:230});
}
turns.forEach((b,i)=>b.onclick=()=>select((current+(i?1:7))%8));
select(0,false);
if('ResizeObserver' in window){
 new ResizeObserver(()=>keepColumnVisible(nodes[current],'instant')).observe(rail);
}
})();

;
;(() => {
  const root = document.getElementById('journey');
  if (!root) return;

  // Each point represents a stage in the source map. Only relative highs and
  // lows are traced. A gap in the field notes stays unscored (null).
  const rows = [
    {
      id: 'mono',
      steps: [
        ['邀约预订','企业微信','受挫','导购用企业微信通知老顾客新品到店，在欧叶云登记预订。有的顾客已在线上预订，到店还得重新登记。'],
        ['接待选机','样机体验','平稳','顾客到店后，导购先了解预算和用途，再拿出样机说明功能、活动与换新权益。'],
        ['确认库存','库存系统','担忧','顾客选好机型后，导购再到代理商系统或欧叶云确认颜色和容量。','库存有出入','两套系统显示的数量有时对不上。导购要先确认哪台机器真能卖，再答复顾客。'],
        ['跨店调拨','电话与调拨单','受挫','本店缺货时，导购打电话向其他店确认库存，再提交调拨申请。','调拨受限','即使查到别店有货，跨代理商也可能无法调拨。能调时还要等审批、出库和入库。'],
        ['开单收款','欧叶云与收银机','受挫','导购在欧叶云录入顾客和商品信息，确认保障服务后收款。','支付待核对','同一笔订单分几次付款，收银机和开单页的金额有时不同步。导购得停下来逐笔核对。'],
        ['验机交付','新旧手机','平稳','核对新机和配件后，导购帮顾客迁移照片、通讯录等资料，介绍换新服务。'],
        ['售后服务','企业微信','担忧','交机后通过企业微信保持联系。遇到退换货，导购还得核对检测结果、订单与退款进度。']
      ]
    },
    {
      id: 'multi',
      steps: [
        ['邀约预订','微信与电话','担忧','导购通过微信、电话联系顾客。有的卖场还要先登记意向机型和联系方式。'],
        ['清点库存','代理商系统','受挫','在接待顾客前，导购先查代理商系统或核对库房的表，提前了解可售机型。','本店数据缺失','部分门店没有接入欧叶云的库存系统。这里查不到货，店里却可能有现货。'],
        ['接待选机','样机体验',null,'了解预算和需求后，导购结合手头的库存推荐机型。'],
        ['验机收款','扫码与收银机','受挫','导购核对机器、扫描串号，再按卖场的收银流程完成支付。','串号识别失败','验机时，手机串号有时识别不出来，导购要重新扫码才能继续。'],
        ['换机服务','新旧手机','平稳','导购协助顾客安装软件、迁移资料，需要时再补办保障服务。'],
        ['上报销量','欧叶云','受挫','收款之后，导购还要将卖出的手机串号上报到欧叶云，用于统计销量。','串号报错','顾客已经付了款，导购上报销量时却可能遇到串号报错，导致这笔销售暂时没计入业绩。'],
        ['核对业绩','销售报表','受挫','导购查看系统里的销售明细，确认卖出的手机是否计入本人业绩，退换货后还得复核。']
      ]
    }
  ];
  const bolt = '<path d="M14 1 3 14h7l-1.5 9L21 9.5h-8Z"/>';
  const plus = '<path d="M5 12h14M12 5v14"/>';
  const minus = '<path d="M5 12h14"/>';
  const mouths = {平稳:'M9 16H17',担忧:'M9 18L17 16',受挫:'M8 19Q13 13 18 19'};
  function drawCurve(row, lane) {
    const points = row.steps.map(([, , feel], i) => [i*100+50, {平稳:23, 担忧:51, 受挫:76}[feel] ?? 76]);
    function wave(depth) {
      return points.map(([x,y],i)=>{
        const h = y + depth * (99 - y);
        if (!i) return 'M'+x+' '+h;
        const [px,py] = points[i-1];
        return 'C'+(px+50)+' '+(py+depth*(99-py))+' '+(x-50)+' '+h+' '+x+' '+h;
      }).join('');
    }
    const id = 'jr-wave-' + row.id;
    const sweeps = Array.from({length:13},(_,i)=>'<path d="' + wave((i+1)/14) + '" opacity="' + (.28-(i*.018)).toFixed(3) + '" vector-effect="non-scaling-stroke"/>').join('');
    const d = wave(0);
    lane.innerHTML = '<svg class="jr-curve" viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="'+id+'" x1="0" x2="0" y1="0" y2="1"><stop stop-color="currentColor" stop-opacity=".12"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="'+d+'V100H50Z" fill="url(#'+id+')"/>' +
      '<g fill="none" stroke="currentColor" stroke-width=".75">' + sweeps +
      '<path d="'+d+'" stroke-width="2.3" vector-effect="non-scaling-stroke"/></g></svg>';
    return points;
  }
  rows.forEach(row => {
    const article = root.querySelector('#'+row.id);
    const read = article.querySelector('.jr-read');
    const overview = Array.from(read.children,el=>el.textContent);
    const lane = article.querySelector('.jr-route');
    const points = drawCurve(row,lane);
    const alertSummary = document.createElement('p');
    alertSummary.className = 'jr-breaks';
    alertSummary.textContent = row.steps.map(step => step[4]).filter(Boolean).join(' · ');
    read.before(alertSummary);
    let selected = null;
    function toggle(button, active) {
      button.setAttribute('aria-pressed', String(active));
      if (!button.hasAttribute('data-alert')) button.querySelector('.jr-action .ico').innerHTML = active ? minus : plus;
    }
    row.steps.forEach(([name,tool,feel,action,issue,cause],i) => {
      const button = document.createElement('button');
      button.type='button';
      button.className='jr-step';
      if (issue) button.dataset.alert='';
      button.setAttribute('aria-pressed','false');
      button.setAttribute('aria-controls',read.id);
      button.setAttribute('aria-label',[name,issue ? '体验断点 '+issue : tool,feel?'导购情绪'+feel:'情绪未单独记录'].join('，'));
      button.style.setProperty('--jr-y',points[i][1]+'%');
      const expression = feel ? '<circle cx="9" cy="10" r="1.3"/><circle cx="17" cy="10" r="1.3"/><path d="'+mouths[feel]+'"/>' : '<path d="M9 13h8"/>';
      button.innerHTML = '<span class="jr-action"><span>'+name.slice(0,2)+'<span class="jr-half">'+name.slice(2)+'</span></span><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(issue?bolt:plus)+'</svg></span>' +
        '<span class="jr-tool">'+(issue||tool)+'</span><span class="jr-mood" aria-hidden="true"><span class="jr-face" data-feel="'+(feel||'未单独记录')+'"><svg viewBox="0 0 26 26">'+expression+'</svg></span></span>';
      button.addEventListener('click',()=>{
        if (selected) toggle(selected, false);
        selected = selected===button ? null : button;
        if (selected) toggle(selected, true);
        const [title,copy] = selected ? [name+' · '+(issue || tool), cause || action] : overview;
        read.firstElementChild.textContent = title;
        read.lastElementChild.textContent = copy;
      });
      lane.append(button);
    });
  });
})();

;
;(() => {
  const families = [{"t":"数据与状态难核实","d":"明确数据来源、更新时间和覆盖范围，让员工知道何时可以直接用、何时需要核实。","ids":[1,2,8,10,23,27,33,42,45,48,54,61,65,66,67,69],"modules":["打卡考勤","库存查询","门店预定","我的销量","门店拜访","薪酬提成","大数据","零售报量","欧pos"]},{"t":"运行不稳、响应慢","d":"按使用场景制定验收标准，把等待、失败和中断恢复纳入核心流程测试。","ids":[6,17,34,38,47,49,50,52,68],"modules":["打卡考勤","门店进货","门店360","小O课堂","大数据","小O助手"]},{"t":"决策信息难找、难比较","d":"按岗位要做的决定组织信息，先给出可比较的选项，再保留追查明细的路径。","ids":[9,12,22,24,26,28,29,30,31,32,40,51,53,57,58,59,62,63,64,70,71,72,73],"modules":["库存查询","门店预定","欧pos","门店360","待办","小O助手","保障服务","订单查询","平面广告","大数据"]},{"t":"操作和交接反复","d":"沿任务交接过程追踪数据，在授权范围内复用已确认信息，保留中断前的进度。","ids":[5,13,14,15,16,18,19,20,21,25,44,46,55,56,60,74],"modules":["打卡考勤","串码流转","门店进货","门店预定","欧pos","待办","薪酬提成","零售报量","大数据","分货","电子价签"]},{"t":"任务分派和时机错位","d":"根据责任人、任务状态和时限安排提醒，区分必须立即响应和可以稍后处理的工作。","ids":[3,4,7,11,39,41,43],"modules":["打卡考勤","库存查询","待办"]},{"t":"培训考核与实战脱节","d":"从真实接待中收集难题，用岗位表现验证训练效果，让一线反馈参与课程更新。","ids":[35,36,37],"modules":["小O课堂"]}];
  const palette=['#3774a3','#007d60','#bb6633'];
  const shades=['#d3e6f6','#aeebd3','#ffe2bf'];
  const pairs=[0,0,1,1,1,2];
  const dec = n=> Math.round(n*100)/100;
  function curve(x,y,u,v) {
    const gap=(u-x)*.5;
    return 'M'+dec(x)+' '+dec(y)+'C'+dec(x+gap)+' '+dec(y)+' '+dec(u-gap)+' '+dec(v)+' '+dec(u)+' '+dec(v);
  }
  function line(x,y,u,v,w,ink,a=1){
    return '<path fill="none" d="'+curve(x,y,u,v)+'" stroke="'+ink+'" stroke-width="'+dec(w)+'" opacity="'+a+'"/>';
  }
  // Parallel cubic edges keep the volume continuous on narrow touch screens.
  function ribbon(x,y,u,v,w,ink,a=1) {
    const top=curve(x,y-w/2,u,v-w/2);
    const bottom=curve(u,v+w/2,x,y+w/2).replace(/^M/,'L');
    return '<path d="'+top+bottom+'Z" fill="'+ink+'" opacity="'+a+'"/>';
  }
  function dot(x,y,r,c,id){
    return '<circle cx="'+dec(x)+'" cy="'+dec(y)+'" r="'+dec(r)+'" fill="'+c+'"'+(id?' data-record="'+id+'"':'')+'/>';
  }
  function drawFamilies(root,box,w,h,rows) {
    const small=w<580, dst=[...root.querySelectorAll('.goals>div')].map(box);
    const x=box(root.querySelector('.flow-root')).right+ (small?3:16);
    let art='', k=0;
    families.forEach((f,i)=>{
      const r=rows[i], j=pairs[i], goal=dst[j], c=palette[j], n=f.ids.length;
      const end=goal.left-(small?3:12), to=r.left-(small?2:7), start=r.right+(small?2:7);
      const height=small?1.7:2;
      art+='<g data-stream="'+i+'">';
      // One thread per source entry. Colour denotes the strategy, not priority.
      f.ids.forEach((id,p)=>{
        const y=h*(.032+.936*k/73);
        const t=n>1?p/(n-1)-.5:0;
        const a=x+(to-x)*(.045+.156*(1+Math.cos(k*.38)));
        art+=line(a,y,to,r.y+t*(n-1)*height,small?.95:1.2,c,.43)+dot(a,y,small?1.6:2.25,c,id);
        k++;
      });
      const sibling=pairs.slice(0,i).reduce((sum,g,m)=>sum+(g===j?families[m].ids.length:0),0);
      const total=families.reduce((s,group,m)=>s+(pairs[m]===j?group.ids.length:0),0);
      const y=goal.y+(sibling+n*.5-total*.5)*1.1;
      art+=ribbon(start,r.y,end,y,n*1.1,shades[j]);
      for(let p=0;p<n;p++)art+=line(start,r.y+(p-n*.5+.5)*1.1,end,y+(p-n*.5+.5)*1.1,.51,c,.52);
      art+='</g>';
    });
    return art;
  }
  function setup(root,draw,explain) {
    const info=root.nextElementSibling, initial=info.innerHTML, svg=root.querySelector('svg');
    const buttons=[...root.querySelectorAll('.route-btn')];
    let chosen=-1;
    function emphasis(i) {
      root.querySelectorAll('[data-stream]').forEach(g=>g.classList.toggle('faded',i>=0&&Number(g.dataset.stream)!==i));
      root.querySelectorAll('.goals>div').forEach((el,k)=>el.classList.toggle('faded',i>=0&&pairs[i]!==k));
    }
    function render() {
      const {top,left,width,height}=root.getBoundingClientRect();
      if (!width) return;
      const box=el=>{
        const rect=el.getBoundingClientRect();
        return {left:rect.left-left,right:rect.right-left,y:rect.top-top+rect.height*.5};
      };
      svg.innerHTML=draw(root,box,width,height,buttons.map(box));
      emphasis(chosen);
    }
    buttons.forEach((btn,i)=>{
      btn.addEventListener('click',()=>{
        chosen=chosen===i?-1:i;
        buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===chosen));
        info.innerHTML=chosen<0?initial:explain(chosen);
        emphasis(chosen);
        if (chosen >= 0) {
          const over=info.getBoundingClientRect().bottom - innerHeight + 14;
          const head=document.querySelector('.folio-bar').offsetHeight;
          const room=btn.getBoundingClientRect().top-head-9;
          if(over>2 && room>0) window.scrollBy({top:Math.min(over,room),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        }
      });
      btn.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&chosen<0)emphasis(i)});
      btn.addEventListener('pointerleave',()=>emphasis(chosen));
    });
    render();
    if ('ResizeObserver' in window) {
      const observer=new ResizeObserver(render);
      observer.observe(root);buttons.forEach(b=>observer.observe(b));
    } else window.addEventListener('resize',render);
    document.fonts.ready.then(render);
  }
  setup(document.querySelector('.cluster-map'),drawFamilies,i=>{
    const {modules,d,t,ids}=families[i];
    const related = i===2 ? ['stock','4.1 一线决策支持'] : i===5 ? ['ai','4.2 岗位培养与 AI 陪练'] : null;
    const jump = related ? '<a class="flow-read" href="#'+related[0]+'">查看案例 '+related[1]+'<svg class="ico" aria-hidden="true"><use href="#arrow"/></svg></a>' : '';
    return '<b>'+t+' · '+ids.length+' 条</b><div><p>'+d+'</p><span>涉及'+modules.map(m=>m.replace('欧pos','欧 POS').replace('门店360','门店 360').replace('小O','小 O ')).join('、')+'</span>'+jump+'</div>';
  });
})();

;
;(() => {
  function bind(container,select,root=0) {
    const btns=[...document.querySelectorAll(container+' button')];
    function activate(idx,reveal=true) {
      btns.forEach((b,j)=>b.setAttribute('aria-pressed',idx===j));
      select(idx);
      if (!reveal) return;
      const output=document.getElementById(btns[idx].getAttribute('aria-controls'));
      const bar=document.querySelector('.folio-bar').getBoundingClientRect().bottom;
      const area=btns[idx].closest('.loop,.decision-roles');
      const start=Math.max(area.getBoundingClientRect().top, output.getBoundingClientRect().bottom - innerHeight + bar + 20);
      const bottom=output.getBoundingClientRect().bottom;
      const room=Math.min(start,btns[idx].getBoundingClientRect().top)-bar-10;
      const delta=Math.min(room, bottom-innerHeight+10);
      if (delta>2) window.scrollBy({top:delta,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
    btns.forEach((b,i)=>{
      b.onclick=()=>activate(i);
      b.addEventListener('keydown',e=>{
        if(e.key!=='ArrowLeft' && e.key!=='ArrowRight')return;
        const j=(i+(e.key==='ArrowLeft'?-1:1)+btns.length)%btns.length;
        e.preventDefault();btns[j].focus();activate(j);
      });
    });
    activate(root,false);
  }
  const decision=document.querySelectorAll('.decision-path b');
  const info=[
    Array.from(decision,b=>b.textContent),
    ['哪些货应该优先补？','近期实销、可用库存和在途数量','销量统计口径、到货时间和调配范围','区分调货与补货，交给业务员跟进'],
    ['新品销售落后，先去哪家店？','由 AI 对齐两代机型开售天数，比较各店销量','库存记录是否完整、销量上报是否及时','AI 标记异常门店，业务员到店核实原因']
  ];
  bind('.decision-roles',i=>decision.forEach((node,k)=>node.textContent=info[i][k]));
  const readout=document.getElementById('stage-content');
  const stages=[
    [...readout.querySelectorAll(':scope>span,h4,p,div span')].map(x=>x.textContent),
    ['02 / 06　店长与培训团队','找出导购在哪一步需要帮助','同样是推荐不合适，可能缺少产品知识，也可能没有问清顾客用途。让店长标记最先出现偏差的环节，分别安排补课、追问练习或方案比较。','按岗位能力整理的训练目标'],
    ['03 / 06　内容运营','一道练习只考一个关键判断','官方资料用来校准事实，外部测评提供问题线索。先核实产品差异和限制，再编写题目。把高频难题做成可暂停的短练习，晨会集中讲解，空闲时再练。','含资料版本和判断依据的情境题'],
    ['04 / 06　AI 与导购','让顾客的下一句取决于导购怎么问','AI 扮演顾客，逐步透露预算和用途。导购需要确认顾虑，再解释取舍。遇到资料没覆盖的情况，练习如何说明不确定性并请人核实。','可追溯的接待过程与关键判断'],
    ['05 / 06　AI 与带教人','让店长复核有争议的评分','AI 标出事实依据、遗漏条件和推荐理由。店长对照两组答卷，检查同义表达有没有被误判、只背参数能否过关。修正标准后，用同一批样本复测。','可复核的评分依据与争议样本'],
    ['06 / 06　门店与运营','回到柜台，看学过的内容用上了没有','店长观察相似接待，记录导购能否听懂新问法、解释选择。多人在同一处出错，先排查资料和题目，再决定是否需要追加训练。','带回下一轮课程的真实难题']
  ];
  const svg=document.querySelector('.loop-graphic');
  const xy=(rad,angle)=>[180+rad*Math.sin(angle),144-rad*Math.cos(angle)].map(n=>n.toFixed(2)).join(' ');
  let markup='';
  for(let j=0;j<6;j++) {
    const a=Math.PI*j/3,b=a+Math.PI/3;
    markup+='<g>';
    for(let line=-6;line<=6;line++){
      const r=122+line*1.9;
      markup+='<path d="M'+xy(122,a)+' Q'+xy(r*1.18,(a+b)/2)+' '+xy(122,b)+'" stroke="currentColor" stroke-width=".95" opacity=".53"/>';
    }
    markup+='<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.6" transform="translate('+xy(123,(a+b)/2)+') rotate('+(j*60+30)+')" d="M-4-5L2 0l-6 5"/></g>';
  }
  svg.innerHTML=markup;
  bind('.loop',i=>{
    [...svg.children].forEach((g,k)=>g.classList.toggle('current',i===k));
    readout.querySelectorAll(':scope>span,h4,p,div span').forEach((node,k)=>node.textContent=stages[i][k]);
  });
})();

;
;(() => {
 const evolution=document.getElementById('store-evolution');
 const options=Array.from(document.querySelectorAll('.scene-switch button'));
 const fields=[...evolution.querySelectorAll('.retail-needs span,.shared-scene strong,.evolution-phases p,.evolution-origin span')];
 const link=evolution.querySelector('.evolution-origin a');
 const scenes=[
  {values:fields.map(el=>el.textContent),label:link.firstChild.data,url:link.hash},
  {values:[
   '让各店准确介绍新机卖点','导购准备销售话术','回答追问，讲清机型差异',
   '小 O 课堂提供产品课和陪练。导购还会看第三方测评，了解官方课程很少提到的短板。',
   '按顾客的预算、用途和顾虑整理对比资料，配上接待间隙能完成的短练习。',
   'AI 扮演顾客，随导购的回答改变追问。店长复核有争议的评分，再到柜台观察接待。','四店访谈 · 有导购把官方资料和第三方测评整理成自己的话术。'
  ],label:'回看案例二',url:'#ai'}
 ];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function changeScene(index) {
  if(options[index].getAttribute('aria-pressed')==='true') return;
  const selected=scenes[index];
  options.forEach((b,k)=>b.setAttribute('aria-pressed',index===k));
  fields.forEach((f,k)=>f.textContent=selected.values[k]);
  link.firstChild.data=selected.label;
  link.setAttribute('href',selected.url);
  if(!reduce.matches) {
   evolution.querySelectorAll('.phase-visual > svg').forEach((svg,i)=>{
    svg.getAnimations().forEach(effect=>effect.cancel());
    svg.animate([{transform:'translateY(3px)'},{transform:'translateY(-4px)',offset:.36},{transform:'none'}],{duration:465,delay:i*65,easing:'cubic-bezier(.18,.7,.25,1)'});
   });
  }
 }
 options.forEach((b,k)=>{
  b.addEventListener('click',()=>changeScene(k));
  b.addEventListener('keydown',e=>{
   const idx={ArrowLeft:1-k,ArrowRight:1-k,Home:0,End:1}[e.key];
   if(idx===undefined)return;
   e.preventDefault();
   options[idx].focus({preventScroll:true});
   changeScene(idx);
  });
 });
 const picks=[...document.querySelectorAll('.principle-pick')];
 const target=b=>document.getElementById(b.getAttribute('aria-controls'));
 picks.forEach((b,i)=> {
  b.addEventListener('click',()=>{
   const open=b.getAttribute('aria-expanded')!=='true';
   const prevY=b.getBoundingClientRect().top;
   picks.forEach(item=>{
    const selected=item===b&&open;
    target(item).hidden=!selected;
    item.setAttribute('aria-expanded',selected);
   });
   if(!open)return;
   const current=b.getBoundingClientRect(), end=target(b).getBoundingClientRect().bottom;
   const safeY=document.querySelector('.folio-bar').getBoundingClientRect().bottom+10;
   const moved=current.top-prevY;
   // Keep the picked row and the records it reveals together, including on short screens.
   const amount=Math.min(current.top-safeY,Math.max(moved,end-innerHeight+16));
   if(Math.abs(amount)>1)window.scrollBy({top:amount,behavior:'instant'});
  });
  b.addEventListener('keydown',e=>{
   if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
   e.preventDefault();
   const to=e.key==='Home'?0:e.key==='End'?picks.length-1:(i+picks.length+(e.key==='ArrowDown'?1:-1))%picks.length;
   picks[to].focus();
  });
 });
})();

;
;(() => {
  const viewer = document.getElementById('viewer');
  const el = selector => viewer.querySelector(selector);
  const canvas = el('.canvas'), image = el('img'), state = el('.oy-view-state');
  const caption = el('#viewer-title'), hint = el('#oy-view-hint');
  const plus = el('#zoom'), minus = el('#oy-zoom-out'), fit = el('#oy-fit'), find = el('#oy-find');
  const launch = 'button[data-src]';
  const clamp = (v,min,max) => Math.max(min, Math.min(v,max));
  let source, focusX, scale, minimum, ready, pan;
  const ledger = [...document.querySelectorAll('button[data-ledger]')];
  const captures = [...document.querySelectorAll('.capture-spread button')];
  let sheets = ledger;
  const pager = el('#sheet-nav'), back = el('[data-prev]'), next = el('[data-next]');
  let sheet = -1;
  function flip(index) {
    const page = sheets[index];
    if (!page) return;
    sheet = index;
    back.disabled = index === 0;
    next.disabled = index === sheets.length - 1;
    pager.querySelector('span').textContent = (index+1)+' / '+sheets.length;
    show(page.dataset.src,page.dataset.title);
  }
  back.onclick = () => flip(sheet-1);
  next.onclick = () => flip(sheet+1);
  let lastWidth = 0, lastHeight = 0;
  document.querySelectorAll(launch).forEach(button => button.setAttribute('aria-haspopup', 'dialog'));

  // Scroll the native view in image coordinates, so a tapped detail stays in view.
  function render(size, x=.5, y=.5) {
    if (!ready) return;
    scale = clamp(size,minimum,4);
    image.style.width = Math.floor(image.naturalWidth * scale) + 'px';
    image.style.height = Math.floor(image.naturalHeight * scale) + 'px';
    canvas.scrollLeft = image.offsetWidth * x - canvas.clientWidth / 2;
    canvas.scrollTop = image.offsetHeight * y - canvas.clientHeight / 2;
    const fitNow = scale <= minimum + .0001;
    canvas.classList.toggle('can-pan', !fitNow);
    hint.textContent = fitNow ? '点按图片放大，拖动查看细节' : '可拖动或用方向键平移，点「全图」还原';
    minus.disabled = fitNow;
    plus.disabled = scale >= 4;
    fit.disabled = find.disabled = false;
    el('#oy-view-scale').textContent = Math.round(scale * 100) + '%';
  }

  function fitFrame() {
    if (!viewer.open || !ready) return;
    lastWidth = canvas.offsetWidth;
    lastHeight = canvas.offsetHeight;
    minimum = Math.min(1.25, lastWidth / image.naturalWidth, lastHeight / image.naturalHeight);
    render(minimum);
  }

  function centerCoord(visible, total, scrolled) {
    return visible >= total ? .5 : (scrolled + visible / 2) / total;
  }
  function adjust(larger) {
    if (!ready) return;
    if (larger && scale === minimum && focusX !== null) {
      render(Math.max(1.45,minimum * 1.75),focusX,.36);
      return;
    }
    render(larger ? Math.max(1,scale * 1.6) : scale / 1.6,
      centerCoord(canvas.clientWidth,image.offsetWidth,canvas.scrollLeft),
      centerCoord(canvas.clientHeight,image.offsetHeight,canvas.scrollTop));
  }

  function show(src, title, focal) {
    ready = false;
    const map = src.match(/ouyeyun-journey-(mono|multi)\.jpg/i);
    focusX = map ? clamp(Number.isFinite(parseFloat(focal)) ? parseFloat(focal) : (map[1] === 'mono' ? 43 : 19), 0, 100) / 100 : null;
    find.hidden = !map;
    caption.textContent = image.alt = title;
    state.hidden = false;
    state.textContent = '正在加载原图…';
    image.hidden = true;
    el('#oy-view-scale').textContent = '';
    plus.disabled = minus.disabled = fit.disabled = find.disabled = true;
    image.onload = () => {
      if (!viewer.open) return;
      state.hidden = true;
      image.hidden = false;
      ready = true;
      fitFrame();
      // Start on the specific row represented by the selected item.
      // The full uncropped record stays accessible through 全图.
      if (source.dataset.row && sheet < 0) {
        const x = Number(source.dataset.col || 0.405);
        render(clamp(canvas.clientWidth/354,0.88,1.26),x,Number(source.dataset.row));
      }
    };
    image.onerror = () => {
      state.textContent = '未能打开这张原图，请检查作品集素材是否完整。';
      hint.textContent = '';
    };
    image.src = src;
  }

  document.addEventListener('click', event => {
    const button = event.target.closest(launch);
    if (!button || viewer.open || button.disabled) return;
    const data = button.dataset;
    if (!data.src) return;
    event.preventDefault();
    source = button;
    const label = data.title || button.querySelector('img')?.alt || '门店调研资料';
    document.documentElement.classList.add('oy-show-original');
    viewer.showModal();
    const strip = captures.includes(button);
    sheets = strip ? captures : ledger;
    pager.setAttribute('aria-label',strip ? '翻看现场录像截帧' : '翻看问题台账');
    back.setAttribute('aria-label',back.title=strip?'上一张截帧':'上一页台账');
    next.setAttribute('aria-label',next.title=strip?'下一张截帧':'下一页台账');
    sheet = sheets.indexOf(button);
    pager.hidden = sheet < 0;
    if (sheet >= 0) flip(sheet);
    else show(data.src,label,data.focus);
  });
  plus.onclick = () => adjust(true);
  minus.onclick = () => adjust(false);
  fit.onclick = fitFrame;
  find.onclick = () => render(Math.max(1.45,minimum * 1.75),focusX,.36);
  el('#done').onclick = () => viewer.close();

  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const key = event.key;
    const dx = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0;
    const dy = key === 'ArrowDown' ? 1 : key === 'ArrowUp' ? -1 : 0;
    if (key === '+' || key === '=') adjust(true);
    else if (key === '-' || key === '_') adjust(false);
    else if (key === '0') fitFrame();
    else if (key === 'Enter' && event.target === canvas) scale === minimum ? adjust(true) : fitFrame();
    else if (dx && sheet >= 0 && scale === minimum) flip(sheet+dx);
    else if (dx || dy) canvas.scrollBy(dx * 80,dy * 80);
    else return; // Let the native dialog handle Escape and focus traversal.
    event.preventDefault();
  });

  // Touch pans natively. Capture mouse drags so a release outside never closes the viewer.
  let moved = false;
  function stopPan() {
    pan = null;
    canvas.classList.remove('dragging');
  }
  viewer.addEventListener('pointerdown', event => {
    moved = false;
    if (!ready || event.target !== image || event.pointerType === 'touch' || event.button !== 0 || scale === minimum) return;
    pan = {id:event.pointerId, x:event.clientX, y:event.clientY, left:canvas.scrollLeft, top:canvas.scrollTop};
    image.setPointerCapture(event.pointerId);
    canvas.classList.add('dragging');
  });
  image.addEventListener('pointermove', event => {
    if (!pan || event.pointerId !== pan.id) return;
    const dx = event.clientX - pan.x, dy = event.clientY - pan.y;
    if (!moved && Math.abs(dx)+Math.abs(dy) <= 4) return;
    moved = true;
    canvas.scrollLeft = pan.left - dx;
    canvas.scrollTop = pan.top - dy;
  });
  image.addEventListener('lostpointercapture', stopPan);
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target === canvas || event.target.classList.contains('oy-view-state')) {
      if (!moved) viewer.close();
      return;
    }
    if (!ready || event.target !== image || moved) return;
    if (scale !== minimum) { fitFrame(); return; }
    const rect = image.getBoundingClientRect();
    render(Math.max(1.2,minimum * 2), (event.clientX-rect.left)/rect.width, (event.clientY-rect.top)/rect.height);
  });
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('oy-show-original');
    ready = false;
    moved = false;
    stopPan();
    image.onload = image.onerror = null;
    image.removeAttribute('src');
    source?.focus({preventScroll:true});
  });
  const resized = () => {
    if (viewer.open && (canvas.offsetWidth !== lastWidth || canvas.offsetHeight !== lastHeight)) fitFrame();
  };
  if ('ResizeObserver' in window) new ResizeObserver(resized).observe(canvas);
  else window.addEventListener('resize', resized);
})();
