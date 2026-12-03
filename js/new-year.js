const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let updatePending = false;

function updateSeasonalTree() {
  updatePending = false;
  const body = document.body;
  const page = body.scrollHeight > body.clientHeight && getComputedStyle(body).overflowY !== "visible"
    ? body
    : document.scrollingElement;
  const scrollDistance = page.scrollHeight - page.clientHeight;
  const progress = scrollDistance > 0 ? Math.min(1, Math.max(0, page.scrollTop / scrollDistance)) : 0;
  document.body.style.setProperty('--tree-progress', reducedMotion.matches ? 0 : progress);
}

function scheduleSeasonalTreeUpdate() {
  if (!updatePending) {
    updatePending = true;
    window.requestAnimationFrame(updateSeasonalTree);
  }
}

window.addEventListener('scroll', scheduleSeasonalTreeUpdate, { passive: true });
document.body.addEventListener('scroll', scheduleSeasonalTreeUpdate, { passive: true });
window.addEventListener('resize', scheduleSeasonalTreeUpdate);
window.addEventListener('pageshow', scheduleSeasonalTreeUpdate);
reducedMotion.addEventListener('change', scheduleSeasonalTreeUpdate);
scheduleSeasonalTreeUpdate();