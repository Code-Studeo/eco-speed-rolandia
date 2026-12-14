(() => {
  const models={
    'city-pro':{name:'City Pro',category:'URBANA Â· ELÃTRICA',subtitle:'A cidade em outro ritmo.',range:'80',frames:7,color:'#0a1e2b',description:'Linhas firmes e presenÃ§a marcante para fazer dos trajetos cotidianos uma nova experiÃªncia.',features:[['01 â AUTONOMIA','MAIS CAMINHO.<br>MENOS PARADAS.','Uma proposta elÃ©trica para atravessar a rotina com leveza e praticidade.'],['02 â CONDUÃÃO','LEVE NO TRÃNSITO.<br>PRONTA PRA CIDADE.','Uma conduÃ§Ã£o silenciosa e simples para acompanhar o ritmo urbano.'],['03 â RECARGA','CARREGUE.<br>E SIGA EM FRENTE.','Energia para a rotina, com recarga prÃ¡tica no seu espaÃ§o.']]},
    'mini-urban':{name:'Mini Urban',category:'COMPACTA Â· ELÃTRICA',subtitle:'Pequena no tamanho. Grande no caminho.',range:'65',frames:8,color:'#0a1e2b',description:'Compacta no tamanho e pronta para acompanhar os pequenos trajetos que fazem parte de um dia cheio.',features:[['01 â AUTONOMIA','MAIS CAMINHO.<br>MENOS PARADAS.','Uma proposta elÃ©trica para atravessar a rotina com leveza e praticidade.'],['02 â CONDUÃÃO','FÃCIL DE LEVAR.<br>FÃCIL DE VIVER.','Tamanho compacto e conduÃ§Ã£o tranquila para circular pela cidade.'],['03 â RECARGA','CONECTE.<br>CARREGUE. VÃ.','Uma soluÃ§Ã£o simples para manter os trajetos do dia em movimento.']]},
    'sport-e1':{name:'Sport E1',category:'SPORT Â· ELÃTRICA',subtitle:'Personalidade em movimento.',range:'95',frames:8,color:'#0a1e2b',description:'Uma silhueta expressiva para quem gosta de colocar personalidade em cada percurso.',features:[['01 â AUTONOMIA','MAIS CAMINHO.<br>MENOS PARADAS.','Uma proposta elÃ©trica para atravessar a rotina com leveza e praticidade.'],['02 â CONDUÃÃO','PRESENÃA FORTE.<br>RESPOSTA ÃGIL.','Visual esportivo e uma experiÃªncia criada para os caminhos da cidade.'],['03 â RECARGA','ENERGIA PARA<br>IR MAIS LONGE.','Recarga prÃ¡tica para voltar Ã  rotina sempre que precisar.']]}
  };
  const keys=Object.keys(models),reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let modelKey='city-pro',scrollY=window.scrollY,height=innerHeight;
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
  const scrollUnits=()=>scrollY/Math.max(1,height);
  const overlay=(el,value)=>{const v=clamp(value);el.style.opacity=String(v);el.style.visibility=v>.005?'visible':'hidden';el.style.pointerEvents='none';};
  let activeStep=-1;
  function updateScroll(){scrollY=window.scrollY;const s=scrollUnits();
    overlay(document.querySelector('#hero'),1-smooth(.72,.9,s));
    overlay(document.querySelector('#story'),smooth(.72,.96,s)*(1-smooth(3.18,3.5,s)));
    overlay(document.querySelector('#manifesto'),smooth(3.18,3.52,s)*(1-smooth(4.45,4.82,s)));
    overlay(document.querySelector('#lineup'),smooth(4.82,5.12,s)*(1-smooth(7.98,8.07,s)));
    document.querySelector('#progressBar').style.width=`${clamp(s/8.05)*100}%`;
    const step=Math.min(2,Math.max(0,Math.floor(clamp((s-.78)/2.48)*3)));
    if(step!==activeStep){activeStep=step;const item=models[modelKey].features[step];document.querySelectorAll('.s-icon').forEach((b,i)=>b.classList.toggle('active',i===step));document.querySelector('#storyTagText').textContent=item[0];document.querySelector('#storyTitleText').innerHTML=item[1];document.querySelector('#storyBody').textContent=item[2];document.querySelector('#storyRange').textContent=models[modelKey].range;}
    document.querySelector('.nav').classList.toggle('shown',s<8.05||s>8.1);

  }
  let scrollFrame=0;
  function scheduleScrollUpdate(){if(scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;updateScroll();});}
  function renderModelCards(){
    const lineup=document.querySelector('#lineupCards'),grid=document.querySelector('#rangeGrid');
    lineup.innerHTML='';grid.innerHTML='';keys.forEach((key,i)=>{const m=models[key];const b=document.createElement('button');b.className='lineup-card';b.dataset.model=key;b.innerHTML=`<small>0${i+1} / ${m.category}</small><strong>${m.name}</strong><span>EXPLORE O MODELO</span><em>${m.range} KM*</em>`;b.addEventListener('click',()=>{selectModel(key);window.scrollTo({top:0,behavior:reducedMotion?'auto':'smooth'});});lineup.appendChild(b);
      const card=document.createElement('article');card.className='range-card';card.innerHTML=`<div class="range-image"><model-viewer class="range-model" data-range-model="${key}" poster="assets/${key}/view-01.jpg" camera-orbit="180deg 78deg auto" environment-image="neutral" exposure="1.05" shadow-intensity="0.6" loading="lazy" reveal="auto" disable-zoom alt="${m.name}, vista lateral do modelo Eco-speed"></model-viewer></div><div><small>0${i+1} / ${m.category}</small><h3>${m.name}</h3><p>${m.subtitle}</p><strong>${m.range}<span>KM*</span></strong><button type="button" data-model="${key}">EXPLORAR 360Â°</button></div>`;card.querySelector('button').addEventListener('click',()=>{selectModel(key);window.scrollTo({top:0,behavior:reducedMotion?'auto':'smooth'});});grid.appendChild(card);});
  }
  function selectModel(key){if(!models[key])return;modelKey=key;document.body.dataset.model=key;const m=models[key],n=keys.indexOf(key)+1;
    const title=document.querySelector('#modelTitle');title.classList.add('changing');setTimeout(()=>{title.textContent=m.name.toUpperCase();title.classList.remove('changing');},180);
    document.querySelector('#modelCounter').textContent=`0${n} / 0${keys.length}`;document.querySelector('#modelMark').textContent=`0${n}`;document.querySelector('#modelName').textContent=m.name;document.querySelector('#modelType').textContent=m.category;document.querySelector('#modelSubtitle').textContent=m.subtitle;document.querySelector('#storyRange').textContent=m.range;const modelSelect=document.querySelector('select[name="model"]');if(modelSelect)modelSelect.value=m.name;
    const s=scrollUnits(),step=Math.min(2,Math.max(0,Math.floor(clamp((s-.78)/2.48)*3)));activeStep=-1;updateScroll();document.querySelectorAll('.lineup-card').forEach(c=>c.classList.toggle('active',c.dataset.model===key));
  }
  function stepModel(delta){const i=keys.indexOf(modelKey);selectModel(keys[(i+delta+keys.length)%keys.length]);}
  document.querySelector('#prevBtn').addEventListener('click',()=>stepModel(-1));document.querySelector('#nextBtn').addEventListener('click',()=>stepModel(1));
  const menu=document.querySelector('#menuBtn'),drawer=document.querySelector('#menuDrawer');menu.addEventListener('click',e=>{e.stopPropagation();const open=drawer.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});window.addEventListener('click',()=>{drawer.classList.remove('open');menu.setAttribute('aria-expanded','false');});drawer.addEventListener('click',e=>{const b=e.target.closest('[data-target]');if(!b)return;drawer.classList.remove('open');menu.setAttribute('aria-expanded','false');const target=b.dataset.target;const behavior=reducedMotion?'auto':'smooth';if(target==='top')window.scrollTo({top:0,behavior});else if(target==='story')window.scrollTo({top:1.8*height,behavior});else if(target==='lineup')window.scrollTo({top:6.9*height,behavior});else document.getElementById(target)?.scrollIntoView({behavior});});
  document.querySelectorAll('.s-icon').forEach(btn=>btn.addEventListener('click',()=>{const step=Number(btn.dataset.step);const y=step===3?6.9:.78+(step+.5)*.82;window.scrollTo({top:y*height,behavior:reducedMotion?'auto':'smooth'});}));
  
  window.addEventListener('resize',()=>{height=innerHeight;scheduleScrollUpdate();});window.addEventListener('scroll',scheduleScrollUpdate,{passive:true});
  renderModelCards();updateScroll();document.body.classList.add('ready');
})();
