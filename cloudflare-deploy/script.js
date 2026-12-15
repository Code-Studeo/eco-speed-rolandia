(() => {
  const models = {
    'city-pro': { name:'City Pro', category:'URBANA · ELÉTRICA', subtitle:'A cidade em outro ritmo.', range:'80', description:'Linhas firmes e presença marcante para fazer dos trajetos cotidianos uma nova experiência.', image:'assets/models-home/city-pro.png', glb:'Meshy_AI_Ecospeed_Electric_Scooter_20261211_image-to-3d-texture.glb' },
    'mini-urban': { name:'Mini Urban', category:'COMPACTA · ELÉTRICA', subtitle:'Pequena no tamanho. Grande no caminho.', range:'65', description:'Compacta no tamanho e pronta para acompanhar os pequenos trajetos que fazem parte de um dia cheio.', image:'assets/models-home/mini-urban.png', glb:'.glb' },
    'sport-e1': { name:'Sport E1', category:'SPORT · ELÉTRICA', subtitle:'Personalidade em movimento.', range:'95', description:'Uma silhueta expressiva para quem gosta de colocar personalidade em cada percurso.', image:'assets/models-home/sport-e1.png', glb:'Meshy_AI_Sport_E1_Electric_Scooter_20261211_image-to-3d-texture.glb' }
  };
  const keys = Object.keys(models);
  const title = document.querySelector('#modelTitle');
  const image = document.querySelector('#modelImage');
  const viewerScreen = document.querySelector('#viewerScreen');
  const viewerStage = document.querySelector('#viewerStage');
  const placeholder = document.querySelector('#viewerPlaceholder');
  const status = document.querySelector('#viewerStatus');
  const openButton = document.querySelector('#openViewer');
  let selected = 'city-pro';
  let viewerPromise;
  let viewer;
  let loadingModel = false;
  const modelWa = name => 'https://api.whatsapp.com/send/?phone=554391783031&text=' + encodeURIComponent('Olá! Tenho interesse na moto ' + name + '. Gostaria de mais informações.') + '&type=phone_number&app_absent=0&utm_source=ig';

  function selectModel(key) {
    const model = models[key];
    if (!model) return;
    selected = key;
    document.body.dataset.model = key;
    document.querySelectorAll('[data-model-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.modelChoice === key)));
    title.textContent = model.name;
    document.querySelector('#modelCategory').textContent = model.category;
    document.querySelector('#modelSubtitle').textContent = model.subtitle;
    document.querySelector('#modelDescription').textContent = model.description;
    document.querySelector('#modelRange').textContent = model.range;
    document.querySelector('#visualIndex').textContent = '0' + (keys.indexOf(key) + 1) + ' / 0' + keys.length;
    image.src = model.image;
    image.alt = 'Vista lateral da moto elétrica ' + model.name;
    document.querySelectorAll('[data-model-whatsapp], [data-viewer-whatsapp]').forEach(link => link.href = modelWa(model.name));
    document.querySelector('#viewerTitle').textContent = model.name;
    if (viewer && viewer.dataset.modelKey !== key) {
      viewer.dataset.modelKey = key;
      viewer.src = model.glb;
      placeholder.hidden = false;
      status.textContent = 'Carregando o modelo 3D…';
      loadingModel = true;
    }
  }

  async function ensureViewer() {
    if (!viewerPromise) {
      viewerPromise = new Promise((resolve, reject) => {
        if (customElements.get('model-viewer')) return resolve();
        const moduleScript = document.createElement('script');
        moduleScript.type = 'module';
        moduleScript.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js';
        moduleScript.onload = () => customElements.whenDefined('model-viewer').then(resolve, reject);
        moduleScript.onerror = reject;
        document.head.append(moduleScript);
      });
    }
    await viewerPromise;
    if (!viewer) {
      viewer = document.createElement('model-viewer');
      viewer.setAttribute('camera-controls', '');
      viewer.setAttribute('touch-action', 'pan-y');
      viewer.setAttribute('shadow-intensity', '0.8');
      viewer.setAttribute('exposure', '1.05');
      viewer.setAttribute('environment-image', 'neutral');
      viewer.setAttribute('camera-orbit', '65deg 74deg auto');
      viewer.setAttribute('alt', 'Moto elétrica Eco-speed em visualização 3D interativa');
      viewer.dataset.modelKey = selected;
      viewer.innerHTML = '<div class="viewer-progress" slot="progress-bar"></div>';
      viewer.addEventListener('progress', event => {
        const percent = Math.round(event.detail.totalProgress * 100);
        const bar = viewer.querySelector('.viewer-progress');
        if (bar) bar.style.setProperty('--load-progress', percent + '%');
        status.textContent = 'Baixando modelo 3D… ' + percent + '%';
      });
      viewer.addEventListener('load', () => { placeholder.hidden = true; loadingModel = false; delete viewer.dataset.failed; });
      viewer.addEventListener('error', () => { status.textContent = 'Não foi possível carregar este modelo. Toque em Ver modelo 360° para tentar novamente.'; loadingModel = false; viewer.dataset.failed = 'true'; });
      viewerStage.append(viewer);
      viewer.src = models[selected].glb;
      loadingModel = true;
    }
  }

  function showViewer() {
    viewerScreen.classList.add('is-open');
    viewerScreen.setAttribute('aria-hidden', 'false');
    viewerScreen.inert = false;
    document.body.classList.add('viewer-open');
    document.querySelector('#closeViewer').focus();
    if (viewer && viewer.dataset.failed === 'true') { placeholder.hidden = false; status.textContent = 'Carregando o modelo 3D…'; viewer.dataset.failed = 'false'; viewer.src = models[selected].glb; loadingModel = true; } else if (!viewer && !loadingModel) {
      loadingModel = true;
      status.textContent = 'Preparando visualizador 3D…';
      ensureViewer().catch(() => { viewerPromise = null; status.textContent = 'Não foi possível abrir o visualizador. Verifique a conexão e tente novamente.'; loadingModel = false; });
    }
  }

  function hideViewer() {
    viewerScreen.classList.remove('is-open');
    viewerScreen.setAttribute('aria-hidden', 'true');
    viewerScreen.inert = true;
    document.body.classList.remove('viewer-open');
    document.querySelector('#openViewer').focus();
  }

  document.querySelectorAll('[data-model-choice]').forEach(button => button.addEventListener('click', () => selectModel(button.dataset.modelChoice)));
  openButton.addEventListener('click', showViewer);
  document.querySelector('#closeViewer').addEventListener('click', hideViewer);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && viewerScreen.classList.contains('is-open')) hideViewer(); });
  selectModel(selected);
})();