/* Navegação única em todas as páginas do portal */
(()=> {
  const init=()=>{
    let header=document.querySelector('header');
    if(!header){
      header=document.createElement('header');
      header.className='site-global-header';
      const main=document.querySelector('main');
      document.body.insertBefore(header,main||document.body.firstChild);
    }
    header.classList.add('site-menu-host');
    if((location.pathname.split('/').pop()||'index.html').toLowerCase()==='index.html')header.classList.add('site-index-menu');
    let brand=header.querySelector('.brand,.marca');
    if(!brand){
      brand=document.createElement('a');
      brand.className='marca';
      brand.href='home.html';
      brand.innerHTML='<img src="1000001685.png" alt="Escudo da Seleção de Baixa Grande" class="logo-header"><strong>SELEÇÃO DE <span>BAIXA GRANDE</span></strong>';
      header.insertBefore(brand,header.firstChild);
    }
    header.querySelectorAll('nav,button').forEach(el=>el.remove());
    const button=document.createElement('button');
    button.id='siteMenuToggle';
    button.type='button';
    button.textContent='⋮';
    button.setAttribute('aria-label','Abrir menu');
    button.setAttribute('aria-expanded','false');
    button.setAttribute('aria-controls','siteMenu');
    const nav=document.createElement('nav');
    nav.id='siteMenu';
    nav.setAttribute('aria-label','Menu principal');
    nav.innerHTML=
      '<div class="menu-caption">Navegação</div>'+
      '<a href="home.html">Início</a>'+
      '<a href="jogos.html">Jogos</a>'+
      '<a href="resultados.html">Resultados</a>'+
      '<a href="categorias.html">Categorias</a>'+
      '<a href="elenco.html">Elenco</a>'+
      '<a href="noticias.html">Notícias</a>'+
      '<a href="galeria.html">Galeria</a>'+
      '<a href="quiz-selecao.html">Quiz</a>'+
      '<a href="museu-futebol.html">Museu Digital</a>'+
      '<a href="mural-torcida.html">Mural da Torcida</a>'+
      '<a href="atleta.html">Área do Atleta</a>';
    const current=(location.pathname.split('/').pop()||'index.html').toLowerCase();
    nav.querySelectorAll('a').forEach(a=>{
      if(a.getAttribute('href').toLowerCase()===current){
        a.setAttribute('aria-current','page');
      }
    });
    header.append(button,nav);
    const close=()=>{
      nav.classList.remove('is-open');
      button.textContent='⋮';
      button.setAttribute('aria-expanded','false');
      button.setAttribute('aria-label','Abrir menu');
    };
    button.addEventListener('click',e=>{
      e.stopPropagation();
      const open=!nav.classList.contains('is-open');
      nav.classList.toggle('is-open',open);
      button.textContent=open?'×':'⋮';
      button.setAttribute('aria-expanded',String(open));
      button.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
    });
    nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
    document.addEventListener('click',e=>{
      if(!nav.contains(e.target)&&!button.contains(e.target))close();
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
    window.addEventListener('resize',close,{passive:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();