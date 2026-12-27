// Fixed glass plates with hover, touch, and keyboard inspection.
function initFlowOptics(model, stages, reduced) {
 const body = model.querySelector('.optics-body');
 const steps = model.querySelector('.optics-steps');
 const caption = model.nextElementSibling;
 const descriptions = [
  '结构化拆解业务目标与约束',
  'DeepDesign + UX Skill 推演方向与原型',
  'UI Skill 仓级复用直出 TSX 源码',
  'Playwright 74 项双视口布局门禁',
  '研发评审 PR 并联调发布',
  '隔离测试沉淀公共 Skill 复利'
 ];
 let active = -1;
 const highlights = [];
 const buttons = stages.map((name, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', name + '，' + descriptions[i]);
  button.addEventListener('pointerenter', e => {
   if (e.pointerType === 'mouse') show(i);
  });
  button.addEventListener('click', () => show(i));
  button.addEventListener('focus', () => show(i));
  button.addEventListener('keydown', e => {
   if (e.key === 'Escape') {clear(); return}
   if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
   e.preventDefault();
   buttons[(i + (e.key === 'ArrowRight' ? 1 : 5)) % 6].focus({preventScroll:true});
  });
  steps.appendChild(button);
  return button;
 });

 // Project each left glass edge using the same orthographic camera as ray.cpp.
 // Keep the hit regions stationary during the subtle pointer tilt.
 function locate() {
  const yaw = .69, pitch = .435;
  const side = Math.hypot(1,yaw);
  const length = Math.hypot(side,pitch);
  const positions = buttons.map((_,i) => {
   const rim = i === 0 || i === 5;
   const x = (i-2.5)*.94 - (rim ? .1425 : .0875);
   const y = rim ? 1.035 : .998;
   const left = .5 + (x - yaw*y)/(7.66*side);
   const top = .5 - ((pitch*(yaw*x + y) + side*side*y)/(side*length) + .036)/(7.66*5/8);
   return {left,top};
  });
  const edges = positions.map(p => p.left);
  edges[0] -= .035;
  edges.push(edges[5] + 2.25*yaw/(7.66*side));
  buttons.forEach((button,i) => {
   const {left,top} = positions[i];
   highlights[i] = {x: left*100+'%', y: top*100+'%'};
   button.style.left = 100*edges[i]+'%';
   button.style.width = 100*(edges[i+1]-edges[i])+'%';
   button.style.top = top*100+'%';
  });
  body.style.setProperty('--slope',Math.atan(pitch/(yaw*length))+'rad');
 }
 function light(i) {
  body.style.setProperty('--lit-x', highlights[i].x);
  body.style.setProperty('--lit-y', highlights[i].y);
 }
 function show(i) {
  if (active === i) return;
  active = i;
  light(i);
  caption.querySelector('b').textContent = stages[i];
  caption.querySelector('span').textContent = descriptions[i];
  model.classList.add('inspecting');
 }
 function clear() {
  if (active < 0) return;
  active = -1;
  model.classList.remove('inspecting');
  body.style.removeProperty('--rx');
  body.style.removeProperty('--ry');
 }
 model.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || reduced.matches || active < 0) return;
  const b = model.getBoundingClientRect();
  body.style.setProperty('--rx', (0.5-(e.clientY-b.top)/b.height)*9+'deg');
  body.style.setProperty('--ry', ((e.clientX-b.left)/b.width-0.5)*12+'deg');
 });
 steps.addEventListener('pointerleave', e => {
  if (e.pointerType === 'mouse') clear();
 });
 model.addEventListener('focusout', e => {if (!model.contains(e.relatedTarget)) clear()});
 document.addEventListener('pointerdown', e => {if (!model.contains(e.target)) clear()}, {passive:true});

 locate();
 // Replay on entering the results or hovering the whole model, not between plates.
 const pulse = body.querySelector('.optics-pulse');
 let visible = false, ready;
 function playPulse() {
  if (!visible || reduced.matches) return;
  ready ??= Promise.all([body.querySelector('img').decode(), pulse.decode()]);
  ready.then(() => {
   if (!visible || reduced.matches) return;
   if (pulse.classList.contains('passing')) {
    pulse.classList.remove('passing');
    // Commit the reset even when hovering again before the previous sweep finishes.
    void pulse.offsetWidth;
   }
   pulse.classList.add('passing');
  }).catch(() => { ready = null });
 }
 model.addEventListener('pointerenter', e => {
  if (e.pointerType === 'mouse') playPulse();
 });
 return function setVisible(next) {
  if (next === visible) return;
  visible = next;
  if (visible) playPulse();
  else pulse.classList.remove('passing');
 };
}
