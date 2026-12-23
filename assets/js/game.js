// Buttons, LEDs and score display around the RTL port in rtl.js. photo.js can take over the drawing through window.VIEW.
{
const led=document.getElementById('led'),seg=document.getElementById('seg'),keys=[...document.querySelectorAll('.keys button')];
const view=window.VIEW||{},still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Medium: the design holds a press until the next game update, and at easy (6 updates a second) that wait feels like lag.
const N=16,dut=Dance(1),keyIn=[0,0,0,0],tap=[0,0,0,0];
let auto=!still,last=0,seen=true,on=false,then=0,kind='',shown=-1;

// As many 1526 Hz clocks as really passed. The autoplayer only presses keys, like anyone else.
function advance(n){
  let ticked=false;
  for(let i=0;i<n;i++)ticked=dut.clk(auto?[0,1,2,3].map(l=>dut.rows(l)[1]===1):keyIn.map((v,l)=>v||tap[l]))||ticked;
  tap.fill(0);return ticked;
}
function frame(t){
  if(!on)return;
  const n=Math.max(0,Math.min(200,Math.round((t-then)*1.526)));then=t;
  if(advance(n))lights(); // the LEDs only ever change on a game tick
  if(dut.score!==shown)digits();
  if(!auto&&!still&&t-last>25000)auto=true;
  requestAnimationFrame(frame);
}

const OFF='#5b534f',R='#ff3a2b',G='#86e600',Y='#ffb52e';
function cell(x,y){
  const p=dut.rows(x>>2),s=p[y],flash=y<3&&(p[0]===3||p[1]===2||p[2]===3);
  return[s===1?R:s===2?G:s===3?Y:OFF,y<3&&s!==1&&!flash];
}
function fit(c){const w=Math.round(c.clientWidth*devicePixelRatio),h=Math.round(c.clientHeight*devicePixelRatio);if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c.getContext('2d')}
function lights(){
  const g=fit(led),s=led.width/N;
  if(view.draw)view.draw(g,led,cell);
  else{
    g.clearRect(0,0,led.width,led.height);
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){
      const[c,dim]=cell(x,y);
      g.shadowBlur=c===OFF||dim?0:s*.7;g.shadowColor=g.fillStyle=c;g.globalAlpha=dim?.72:1;
      g.beginPath();g.arc((x+.5)*s,(y+.5)*s,s*.4,0,7);g.fill();
    }
    g.globalAlpha=1;
  }
}
function digits(){
  shown=dut.score;
  const k=fit(seg),H=seg.height,W=seg.width/4,t=H*.13;
  k.clearRect(0,0,seg.width,H);
  [...String(shown).padStart(4,'0')].forEach((d,i)=>{
    const m=[0x3f,0x06,0x5b,0x4f,0x66,0x6d,0x7d,0x07,0x7f,0x6f][d],w=W*.62,x=i*W+W*.2,h=H/2;
    const bar=(b,px,py,pw,ph)=>{const lit=m>>b&1;k.fillStyle=lit?'#ff4a35':'#3a1718';k.shadowBlur=lit?t:0;k.shadowColor='#ff3a2b';k.fillRect(px,py,pw,ph)};
    k.setTransform(1,0,-.08,1,H*.06,0);
    bar(0,x+t*.6,0,w-t*1.2,t);bar(5,x-t*.1,t*.6,t,h-t*1.1);bar(1,x+w-t*.9,t*.6,t,h-t*1.1);
    bar(6,x+t*.6,h-t/2,w-t*1.2,t);bar(4,x-t*.1,h+t*.5,t,h-t*1.1);bar(2,x+w-t*.9,h+t*.5,t,h-t*1.1);bar(3,x+t*.6,H-t,w-t*1.2,t);
    k.setTransform(1,0,0,1,0,0);
  });
}

const draw=()=>{lights();digits()};

function run(){
  const go=seen&&!document.hidden&&(auto||last>0);
  if(go&&!on){on=true;then=performance.now();requestAnimationFrame(frame)}else if(!go)on=false;
}
function press(l){
  if(auto||!last){auto=false;dut.reset();advance(300);draw()}
  last=performance.now();keyIn[l]=tap[l]=1;keys[l].classList.add('on');run();
}
const lift=l=>{keyIn[l]=0;keys[l].classList.remove('on')},poke=l=>{press(l);setTimeout(lift,90,l)};
keys.forEach((b,l)=>{
  b.addEventListener('pointerdown',e=>{e.preventDefault();press(l)});
  for(const t of['pointerup','pointerleave','pointercancel'])b.addEventListener(t,()=>lift(l));
  b.addEventListener('click',e=>{if(e.detail===0)poke(l)}); // Enter or Space on a focused button
});
// A touch on the matrix counts only as a tap, so scrolling past it never starts a game.
const lane=e=>{const b=led.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.width;poke(Math.max(0,Math.min(3,view.lane?view.lane(x,y):Math.floor(x*4))))};
led.addEventListener('pointerdown',e=>{kind=e.pointerType;if(kind!=='touch')lane(e)});
led.addEventListener('click',e=>{if(kind==='touch')lane(e)});
const which=e=>'dfjk'.indexOf(e.key.toLowerCase());
addEventListener('keydown',e=>{const l=which(e);if(l>=0&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)press(l)});
addEventListener('keyup',e=>{const l=which(e);if(l>=0)lift(l)});
addEventListener('blur',()=>[0,1,2,3].forEach(lift));
document.addEventListener('visibilitychange',run);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;run()}).observe(led);
new ResizeObserver(draw).observe(led);
advance(3000);draw();
}
