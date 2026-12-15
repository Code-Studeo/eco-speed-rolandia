customElements.whenDefined('model-viewer').then(() => {
(() => {
  const models = {
    'city-pro': { name: 'City Pro', src: 'Meshy_AI_Ecospeed_Electric_Scooter_20261211_image-to-3d-texture.glb', poster: 'assets/city-pro/view-01.jpg' },
    'mini-urban': { name: 'Mini Urban', src: '.glb', poster: 'assets/mini-urban/view-01.jpg' },
    'sport-e1': { name: 'Sport E1', src: 'Meshy_AI_Sport_E1_Electric_Scooter_20261211_image-to-3d-texture.glb', poster: 'assets/sport-e1/view-01.jpg' }
  };
  const viewer = document.querySelector('#bikeViewer');
  const progress = viewer.querySelector('.viewer-progress');
  const ModelViewer = customElements.get('model-viewer');
  ModelViewer.modelCacheSize = window.innerWidth <= 600 ? 2 : 3;
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = (start, end, value) => { const t = clamp((value - start) / (end - start)); return t * t * (3 - 2 * t); };
  function selectModel(key) {
    const model = models[key];
    if (!model || viewer.dataset.model === key) return;
    viewer.dataset.model = key;
    viewer.poster = model.poster;
    viewer.src = model.src;
      viewer.alt = model.name + ', modelo elÃ©trico Eco-speed em visualizaÃ§Ã£o 3D interativa';
    progress.style.setProperty('--load-progress', '0%');
    viewer.classList.add('is-loading');
  }
  function updateScene() {
    const scroll = window.scrollY / Math.max(1, window.innerHeight);
    const rotation = -24 + smooth(.55, 3.9, scroll) * 336;
    viewer.cameraOrbit = rotation + 'deg 74deg auto';
    const storyExit = 1 - smooth(3.05, 3.5, scroll);
    const sideStage = smooth(.68, 1.02, scroll) * storyExit;
    const centerStage = smooth(1.65, 2.35, scroll) * storyExit;
    const phoneViewport = window.innerWidth <= 600;
    const compactViewport = window.innerWidth <= 820 || matchMedia('(orientation: portrait)').matches;
    const horizontalShift = compactViewport ? 0 : 4 - 22 * sideStage * (1 - centerStage) - 4 * centerStage;
    const scale = compactViewport ? 1 - .12 * centerStage : 1 - .28 * sideStage * (1 - centerStage) - .12 * centerStage;
    if (phoneViewport) {
      const heroScene = scroll < .72;
      if (heroScene) {
        viewer.style.top = Math.round(Math.max(window.innerHeight < 740 ? 250 : 295, Math.min(310, window.innerHeight * .35))) + 'px';
        viewer.style.bottom = 'auto';
        viewer.style.height = Math.round(Math.max(280, Math.min(370, window.innerHeight * .42))) + 'px';
        viewer.style.transform = 'translate3d(0,0,0)';
      } else {
        viewer.style.top = '0px';
        viewer.style.bottom = '0px';
        viewer.style.height = '100dvh';
        viewer.style.transform = 'translate3d(' + horizontalShift + 'vw,0,0) scale(' + scale + ')';
      }
    } else {
      viewer.style.top = '';
      viewer.style.bottom = '';
      viewer.style.height = '';
      viewer.style.transform = 'translate3d(' + horizontalShift + 'vw,0,0) scale(' + scale + ')';
    }
    document.querySelector('#story')?.classList.toggle('story-centered', centerStage > .48);
    const visible = scroll > 8.03 ? .12 : 1;
    viewer.style.opacity = String(visible);
    viewer.style.pointerEvents = visible < 1 ? 'none' : 'auto';
  }
  let sceneFrame = 0;
  function scheduleSceneUpdate() {
    if (sceneFrame) return;
    sceneFrame = requestAnimationFrame(() => { sceneFrame = 0; updateScene(); });
  }
  viewer.addEventListener('progress', event => progress.style.setProperty('--load-progress', Math.round(event.detail.totalProgress * 100) + '%'));
  viewer.addEventListener('load', () => viewer.classList.remove('is-loading'));
  viewer.addEventListener('error', () => viewer.classList.remove('is-loading'));
  function syncModelButtons() {
    document.querySelectorAll('[data-model-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.modelChoice === document.body.dataset.model));
    });
  }
  new MutationObserver(() => {
    selectModel(document.body.dataset.model);
    syncModelButtons();
  }).observe(document.body, { attributes: true, attributeFilter: ['data-model'] });
  document.querySelectorAll('[data-model-choice]').forEach(button => button.addEventListener('click', () => {
    const card = document.querySelector('.lineup-card[data-model="' + button.dataset.modelChoice + '"]');
    if (card) card.click();
  }));
  window.addEventListener('scroll', scheduleSceneUpdate, { passive: true });
  window.addEventListener('resize', () => {
    ModelViewer.modelCacheSize = window.innerWidth <= 600 ? 2 : 3;
    scheduleSceneUpdate();
  });
  const rangePreviews = document.querySelectorAll('[data-range-model]');
  if ('IntersectionObserver' in window) {
    const previewObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const preview = entry.target;
        const model = models[preview.dataset.rangeModel];
        if (!model) return;
        if (entry.isIntersecting) {
          if (!preview.hasAttribute('src')) preview.src = model.src;
        } else if (preview.hasAttribute('src')) {
          preview.removeAttribute('src');
        }
      });
    }, { rootMargin: '0px' });
    rangePreviews.forEach(preview => previewObserver.observe(preview));
  } else {
    rangePreviews.forEach(preview => {
      const model = models[preview.dataset.rangeModel];
      if (model) preview.src = model.src;
    });
  }
  selectModel(document.body.dataset.model || 'city-pro');
  scheduleSceneUpdate();
})();
});
