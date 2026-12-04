import { ACADEMY } from '../data/portfolioData.js';

export function renderAcademy() {
  const itemsHtml = ACADEMY.map((a, i) => `
    <div class="relative pl-6 pb-5 ${i === ACADEMY.length - 1 ? 'pb-0' : ''}">
      <span class="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-indigo-400 ring-4 ring-indigo-500/25"></span>
      ${i < ACADEMY.length - 1 ? '<span class="absolute left-[5px] top-5 bottom-0 w-0.5 bg-indigo-400/35"></span>' : ''}
      <div class="text-[10px] font-bold tracking-[0.18em] uppercase text-indigo-300">${a.period}</div>
      <div class="font-bold text-sm sm:text-base text-white mt-0.5">${a.degree}</div>
      <div class="text-xs font-semibold text-pink-300">${a.institution}</div>
      <p class="text-xs text-slate-300 mt-1 leading-relaxed">${a.desc}</p>
    </div>
  `).join('');

  return `
    <section id="active-scroll-panel" class="screen-panel panel-scroll max-h-full w-full max-w-lg pl-1 sm:pl-3 pr-2 py-2">
      <div class="mb-4">
        <h2 class="font-display text-4xl sm:text-5xl leading-none text-white">ACADEMY</h2>
        <div class="font-script text-2xl text-indigo-300 -mt-2 ml-12">Education</div>
      </div>
      <div class="p-4 rounded bg-slate-950/75 border border-white/15 backdrop-blur-md">${itemsHtml}</div>
    </section>
  `;
}
