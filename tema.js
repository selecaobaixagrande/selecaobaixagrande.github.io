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

 /* Menu global: painel em coluna única, rolável por toque, fora do cabeçalho. */
 const menuNav=document.querySelector('header nav#nav, header nav');
 const menuBtn=document.querySelector('#menuBtn,#mb,#menu,.menu-toggle');
 if(menuNav&&menuBtn){
   const menuParent=menuNav.parentElement,menuNext=menuNav.nextSibling;
   const mobile=()=>window.matchMedia('(max-width: 1400px)').matches;
   const important=(el,styles)=>Object.entries(styles).forEach(([k,v])=>el.style.setProperty(k,v,'important'));
   const closeMenu=()=>{
     menuNav.classList.remove('open','menu-open');
     menuBtn.setAttribute('aria-expanded','false');
     menuBtn.setAttribute('aria-label','Abrir menu');
     document.body.classList.remove('site-menu-open');
     document.body.style.removeProperty('overflow');
   };
   const styleMenu=()=>{
     important(menuNav,{
       display:'block',position:'fixed',top:'0',right:'0',bottom:'0',left:'0',
       width:'100%',minWidth:'0',maxWidth:'100vw',height:'100vh',maxHeight:'100vh',
       'box-sizing':'border-box','overflow-x':'hidden','overflow-y':'auto',
       '-webkit-overflow-scrolling':'touch','overscroll-behavior-y':'contain',
       'touch-action':'pan-y',padding:'100px 18px max(36px, env(safe-area-inset-bottom))',
       margin:'0',columns:'1','column-count':'1','column-width':'auto',
       'flex-direction':'column','flex-wrap':'nowrap','align-items':'stretch',
       'justify-content':'flex-start',gap:'10px',
       'background':'radial-gradient(60% 40% at 92% 0,rgba(212,17,46,.32),transparent 70%),radial-gradient(60% 40% at 0 100%,rgba(23,71,201,.28),transparent 70%),rgba(5,6,10,.99)',
       'z-index':'10000',border:'0', 'border-radius':'0',
       opacity:menuNav.classList.contains('open')||menuNav.classList.contains('menu-open')?'1':'0',
       visibility:menuNav.classList.contains('open')||menuNav.classList.contains('menu-open')?'visible':'hidden',
       'pointer-events':menuNav.classList.contains('open')||menuNav.classList.contains('menu-open')?'auto':'none',
       transform:'none'
     });
     menuNav.querySelectorAll('a').forEach(a=>important(a,{
       display:'block',position:'relative',float:'none',clear:'both',
       width:'100%',minWidth:'0',maxWidth:'100%',height:'auto','min-height':'58px',
       'box-sizing':'border-box',margin:'0 0 10px',padding:'16px 18px',
       'white-space':'normal','overflow-wrap':'anywhere',
       'font-family':'Oswald,Arial,sans-serif','font-size':'22px','line-height':'1.2',
       color:'#fff',background:'rgba(255,255,255,.045)',
       border:'1px solid rgba(255,255,255,.12)','border-radius':'15px',
       'text-align':'left'
     }));
   };
   const placeMenu=()=>{
     if(mobile()){
       if(menuNav.parentElement!==document.body)document.body.appendChild(menuNav);
       styleMenu();
     }else{
       closeMenu();
       if(menuNav.parentElement===document.body){
         if(menuNext&&menuNext.parentNode===menuParent)menuParent.insertBefore(menuNav,menuNext);
         else menuParent.appendChild(menuNav);
       }
       ['display','position','top','right','bottom','left','width','height','max-height','overflow-y','padding','z-index','opacity','visibility','pointer-events','transform'].forEach(k=>menuNav.style.removeProperty(k));
       menuNav.querySelectorAll('a').forEach(a=>a.removeAttribute('style'));
     }
   };
   placeMenu();
   window.addEventListener('resize',placeMenu,{passive:true});
   menuBtn.addEventListener('click',e=>{
     e.preventDefault();e.stopPropagation();
     const opening=!menuNav.classList.contains('open')&&!menuNav.classList.contains('menu-open');
     closeMenu();
     if(opening){
       menuNav.classList.add('open','menu-open');
       document.body.classList.add('site-menu-open');
       document.body.style.setProperty('overflow','hidden');
       menuBtn.setAttribute('aria-expanded','true');
       menuBtn.setAttribute('aria-label','Fechar menu');
       styleMenu();
       menuNav.scrollTop=0;
     }
   },true);
   menuNav.addEventListener('click',e=>{
     if(e.target.closest('a'))closeMenu();
   });
   document.addEventListener('click',e=>{
     if(menuNav.classList.contains('open')&&!menuNav.contains(e.target)&&!menuBtn.contains(e.target))closeMenu();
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
