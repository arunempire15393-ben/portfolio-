import { LOADOUT_ITEMS } from '../data/portfolioData.js';

export function updateWheelHighlight(wheelIndex) {
  const container = document.getElementById('wheel-slots');
  if (!container) return;
  const item = LOADOUT_ITEMS[wheelIndex];
  container.querySelectorAll('.wheel-slot').forEach((b) => {
    const idx = Number(b.getAttribute('data-wheel-idx'));
    b.classList.toggle('active-slot', idx === wheelIndex);
  });
  document.getElementById('wheel-center-name').textContent = item.name;
  document.getElementById('wheel-center-role').textContent = item.desc;
}

export function buildWheel(wheelIndex, onSelectSlot) {
  const container = document.getElementById('wheel-slots');
  if (!container) return;
  const isSmall = window.innerWidth < 640;
  const radius = isSmall ? 124 : 168;
  const center = isSmall ? 165 : 220;

  container.innerHTML = LOADOUT_ITEMS.map((item, idx) => {
    const rad = (item.angle * Math.PI) / 180;
    const x = center + radius * Math.cos(rad);
    const y = center + radius * Math.sin(rad);
    return `
      <button type="button" data-wheel-idx="${idx}" class="wheel-slot absolute -translate-x-1/2 -translate-y-1/2 w-[84px] sm:w-[104px] py-2 px-1.5 rounded-md bg-slate-950/90 border border-white/20 text-center shadow-lg" style="left: ${x}px; top: ${y}px;">
        <div class="font-display text-xs sm:text-sm tracking-wider text-white">${item.name}</div>
        <div class="text-[9px] sm:text-[10px] text-pink-300 font-semibold uppercase tracking-wider">${item.sub}</div>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.wheel-slot').forEach((btn) => {
    const activate = () => onSelectSlot(Number(btn.getAttribute('data-wheel-idx')));
    btn.addEventListener('mouseenter', activate);
    btn.addEventListener('click', activate);
  });

  updateWheelHighlight(wheelIndex);
}
