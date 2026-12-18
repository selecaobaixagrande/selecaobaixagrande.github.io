(()=>{if(window.__tema)return;window.__tema=1;
const R=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!document.querySelector('link[href*="tema.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='tema.css?v=1';document.head.appendChild(l)}
const L=[['home','Início'],['jogos','Jogos'],['resultados','Resultados'],['categorias','Categorias'],['elenco','Elenco'],['noticias','Notícias'],['galeria','Galeria'],['quiz-selecao','Quiz'],['museu-futebol','Museu'],['mural-torcida','Torcida'],['atleta','Acesso']];
const go=()=>{
 const nav=document.querySelector('header nav');
 if(nav&&nav.querySelector('a[href="home.html"]')&&nav.querySelector('a[href="jogos.html"]')){
  const cur=location.pathname.split('/').pop()||'index.html';
  nav.innerHTML=L.map(([p,t])=>'<a href="'+p+'.html"'+(cur===p+'.html'?' class="ativo"':'')+'>'+t+'</a>').join('');
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('menu-open','open')));
 }
 const pg=document.createElement('div');pg.id='tema-pg';document.body.appendChild(pg);
 const up=document.createElement('button');up.className='tema-top';up.type='button';up.setAttribute('aria-label','Voltar ao topo');up.textContent='↑';document.body.appendChild(up);
 up.onclick=()=>scrollTo({top:0,behavior:R?'auto':'smooth'});
 const f=()=>{pg.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';up.classList.toggle('on',scrollY>700)};
 addEventListener('scroll',f,{passive:true});f();
 const cu=document.createElement('div');cu.className='tema-cu';document.body.appendChild(cu);
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');
  if(!a||R||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank'||a.hasAttribute('download'))return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||u.pathname===location.pathname||!/\.html$/.test(u.pathname))return;
  e.preventDefault();cu.classList.add('on');setTimeout(()=>{location.href=u.href},480)});
 addEventListener('pageshow',e=>{if(e.persisted)cu.classList.remove('on')});
};
if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();
})();
