// The 64-MAC broadcast array from github.com/Ae0lis/gemm-accelerator, one cycle at a time:
// on cycle k every MAC(i,j) adds A[i][k]*B[k][j]. The result is compared with the golden C from the same repo.
document.querySelectorAll('.array').forEach(el=>{
  const {A,B,C}=JSON.parse(el.querySelector('script').textContent),td=[...el.querySelectorAll('td')],ca=[...el.querySelectorAll('.a')],rb=[...el.querySelectorAll('.b')],say=el.querySelector('.say'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const sum=new Int32Array(64),bad=new Set();let k=-1,timer;
  const show=()=>{
    ca.forEach((e,i)=>e.textContent=k>=0&&k<8?A[i][k]:'');rb.forEach((e,j)=>e.textContent=k>=0&&k<8?B[k][j]:'');
    td.forEach((e,n)=>{e.textContent=sum[n];e.classList.toggle('bad',k>=8&&sum[n]!==C[n>>3][n&7]);e.classList.toggle('ok',k>=8&&sum[n]===C[n>>3][n&7])});
  };
  function cycle(){
    k++;
    if(k<8){for(let n=0;n<64;n++){let p=Math.imul(A[n>>3][k],B[k][n&7]);if(bad.has(n))p^=1<<6;sum[n]=k?sum[n]+p:p}say.textContent=`Cycle ${k+2} of 9`}
    else{clearInterval(timer);const m=td.filter((e,n)=>sum[n]===C[n>>3][n&7]).length;say.textContent=m===64?'All 64 outputs match!':`${m} of 64 outputs match. The check caught it!`}
    show();
  }
  function start(){clearInterval(timer);k=-1;sum.fill(0);say.textContent='Cycle 1 of 9';show();if(still)while(k<8)cycle();else timer=setInterval(cycle,420)}
  td.forEach((e,n)=>{const f=()=>{bad.has(n)?bad.delete(n):(bad.clear(),bad.add(n));start()};e.addEventListener('click',f)});
  el.querySelector('button').addEventListener('click',()=>{bad.clear();start()});
  new IntersectionObserver((es,io)=>{if(es[0].isIntersecting){io.disconnect();if(!still)start()}},{threshold:.6}).observe(el);
});
