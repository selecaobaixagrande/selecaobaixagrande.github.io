/* Menu global seguro — Seleção de Baixa Grande */
(()=>{
  const init=()=>{
    if(document.getElementById('siteMenuToggle')) return;
    let header=document.querySelector('header');
    if(!header){
      header=document.createElement('header');
      header.className='site-global-header';
      const main=document.querySelector('main');
      document.body.insertBefore(header,main||document.body.firstChild);
    }
    header.classList.add('site-menu-host');
    if(getComputedStyle(header).position==='static') header.style.position='relative';
    const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
    if(page==='index.html') header.classList.add('site-index-menu');

    let brand=header.querySelector('.brand,.marca');
    if(!brand){
      brand=document.createElement('a');
      brand.className='marca';
      brand.href='home.html';
      brand.innerHTML='<img src="1000001685.png" alt="Escudo da Seleção de Baixa Grande" class="logo-header"><strong>SELEÇÃO DE <span>BAIXA GRANDE</span></strong>';
      header.insertBefore(brand,header.firstChild);
    }

    /* Remove apenas a navegação antiga e seus botões de abrir menu.
       Botões funcionais da página (ex.: sair, salvar, publicar) são preservados. */
    header.querySelectorAll('nav').forEach(el=>el.remove());
    header.querySelectorAll('button#mb,button#menuBtn,button#menuToggle,button#menu,button.menu-toggle,button.mb')
      .forEach(el=>el.remove());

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
      '<a href="feminino.html">Futebol feminino</a>'+
      '<a href="masculino.html">Futebol masculino</a>'+
      '<a href="elenco.html">Elenco</a>'+
      '<a href="noticias.html">Notícias</a>'+
      '<a href="galeria.html">Galeria</a>'+
      '<a href="agenda.html">Agenda</a>'+
      '<a href="classificacao.html">Classificação</a>'+
      '<a href="estatisticas.html">Estatísticas</a>'+
      '<a href="conquistas.html">Conquistas</a>'+
      '<a href="historia.html">Nossa história</a>'+
      '<a href="videos.html">Vídeos</a>'+
      '<a href="parceiros.html">Parceiros</a>'+
      '<a href="quiz-selecao.html">Quiz</a>'+
      '<a href="museu-futebol.html">Museu Digital</a>'+
      '<a href="mural-torcida.html">Mural da Torcida</a>'+
      '<a href="atleta.html">Área do Atleta</a>'+
      '<a href="comissao-tecnica.html">Comissão Técnica</a>';

    const activePage=page==='index.html'?'home.html':page;
    nav.querySelectorAll('a').forEach(link=>{
      if(link.getAttribute('href').toLowerCase()===activePage){
        link.setAttribute('aria-current','page');
      }
    });

    header.append(button,nav);
    const close=({restoreFocus=false}={})=>{
      nav.classList.remove('is-open');
      button.textContent='⋮';
      button.setAttribute('aria-expanded','false');
      button.setAttribute('aria-label','Abrir menu');
      if(restoreFocus) button.focus();
    };
    button.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      const open=!nav.classList.contains('is-open');
      nav.classList.toggle('is-open',open);
      button.textContent=open?'×':'⋮';
      button.setAttribute('aria-expanded',String(open));
      button.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
      if(open){
        const first=nav.querySelector('a');
        if(first) first.focus({preventScroll:true});
      }
    });
    nav.addEventListener('click',event=>{
      if(event.target.closest('a')) close();
    });
    document.addEventListener('click',event=>{
      if(!nav.contains(event.target)&&!button.contains(event.target)) close();
    });
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&nav.classList.contains('is-open')) close({restoreFocus:true});
      if(event.key==='Tab'&&nav.classList.contains('is-open')){
        const items=[...nav.querySelectorAll('a')];
        if(event.shiftKey&&document.activeElement===items[0]){
          event.preventDefault();button.focus();
        }else if(!event.shiftKey&&document.activeElement===items[items.length-1]){
          event.preventDefault();button.focus();
        }
      }
    });
    window.addEventListener('resize',()=>{
      if(window.matchMedia('(min-width: 761px)').matches) close();
    },{passive:true});
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();