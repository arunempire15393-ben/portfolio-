import { SCENE_META } from '../data/portfolioData.js';

export function updateHudForScreen(screenId) {
  const meta = SCENE_META[screenId] || SCENE_META.home;

  document.querySelectorAll('.bg-layer').forEach((layer) => {
    layer.classList.toggle('active', layer.id === meta.bg);
  });

  const objEl = document.getElementById('hud-objective');
  const locEl = document.getElementById('hud-location');
  const dotEl = document.getElementById('radar-dot');
  const pingEl = document.getElementById('radar-ping');
  const routeEl = document.getElementById('radar-route');
  const escPill = document.getElementById('esc-pill');
  const topBack = document.getElementById('top-back-btn');

  if (objEl) objEl.textContent = meta.objective;
  if (locEl) locEl.textContent = meta.location;
  if (dotEl && pingEl) {
    dotEl.setAttribute('cx', meta.dot[0]);
    dotEl.setAttribute('cy', meta.dot[1]);
    pingEl.setAttribute('cx', meta.dot[0]);
    pingEl.setAttribute('cy', meta.dot[1]);
  }
  if (routeEl) routeEl.setAttribute('points', meta.route);

  const isSub = screenId !== 'home';
  if (escPill) escPill.classList.toggle('hidden', !isSub);
  if (topBack) {
    topBack.classList.toggle('hidden', !isSub);
    topBack.classList.toggle('flex', isSub);
  }
}
