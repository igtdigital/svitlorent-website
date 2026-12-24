/* Accessible, user-controlled review carousel: no autoplay */
document.querySelectorAll('.sr-reviews').forEach(root=>{
  const track=root.querySelector('.sr-review-track');
  const cards=[...track.querySelectorAll('.sr-review-card')], dots=[...root.querySelectorAll('.sr-review-dot')];
  const offsets=()=>cards.map(c=>c.getBoundingClientRect().left-cards[0].getBoundingClientRect().left);
  const nearest=()=>{const pos=track.scrollLeft, max=track.scrollWidth-track.clientWidth;if(max<=0)return 0;if(pos>=max-2)return cards.length-1;const o=offsets();return o.reduce((best,x,i)=>Math.abs(x-pos)<Math.abs(o[best]-pos)?i:best,0)};
  const sync=()=>{const idx=nearest();dots.forEach((d,i)=>d.setAttribute('aria-current',String(i===idx)))};
  const go=i=>track.scrollTo({left:offsets()[i],behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
  track.addEventListener('scroll',sync,{passive:true});
  track.addEventListener('keydown',e=>{if(e.target!==track||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return; e.preventDefault();const i=nearest();go(e.key==='Home'?0:e.key==='End'?cards.length-1:Math.max(0,Math.min(cards.length-1,i+(e.key==='ArrowRight'?1:-1))))});
  window.addEventListener('resize',sync,{passive:true}); sync();
});
