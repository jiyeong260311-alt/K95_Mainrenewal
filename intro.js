// K95 kinetic intro: first visit per tab; no simulated loading values.
(() => {
  const dialog = document.querySelector('#brand-intro');
  if (!dialog || !dialog.showModal || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try { if (sessionStorage.getItem('k95-intro-seen')) return; sessionStorage.setItem('k95-intro-seen','1'); } catch {}
  const scenes = Array.from(dialog.querySelectorAll('.kinetic-scene'));
  const timers = [];
  let closed = false;
  const queue = (fn, ms) => timers.push(setTimeout(fn, ms));
  function show(i) {
    if (closed) return;
    scenes.forEach((el,j) => el.classList.toggle('is-active',i===j));
    dialog.classList.toggle('is-acid',i===3);
  }
  const progress = dialog.querySelector('#intro-progress');
  const status = dialog.querySelector('#intro-status');
  function onProgress(e) {
    const {loaded,total} = e.detail || {};
    if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(loaded)) return;
    progress.max = total; progress.value = loaded;
    status.textContent = `${loaded} / ${total} gallery resources processed`;
  }
  function onReady() { status.textContent = 'Gallery ready'; progress.max = 1; progress.value = 1; }
  function finish() {
    if (closed) return;
    closed = true; timers.forEach(clearTimeout);
    window.removeEventListener('k95:progress',onProgress);
    window.removeEventListener('k95:ready',onReady);
    dialog.classList.add('intro-exit');
    setTimeout(() => {dialog.close();}, 600);
  }
  window.addEventListener('k95:progress',onProgress);
  window.addEventListener('k95:ready',onReady,{once:true});
  dialog.querySelector('#intro-skip').addEventListener('click',finish);
  dialog.addEventListener('cancel',e=>{e.preventDefault();finish();});
  dialog.showModal(); show(0);
  [[1,650],[2,1550],[3,2350],[4,3350]].forEach(([i,t])=>queue(()=>show(i),t));
  queue(finish,4400);
})();
