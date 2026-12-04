import { CERTIFICATES } from '../data/portfolioData.js';

export function renderCertificates() {
  const cardsHtml = CERTIFICATES.map((c) => `
    <div class="p-3.5 rounded bg-slate-950/75 border border-white/15 hover:border-pink-500/60 transition backdrop-blur-sm">
      <div class="flex items-center justify-between gap-2">
        <span class="font-display text-base tracking-wide text-white">${c.title}</span>
        <span class="text-[9px] font-extrabold tracking-widest uppercase px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 border border-pink-500/35 shrink-0">${c.tag}</span>
      </div>
      <div class="text-xs font-semibold text-amber-300 mt-0.5">${c.org}</div>
      <p class="text-xs text-slate-300 mt-1 leading-relaxed">${c.detail}</p>
    </div>
  `).join('');

  return `
    <section id="active-scroll-panel" class="screen-panel panel-scroll max-h-full w-full max-w-lg pl-1 sm:pl-3 pr-2 py-2">
      <div class="mb-3">
        <h2 class="font-display text-4xl sm:text-5xl leading-none text-white">CERTIFICATES</h2>
        <div class="font-script text-2xl text-pink-400 -mt-2 ml-12">Course & Internship</div>
      </div>
      <div class="space-y-3">${cardsHtml}</div>
    </section>
  `;
}
