(() => {
  const lab = document.getElementById('gap-lab');
  const row = lab.querySelector('.gap-kpis');
  const table = lab.querySelector('.gap-table');
  const button = lab.querySelector('#gap-toggle');
  const badge = lab.querySelector('[role="status"]');
  const code = lab.querySelector('code');
  function measure(){
    const gap = Math.round(table.getBoundingClientRect().top - row.getBoundingClientRect().bottom);
    badge.textContent = '间距 ' + gap + ' px · ' + (gap >= 16 ? '通过' : '未通过');
  }
  button.addEventListener('click', () => {
    const fixed = lab.dataset.state !== 'fixed';
    lab.dataset.state = fixed ? 'fixed' : 'fail';
    button.textContent = fixed ? '复现原始错误' : '应用样式修复';
    code.textContent = fixed ? 'marginBottom: token.paddingMD' : 'marginBottom: 0';
    measure();
  });
  measure();
})();

(() => {
  // Returning via the case header should restore the same scene as browser Back.
  try {
    const entry=JSON.parse(sessionStorage.getItem('wb:portfolio-entry'));
    if (['cover','profile'].includes(entry?.id)) {
      document.querySelector('.folio-bar .folio-back').href = 'index.html#' + entry.id;
    }
  } catch {}
  document.querySelector('.folio-end .folio-back').href = 'index.html#cover';
  const lens = document.getElementById('detail-lens');
  const choices = Array.from(document.querySelectorAll('#ux-release .release-link'));
  const captions = [
    ['01　进入工作台，先看到什么？','默认是「今日新增」','先看「待处理」，包括昨天遗留的任务'],
    ['02　同事的工作，去哪儿找？','按工单类型分散在多个菜单','「全部工作」汇总，再按类型筛选'],
    ['03　核对完待办，怎样准备晨会？','「AI 缺陷盘点」位于末尾','「AI 总结」移到首位，可汇总多类工作']
  ];
  let selected=0;
  function inspect(index){
    if(index<0)return;
    selected=index;
    lens.dataset.slice=choices[index].getAttribute('aria-controls');
    lens.querySelector('strong').textContent=captions[index][0];
    lens.querySelectorAll('.lens-pair p span').forEach((el,n)=>el.textContent=captions[index][n+1]);
  }
  document.querySelectorAll('#ux-release :is(.release-link,.release-pin)').forEach(btn=>{
    btn.addEventListener('click',()=>inspect(choices.findIndex(item=>item.getAttribute('aria-controls')===btn.getAttribute('aria-controls'))));
  });
  lens.querySelectorAll('button').forEach((btn,i)=>btn.addEventListener('click',()=>{
    document.querySelector('[aria-controls="ux-release"]').click();
    choices[(selected+(i?1:-1)+choices.length)%choices.length].click();
  }));
})();
