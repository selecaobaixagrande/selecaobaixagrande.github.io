(()=>{if(window.__tema)return;window.__tema=1;
const R=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!document.querySelector('link[href*="tema.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='tema.css?v=20261218-global-menu2';document.head.appendChild(l)}
const L=[['home','Início'],['jogos','Jogos'],['resultados','Resultados'],['categorias','Categorias'],['elenco','Elenco'],['noticias','Notícias'],['galeria','Galeria'],['quiz-selecao','Quiz'],['museu-futebol','Museu'],['mural-torcida','Torcida'],['atleta','Acesso']];
const go=()=>{
 const nav=document.querySelector('header nav');
 if(nav&&nav.querySelector('a[href="home.html"]')&&nav.querySelector('a[href="jogos.html"]')){
  const cur=location.pathname.split('/').pop()||'index.html';
  nav.innerHTML=L.map(([p,t])=>'<a href="'+p+'.html"'+(cur===p+'.html'?' class="ativo"':'')+'>'+t+'</a>').join('');
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('menu-open','open')));
 }

 /* Menu global: retira o painel de dentro do header para evitar recortes por overflow/transform no iOS. */
 const menuNav=document.querySelector('header nav#nav, header nav');
 const menuBtn=document.querySelector('#menuBtn,#mb,#menu,.menu-toggle');
 if(menuNav&&menuBtn){
   const menuParent=menuNav.parentElement,menuNext=menuNav.nextSibling;
   const mobile=()=>window.matchMedia('(max-width: 1400px)').matches;
   const closeMenu=()=>{menuNav.classList.remove('open','menu-open');menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-label','Abrir menu');document.body.classList.remove('site-menu-open')};
   const placeMenu=()=>{if(mobile()){if(menuNav.parentElement!==document.body)document.body.appendChild(menuNav)}else{closeMenu();if(menuNav.parentElement===document.body){if(menuNext&&menuNext.parentNode===menuParent)menuParent.insertBefore(menuNav,menuNext);else menuParent.appendChild(menuNav)}}};
   placeMenu();window.addEventListener('resize',placeMenu,{passive:true});
   document.addEventListener('click',e=>{
     const btn=e.target.closest('#menuBtn,#mb,#menu,.menu-toggle');
     if(btn===menuBtn){e.preventDefault();e.stopImmediatePropagation();const opening=!menuNav.classList.contains('open')&&!menuNav.classList.contains('menu-open');closeMenu();if(opening){menuNav.classList.add('open','menu-open');menuBtn.setAttribute('aria-expanded','true');menuBtn.setAttribute('aria-label','Fechar menu');document.body.classList.add('site-menu-open')}return}
     if(menuNav.contains(e.target)){if(e.target.closest('a'))closeMenu();return}
     if(menuNav.classList.contains('open')||menuNav.classList.contains('menu-open'))closeMenu();
   },true);
   document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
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
  e.preventDefault();location.href=u.href});
 addEventListener('pageshow',e=>{if(e.persisted)cu.classList.remove('on')});
};
if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();
})();
