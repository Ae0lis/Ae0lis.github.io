// JavaScript port of the game's SystemVerilog, register by register, at the same 1526 Hz clock.
// Source: github.com/Ae0lis/dancing-with-your-thumbs. States: 0 none, 1 red, 2 green, 3 yellow.
function Dance(difficulty=0){
  const RELOAD=[0,127,169,190][difficulty],SEED=[0,256,512,768];
  let ticker,update,pending,digits,lanes;
  const reset=()=>{ticker=RELOAD;update=pending=digits=0;lanes=SEED.map(s=>({ps:new Uint8Array(16),lfsr:s,delay:0,between:0,select:0,hold:0}))};
  // Light_Column: everything combinational for one lane
  function comb(L){
    const p=L.ps,b=L.hold,red=r=>p[r]===1;
    const good1=red(0)&&b,perf=red(1)&&b,good0=red(2)&&b,start=perf||good1||good0;
    let loss=red(0)&&!b,any=red(0)||red(1)||red(2);
    for(let r=3;r<16;r++)if(red(r)){any=true;if(b)loss=true}
    const keep=L.delay!==5&&(start||L.delay!==0);
    return{b,good:good0||good1,perf,start,loss,any:any||start||keep,keep,score:loss?-2:good0||good1?1:perf?2:0};
  }
  function clk(keys){
    const tick=ticker===254;
    if(tick){
      let sum=0;
      for(const L of lanes){
        const c=comb(L),p=L.ps,n=new Uint8Array(16),b=c.b;sum+=c.score;
        const good=(r,above)=>p[r]===0||p[r]===1?2:p[r]===2?(above&&!b?1:c.perf?3:2):c.keep?3:2;
        n[0]=good(0,p[1]===1);
        n[1]=p[1]===0||p[1]===1?3:p[1]===2?(c.keep?2:3):(p[2]===1&&!b?1:c.good?2:3);
        n[2]=good(2,p[3]===1);
        for(let r=3;r<15;r++)n[r]=p[r]===0&&p[r+1]===1&&!b?1:0;
        n[15]=p[15]===0&&L.lfsr<128&&!c.any?1:0;
        L.ps=n;L.delay=L.delay===5||(!c.start&&L.delay===0)?0:L.delay+1;
      }
      pending=update;update=sum;ticker=RELOAD;
    }else{
      if(pending<0&&digits){pending++;digits--}else if(pending>0){pending--;digits=Math.min(9999,digits+1)}
      ticker++;
    }
    lanes.forEach((L,i)=>{
      L.lfsr=L.lfsr>>1|(~(L.lfsr>>3^L.lfsr)&1)<<9;
      L.hold=tick?0:L.hold||L.select;L.select=L.between;L.between=keys[i]?1:0;
    });
    return tick;
  }
  reset();
  return{reset,clk,rows:l=>lanes[l].ps,signals:l=>({...comb(lanes[l]),ps:lanes[l].ps[1]}),get due(){return ticker===254},get score(){return digits}};
}
