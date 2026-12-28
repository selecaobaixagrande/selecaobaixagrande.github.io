/* Registro das interações do site Luís & Maria no Supabase.
   A chave publishable é pública; a tabela aceita INSERT anônimo e não permite leitura pública. */
(()=> {
  const SUPABASE_URL='https://ltyfgmqnwdltwarxtwkg.supabase.co';
  const SUPABASE_KEY='sb_publishable_kRrAPOTxdN0yCZuiGg0Ruw_L3BEwDrL';
  const endpoint=SUPABASE_URL+'/rest/v1/site_interactions';
  const page=(location.pathname.split('/').pop()||'index.html').slice(0,100);
  const clean=(value,max=2000)=>String(value||'').replace(/\\s+/g,' ').trim().slice(0,max);
  const save=(payload)=>{
    fetch(endpoint,{method:'POST',mode:'cors',headers:{
      apikey:SUPABASE_KEY,
      Authorization:'Bearer '+SUPABASE_KEY,
      'Content-Type':'application/json',
      Prefer:'return=minimal'
    },body:JSON.stringify(payload),keepalive:true}).catch(()=>{});
  };
  document.addEventListener('click',(event)=>{
    const button=event.target.closest('main button');
    if(!button || button.disabled) return;
    const scope=button.closest('.quiz-question,.game,.feature,.story-card,.people article')||button.parentElement;
    const title=scope?.querySelector('h2,h3');
    const label=clean(button.innerText||button.textContent,500);
    const interaction=button.hasAttribute('data-correct')?'Resposta do quiz':
      button.hasAttribute('data-msg')?'Escolha da brincadeira':
      button.hasAttribute('data-award')?'Premiação do casal':
      button.hasAttribute('data-level')?'Medidor de paciência':
      button.id==='future'?'Previsão do futuro':
      button.id==='joke'?'Recado extra':
      button.hasAttribute('data-ok')?'Resposta da pergunta':
      button.id==='quizRestart'?'Reinício do quiz':'Interação';
    const question=button.closest('.quiz-question')?.querySelector('h2')?.textContent||
      (button.hasAttribute('data-msg')?scope?.querySelector('h2')?.textContent:
      button.hasAttribute('data-award')?'Quem merece o troféu?':
      button.hasAttribute('data-level')?'Qual situação foi escolhida?':
      button.id==='future'?'Previsão do futuro':
      button.id==='joke'?'Recado extra':
      button.hasAttribute('data-ok')?scope?.querySelector('h2')?.textContent:
      title?.textContent)||null;
    window.setTimeout(()=>{
      const feedback=scope?.querySelector('.out.show')||
        scope?.querySelector('#result')||scope?.querySelector('#jokeout')||
        scope?.querySelector('.quiz-question p.answer')||scope?.querySelector('.answer');
      const details={button_id:button.id||null,correct:button.dataset.correct==='true'?true:button.dataset.correct==='false'?false:null};
      const score=scope?.querySelector('#quizScore');
      if(score) details.score=clean(score.textContent,120);
      save({page,interaction:clean(interaction,160),question:clean(question,500)||null,
        answer:label||'(ação sem texto)',feedback:clean(feedback?.textContent,2000)||null,details});
    },80);
  });
})();