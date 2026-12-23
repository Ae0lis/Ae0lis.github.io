// Copper: one trace per project, with 45 degree corners and a gold pad for every claim.
// The first project takes the innermost line, so nothing ever crosses.
{
const svg=document.getElementById('traces'),cover=document.querySelector('.cover'),items=[...document.querySelectorAll('.item')];
let live=-1;
function route(){
  const o=svg.getBoundingClientRect(),small=innerWidth<=820,gap=small?5:10,x0=small?11:o.width*.04+3,r=small?5:7,c=small?8:14;
  const end=cover.getBoundingClientRect().bottom,y0=(small?end:Math.max(end-120,document.querySelector('.links').getBoundingClientRect().bottom+18))-o.top;
  const at=e=>{const b=e.getBoundingClientRect(),s=getComputedStyle(e);return{x:b.left-o.left+parseFloat(s.paddingLeft)-(small?13:22),t:b.top-o.top,f:parseFloat(s.fontSize),h:parseFloat(s.lineHeight)}};
  const pad=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
  svg.innerHTML=items.map((e,i)=>{
    const h=at(e.querySelector('h2')),k=items.length-1-i,x=x0+k*gap,y=h.t+h.f*.55,top=small?y0:y0+k*15;
    const pads=[...e.querySelectorAll('.facts li')].map(f=>{const p=at(f);return p.t+p.h/2});
    return`<g><path d="M${x} ${top}V${y-c}L${x+c} ${y}H${h.x}${pads.length?`M${h.x} ${y}V${pads.at(-1)}`:''}"/>${small?'':pad(x,top,4)}${pad(h.x,y,r)}${pads.map(p=>pad(h.x,p,r-1.5)).join('')}</g>`;
  }).join('');
  light();
}
// The project in view lights its trace.
function light(){[...svg.children].forEach((g,i)=>g.classList.toggle('on',i===live))}
const io=new IntersectionObserver(es=>{for(const e of es){const i=items.indexOf(e.target);if(e.isIntersecting)live=i;else if(live===i)live=-1}light()},{rootMargin:'-50% 0px -50% 0px'});
items.forEach(e=>io.observe(e));
new ResizeObserver(route).observe(document.querySelector('main'));
document.fonts.ready.then(route);
}
