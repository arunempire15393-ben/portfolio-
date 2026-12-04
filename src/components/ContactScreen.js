import { PROFILE } from '../data/portfolioData.js';

export function renderContact(focusIndex) {
  return `
    <section id="active-scroll-panel" class="screen-panel panel-scroll max-h-full w-full max-w-md pl-1 sm:pl-3 pr-2 py-2">
      <div class="mb-4">
        <h2 class="font-display text-4xl sm:text-5xl leading-none text-white">CONTACT</h2>
        <div class="font-script text-2xl text-amber-300 -mt-2 ml-12">Let's Connect</div>
      </div>

      <div class="space-y-2.5">
        <div class="flex items-center justify-between gap-2 p-3 rounded bg-slate-950/75 border ${focusIndex === 0 ? 'border-pink-500' : 'border-white/15'} backdrop-blur-sm">
          <div class="min-w-0">
            <div class="text-[10px] font-bold tracking-[0.18em] uppercase text-pink-400">EMAIL</div>
            <a href="mailto:${PROFILE.email}" class="text-xs sm:text-sm font-semibold text-white hover:text-pink-300 truncate block">${PROFILE.email}</a>
          </div>
          <button type="button" data-copy="${PROFILE.email}" data-label="Email" class="copy-btn px-2.5 py-1 rounded bg-white/10 hover:bg-pink-600 text-[10px] font-bold tracking-wider uppercase text-white transition shrink-0">Copy</button>
        </div>

        <div class="p-3 rounded bg-slate-950/75 border border-white/15 backdrop-blur-sm">
          <div class="text-[10px] font-bold tracking-[0.18em] uppercase text-emerald-400">LOCATION</div>
          <div class="text-xs sm:text-sm font-semibold text-white">${PROFILE.location}</div>
        </div>

        <div class="flex items-center justify-between gap-2 p-3 rounded bg-slate-950/75 border ${focusIndex === 1 ? 'border-pink-500' : 'border-white/15'} backdrop-blur-sm">
          <div class="min-w-0">
            <div class="text-[10px] font-bold tracking-[0.18em] uppercase text-amber-400">GITHUB</div>
            <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="text-xs sm:text-sm font-semibold text-white hover:text-amber-300 truncate block">${PROFILE.githubDisplay}</a>
          </div>
          <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded bg-white/10 hover:bg-pink-600 text-[10px] font-bold tracking-wider uppercase text-white transition shrink-0">Open</a>
        </div>
      </div>

      <div class="mt-4">
        <button id="open-msg-btn" type="button" class="${focusIndex === 2 ? 'kbd-ring' : ''} px-5 py-2.5 rounded bg-gradient-to-r from-pink-600 to-fuchsia-600 hover:from-pink-500 hover:to-fuchsia-500 text-white font-extrabold text-xs tracking-widest uppercase shadow-lg transition">
          SEND MESSAGE ▸
        </button>
      </div>
    </section>
  `;
}

export function bindContactEvents({ onCopy, onOpenMessage }) {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => onCopy(btn.getAttribute('data-copy'), btn.getAttribute('data-label')));
  });
  document.getElementById('open-msg-btn')?.addEventListener('click', onOpenMessage);
}
