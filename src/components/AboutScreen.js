import { PROFILE } from '../data/portfolioData.js';

export function renderAbout(focusIndex) {
  return `
    <section id="active-scroll-panel" class="screen-panel panel-scroll max-h-full w-full max-w-lg pl-1 sm:pl-3 pr-2 py-2">
      <div class="mb-4">
        <h2 class="font-display text-4xl sm:text-5xl leading-none text-white">ABOUT</h2>
        <div class="font-script text-2xl text-amber-300 -mt-2 ml-12">Me</div>
      </div>

      <p class="text-sm text-slate-200 leading-relaxed bg-slate-950/60 border-l-2 border-pink-500 px-3.5 py-3 rounded-r backdrop-blur-sm">
        ${PROFILE.summary}
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
        <div class="p-3 rounded bg-slate-950/70 border border-white/15 backdrop-blur-sm">
          <div class="text-[10px] font-bold tracking-[0.18em] uppercase text-pink-400">ROLE</div>
          <div class="text-xs sm:text-sm font-semibold text-white mt-0.5">${PROFILE.role}</div>
        </div>
        <div class="p-3 rounded bg-slate-950/70 border border-white/15 backdrop-blur-sm">
          <div class="text-[10px] font-bold tracking-[0.18em] uppercase text-cyan-400">LOCATION</div>
          <div class="text-xs sm:text-sm font-semibold text-white mt-0.5">${PROFILE.location}</div>
        </div>
        <div class="p-3 rounded bg-slate-950/70 border border-white/15 backdrop-blur-sm">
          <div class="text-[10px] font-bold tracking-[0.18em] uppercase text-emerald-400">STATUS</div>
          <div class="text-xs sm:text-sm font-semibold text-white mt-0.5">${PROFILE.status}</div>
        </div>
        <div class="p-3 rounded bg-slate-950/70 border border-white/15 backdrop-blur-sm">
          <div class="text-[10px] font-bold tracking-[0.18em] uppercase text-amber-400">LANGUAGES</div>
          <div class="text-xs sm:text-sm font-semibold text-white mt-0.5">${PROFILE.languages}</div>
        </div>
      </div>

      <div class="mt-4 flex flex-wrap gap-2.5">
        <button id="about-academy-btn" type="button" class="${focusIndex === 0 ? 'kbd-ring' : ''} px-4 py-2 rounded bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs tracking-widest uppercase shadow-lg transition">
          VIEW ACADEMY ▸
        </button>
        <button id="about-loadout-btn" type="button" class="${focusIndex === 1 ? 'kbd-ring' : ''} px-4 py-2 rounded bg-slate-950/80 hover:bg-pink-600/85 border border-white/20 text-white font-bold text-xs tracking-widest uppercase transition">
          OPEN TECH LOADOUT
        </button>
      </div>
    </section>
  `;
}

export function bindAboutEvents({ onOpenAcademy, onOpenWheel }) {
  document.getElementById('about-academy-btn')?.addEventListener('click', onOpenAcademy);
  document.getElementById('about-loadout-btn')?.addEventListener('click', onOpenWheel);
}
