const box=document.createElement('dialog'),buttons=[...document.querySelectorAll('figure button')]
box.setAttribute('aria-label','查看设计稿')
box.innerHTML='<form method="dialog"><button>关闭 ×</button><button type="button">放大 ＋</button><button type="button" aria-label="上一张">←</button><button type="button" aria-label="下一张">→</button><span aria-live="polite"></span></form><div><img alt=""></div>'
document.body.append(box)
const [,scale,prev,next]=box.querySelectorAll('button'),photo=box.querySelector('img'),view=photo.parentNode
let index=0
function show(i){
 if(i<0||i>=buttons.length)return
 index=i
 const img=buttons[i].querySelector('img')
 photo.src=img.src;photo.alt=img.alt;photo.className=''
 photo.style.setProperty('--native',Math.max(img.width*1.6,Number(img.getAttribute('width'))||img.naturalWidth,720)+'px')
 prev.disabled=i===0;next.disabled=i===buttons.length-1
 scale.textContent='放大 ＋'
 box.querySelector('span').textContent=(i+1)+' / '+buttons.length
 view.scrollTo(0,0)
}
buttons.forEach((b,i)=>{b.setAttribute('aria-label','放大查看'+b.querySelector('img').alt);b.onclick=()=>{box.showModal();show(i)}})
prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1)
box.onkeydown=e=>{if(!photo.classList.contains('zoom')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1))}}
photo.onclick=scale.onclick=()=>{scale.textContent=photo.classList.toggle('zoom')?'适应窗口':'放大 ＋';view.scrollTo(0,0)}
