(() => {
 const menu=document.querySelector('.collection-menu');
 if (!menu) return;
 document.addEventListener('click',event=>{if(!menu.contains(event.target))menu.open=false});
 document.addEventListener('focusin',event=>{if(!menu.contains(event.target))menu.open=false});
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}
 });

 const rail=document.querySelector('main > nav[aria-label]');
 if(!rail) return;
 const chapters=[...rail.querySelectorAll('a[href^="#"]')]
   .map(link=>({link,section:document.getElementById(link.hash.slice(1))}))
   .filter(item=>item.section);
 if(!chapters.length) return;
 let current, threshold;
 function mark(){
  const lastVisible=rail.hasAttribute("data-mark-end") && scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
  const active=lastVisible ? chapters[chapters.length-1] : chapters.filter(item=>item.section.getBoundingClientRect().top<=threshold).pop();
  if(active===current) return;
  current?.link.removeAttribute('aria-current');
  current=active;
  if(!current) return;
  current.link.setAttribute('aria-current','location');
  const tab=current.link.getBoundingClientRect(), bounds=rail.getBoundingClientRect();
  if(tab.left<bounds.left||tab.right>bounds.right) rail.scrollLeft+=tab.left-bounds.left-8;
 }
 function measure(){
  threshold=parseFloat(getComputedStyle(chapters[0].section).scrollMarginTop)+1;
  mark();
 }
 addEventListener('scroll',mark,{passive:true});
 addEventListener('resize',measure);
 addEventListener('load',measure);
 measure();
})();
