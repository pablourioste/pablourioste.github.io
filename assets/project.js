{
const $=q=>document.querySelector(q),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(L=>L.forEach(({target:v,isIntersecting:on})=>{if(calm||v.dataset.off)return;on?v.play().catch(()=>{v.controls=true}):v.pause()}),{rootMargin:'120px'});
document.querySelectorAll('video').forEach(v=>{if(calm){v.autoplay=false;v.pause();v.controls=true}v.title='Click to pause or play';v.onclick=()=>{if(v.controls)return;v.paused?(delete v.dataset.off,v.play()):(v.dataset.off=1,v.pause())};io.observe(v)});
const bar=$('#bar'),move=()=>{const h=document.documentElement;bar.style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,h.scrollHeight-innerHeight))})`};
addEventListener('scroll',move,{passive:true});addEventListener('resize',move);move();
const d=$('#lb'),big=d.querySelector('img');
document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');big.src=i.currentSrc||i.src;big.alt=i.alt;d.showModal()});
d.onclick=()=>d.close();
}
