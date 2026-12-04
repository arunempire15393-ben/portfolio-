import { MENU_ITEMS } from '../data/portfolioData.js';

export function renderHome(focusedIndex) {
  const menuHtml = MENU_ITEMS.map((item, idx) => {
    const focused = idx === focusedIndex ? 'is-focused' : '';
    return `
      <button type="button" class="gta-menu-btn ${focused}" data-menu-id="${item.id}" data-menu-idx="${idx}">
        <span>${item.label}</span>
        <span class="arrow-ind text-white">▸</span>
      </button>
    `;
  }).join('');

  return `
    <section class="screen-panel flex flex-col justify-center w-full max-w-md pl-1 sm:pl-3">
      <div class="mb-5">
        <h1 class="font-display text-4xl sm:text-5xl leading-[0.95] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] whitespace-nowrap">
          ARUNKUMAR G
        </h1>
        <div class="font-script text-2xl sm:text-3xl text-pink-500 -mt-1.5 ml-20 drop-shadow-[0_2px_12px_rgba(255,46,147,0.65)]">
          Portfolio
        </div>
        <div class="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-300 mt-1.5">
          Full Stack Developer • MERN Stack
        </div>
      </div>
      <nav class="flex flex-col gap-0.5" aria-label="Main portfolio menu">
        ${menuHtml}
      </nav>
    </section>
  `;
}

export function bindHomeEvents({ onHover, onSelect }) {
  const btns = document.querySelectorAll('.gta-menu-btn');
  btns.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      const idx = Number(btn.getAttribute('data-menu-idx'));
      btns.forEach((b) => b.classList.remove('is-focused'));
      btn.classList.add('is-focused');
      onHover(idx);
    });
    btn.addEventListener('click', () => onSelect(btn.getAttribute('data-menu-id')));
  });
}
