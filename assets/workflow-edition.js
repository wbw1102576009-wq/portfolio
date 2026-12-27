(() => {
  // Links from the project review can also target the supporting material.
  function reveal() {
    const el = document.getElementById(location.hash.slice(1));
    if (!el) return;
    let changed=false;
    for (let n=el; n; n=n.parentElement) {
      if (n instanceof HTMLDetailsElement && !n.open) { n.open=true; changed=true; }
    }
    if(changed) requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));
  }
  for(const group of document.querySelectorAll('.ed-detail')){
    group.addEventListener('toggle',()=>{
      if(group.open) requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
    });
  }
  window.addEventListener('hashchange',reveal);
  reveal();
})();
