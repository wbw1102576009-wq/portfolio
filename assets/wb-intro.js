// The strands weave into the same mark that anchors the header.
(()=>{
 const root=document.documentElement, opening=document.querySelector('#overture');
 if(!root.classList.contains('entering') || opening.getAnimations({subtree:true}).some(a=>a.currentTime>300)){
   root.classList.remove('entering');opening.remove();return
 }
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const mark=opening.querySelector('svg'), ink=mark.firstElementChild;
 const brand=document.querySelector('.brand svg'), nav=document.querySelector('header .wrap');
 const strand=document.createElementNS(mark.namespaceURI,'g');
 mark.prepend(strand);
 const ease='cubic-bezier(.19,.82,.2,1)';
 for(let i=0;i<19;i++){
   const line=document.createElementNS(mark.namespaceURI,'path'), v=i/18;
   line.setAttribute('fill','none');
   line.setAttribute('stroke',i===0||i===18?'#7291fb':i%4===0?'#123fff':'#19234a');
   line.setAttribute('stroke-width',.15+v*.1);
   line.setAttribute('pathLength','1');
   line.setAttribute('stroke-dasharray','1');
   line.setAttribute('d','M-240 '+(-48+v*125)+' Q-36 '+(72-v*123)+' '+(v*7.5)+' 2 L'+(10+7*v)+' 28L'+(20+7*v)+' 2M'+(24+4*v)+' '+(15-v*7)+'L'+(31+5*v)+' 28L'+(38+6*v)+' 2Q95 '+(-45+115*v)+' 284 '+(64-v*149));
   strand.append(line);
   line.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:450,delay:i*6,easing:'cubic-bezier(.55,0,.2,1)',fill:'both'})
 }
 ink.animate([{opacity:0,fill:'#1b4dff'},{opacity:1,fill:'#10141a'}],{duration:220,delay:295,fill:'both'});
 strand.animate([{opacity:1},{opacity:0}],{duration:200,delay:365,fill:'both'});
 const r=brand.getBoundingClientRect(),from=mark.getBoundingClientRect();
 mark.animate([{transform:'none'},{transform:'translate('+(r.x+r.width/2-innerWidth/2)+'px,'+(r.y+r.height/2-innerHeight/2)+'px) scale('+r.width/from.width+')'}],{duration:548,delay:535,easing:'cubic-bezier(.68,0,.15,1)',fill:'both'});
 nav.animate([{opacity:0},{opacity:1}],{duration:270,delay:878,easing:ease,fill:'backwards',id:'intro-nav'});
 const handlers=new AbortController();
 let ended=false;
 function finish(){
   if(ended)return;ended=true;
   root.classList.remove('entering');
   opening.remove();handlers.abort();
   nav.getAnimations().forEach(a=>{if(a.id==='intro-nav')a.cancel()});
 }
 for(const ev of ['pointerdown','keydown','wheel','touchstart','resize','pagehide','scroll'])addEventListener(ev,finish,{once:true,passive:true,signal:handlers.signal});
 motion.addEventListener('change',finish,{once:true,signal:handlers.signal});
 setTimeout(finish,1500);
})();
