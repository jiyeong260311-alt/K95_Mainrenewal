// First visit per tab. No artificial loading percentages.
(() => {
  const dialog = document.querySelector('#brand-intro');
  if (!dialog || !dialog.showModal || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try { if (sessionStorage.getItem('k95-intro-seen')) return; sessionStorage.setItem('k95-intro-seen','1'); } catch {}
  const start = performance.now();
  let closed = false;
  function finish() { if (closed) return; closed = true; dialog.classList.add('intro-exit'); setTimeout(() => dialog.close(), 280); }
  dialog.showModal();
  document.querySelector('#intro-skip').addEventListener('click', finish);
  dialog.addEventListener('cancel', e => { e.preventDefault(); finish(); });
  window.addEventListener('k95:progress', e => {
    const {loaded,total} = e.detail;
    const progress = document.querySelector('#intro-progress');
    progress.max = total || 1; progress.value = loaded;
    document.querySelector('#intro-status').textContent = `${loaded} / ${total} gallery resources processed`;
  });
  window.addEventListener('k95:ready', () => setTimeout(finish, Math.max(0, 1250-(performance.now()-start))), {once:true});
  setTimeout(finish, 2500);
})();
