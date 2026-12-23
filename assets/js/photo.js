// Draws the game onto the LED matrix in the photograph. Corners are the four outer LEDs, in photo pixels (2000 x 1250).
{
const Q=[976,72.75,1758.25,114,1639.75,458.25,790.75,420.75],X0=720,Y0=15,VW=1100;
const [x0,y0,x1,y1,x2,y2,x3,y3]=Q,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,d=dx1*dy2-dx2*dy1;
const g=(dx3*dy2-dx2*dy3)/d,h=(dx1*dy3-dx3*dy1)/d,a=x1-x0+g*x1,b=x3-x0+h*x3,c=y1-y0+g*y1,e=y3-y0+h*y3;
// The board sits on its side: rows run left to right, lane D is nearest the camera.
const at=(row,col)=>{const u=row/15,v=1-col/15,w=g*u+h*v+1;return[(a*u+b*v+x0)/w,(c*u+e*v+y0)/w]};
const lane=(x,y)=>{const A=a-g*x,B=b-h*x,C=x-x0,D=c-g*y,E=e-h*y,F=y-y0;return Math.floor((1-(A*F-C*D)/(A*E-B*D))*15.99/4)};
const HUE={'#ff3a2b':['#ffa08a','#ff2c3a'],'#86e600':['#dcff3c','#b2ec00'],'#ffb52e':['#ffeaa6','#ff8b3d']};
const keys=[...document.querySelectorAll('.keys button')];
keys.forEach((k,l)=>{const[x,y]=at(-1.75,l*4+1.5);k.style.setProperty('--x',x/20+'%');k.style.setProperty('--y',y/12.5+'%')});
// Each look an LED can have is painted once, then stamped, so a redraw stays cheap.
const HALF=90,R0=30;let stamps={},made=0;
function stamp(col,dim,top,s){
  if(made!==s){stamps={};made=s}
  const key=col+dim+top;if(stamps[key])return stamps[key];
  const hue=HUE[col],make=paint=>{const c=document.createElement('canvas');c.width=c.height=Math.ceil(HALF*2*s);const x=c.getContext('2d');x.setTransform(s,0,0,s,HALF*s,HALF*s);paint(x);return c};
  return stamps[key]={
    glow:dim?null:make(x=>{const o=x.createRadialGradient(0,0,R0*.6,0,0,R0*2.6);o.addColorStop(0,hue[1]+'38');o.addColorStop(1,hue[1]+'00');x.fillStyle=o;x.fillRect(-HALF,-HALF,HALF*2,HALF*2)}),
    core:make(x=>{const f=x.createRadialGradient(0,0,0,0,0,R0);f.addColorStop(0,!dim&&top?'#fffbe8':hue[0]);f.addColorStop(.45,hue[0]);f.addColorStop(.84,hue[1]);f.addColorStop(1,hue[1]+'00');x.fillStyle=f;x.beginPath();x.arc(0,0,R0,0,7);x.fill()})};
}
window.VIEW={
  lane:(x,y)=>lane(x*VW+X0,y*VW+Y0),
  draw(ctx,el,cell){
    const s=el.width/VW;ctx.setTransform(s,0,0,s,-X0*s,-Y0*s);ctx.clearRect(X0,Y0,VW,600);
    for(let y=0;y<16;y++)for(let x=0;x<16;x++){
      const[col,dim]=cell(x,y);if(!HUE[col])continue;
      const[px,py]=at(y,x),{glow,core}=stamp(col,dim,y<3,s),w=core.width/s;
      if(glow){ctx.globalCompositeOperation='source-over';ctx.drawImage(glow,px-HALF,py-HALF,w,w)}
      ctx.globalCompositeOperation='lighten';ctx.drawImage(core,px-HALF,py-HALF,w,w);
    }
    ctx.globalCompositeOperation='source-over';
  }};
}
