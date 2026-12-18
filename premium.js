(()=>{'use strict';
const R=matchMedia('(prefers-reduced-motion:reduce)').matches,F=matchMedia('(pointer:fine)').matches;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const add=(t,c,p=document.body)=>{const e=document.createElement(t);e.className=c;p.appendChild(e);return e};
if(!R)$$('.home-hero,.entrada').forEach(h=>{add('div','pm-aurora',h).innerHTML='<i></i><i></i>'});
if(F&&!R){
 const d=add('div','pm-dot'),r=add('div','pm-ring');document.documentElement.classList.add('pm-cur');
 let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
 addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;d.style.transform='translate('+x+'px,'+y+'px)'},{passive:true});
 (function f(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;r.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(f)})();
 document.addEventListener('pointerover',e=>{r.classList.toggle('hv',!!e.target.closest('a,button,.card,.quick,.news-home-card,.gender-selector-card,.category-card'))});
 $$('.btn,.hero-actions a,.section-link,.gallery-home-content a,.category-content a').forEach(b=>{
  b.addEventListener('pointermove',e=>{const q=b.getBoundingClientRect();b.style.translate=((e.clientX-q.left-q.width/2)*.25)+'px '+((e.clientY-q.top-q.height/2)*.35)+'px'});
  b.addEventListener('pointerleave',()=>{b.style.translate=''})});
}
$$('.quick,.news-home-card,.card,.category-card,.gender-selector-card,.stat-home,.result-feature').forEach(c=>{
 add('i','pm-spot',c);
 c.addEventListener('pointermove',e=>{const q=c.getBoundingClientRect(),x=e.clientX-q.left,y=e.clientY-q.top;
  c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
  if(F&&!R&&!c.matches('.result-feature')){c.style.transform='perspective(900px) rotateX('+((y/q.height-.5)*-7)+'deg) rotateY('+((x/q.width-.5)*7)+'deg) translateY(-6px)'}});
 c.addEventListener('pointerleave',()=>{c.style.transform=''});
});
const cnt=el=>{const t=el.textContent.trim();if(!/^\d+$/.test(t))return;const n=+t,w=t.length,t0=performance.now();
 (function f(now){const p=Math.min((now-t0)/1400,1);el.textContent=String(Math.round(n*(1-Math.pow(1-p,3)))).padStart(w,'0');if(p<1)requestAnimationFrame(f)})(t0)};
if(!R&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cnt(e.target);io.unobserve(e.target)}}),{threshold:.6});$$('.stat-home b').forEach(b=>io.observe(b))}
const up=add('button','pm-top');up.type='button';up.setAttribute('aria-label','Voltar ao topo');up.textContent='↑';
up.onclick=()=>scrollTo({top:0,behavior:R?'auto':'smooth'});
const hh=$('.home-hero');let tk=0;
addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{tk=0;const y=scrollY;
 if(hh&&!R&&y<innerHeight*1.2)hh.style.setProperty('--py',(y*.25)+'px');up.classList.toggle('on',y>700)})},{passive:true});
const cu=add('div','pm-curtain');
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');
 if(!a||R||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank'||a.hasAttribute('download'))return;
 const u=new URL(a.href,location.href);
 if(u.origin!==location.origin||u.pathname===location.pathname||!/(\.html|\/)$/.test(u.pathname))return;
 e.preventDefault();cu.classList.add('on');setTimeout(()=>{location.href=u.href},480)});
addEventListener('pageshow',e=>{if(e.persisted)cu.classList.remove('on')});
})();
