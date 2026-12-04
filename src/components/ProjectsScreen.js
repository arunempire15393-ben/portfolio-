 import { PROFILE, PROJECTS } from '../data/portfolioData.js';

export function renderProjects(selectedIndex) {
  const selected = PROJECTS[selectedIndex] || PROJECTS[0];

  const listHtml = PROJECTS.map((p, idx) => {
    const isSel = idx === selectedIndex;
    return `
      <div
        data-proj-idx="${idx}"
        class="proj-card w-full text-left p-3 rounded border transition backdrop-blur-sm cursor-pointer ${
          isSel
            ? 'bg-slate-900/90 border-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.28)]'
            : 'bg-slate-950/70 border-white/15 hover:border-white/35'
        }"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="font-display text-base sm:text-lg tracking-wide text-white">${p.title}</span>
          <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="proj-repo-link text-[10px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded bg-cyan-500/25 hover:bg-cyan-400 text-cyan-200 hover:text-slate-950 border border-cyan-400/50 shrink-0 transition">
            REPO ▸
          </a>
        </div>
        <div class="text-xs text-slate-300 mt-0.5">${p.subtitle}</div>
      </div>
    `;
  }).join('');

  const bulletsHtml = selected.bullets.map((b) => `
    <li class="flex items-start gap-2 text-xs text-slate-200 leading-relaxed">
      <span class="text-cyan-400 font-bold mt-0.5">▸</span>
      <span>${b}</span>
    </li>
  `).join('');

  return `
    <section id="active-scroll-panel" class="screen-panel panel-scroll max-h-full w-full max-w-xl pl-1 sm:pl-3 pr-2 py-2">
      <div class="mb-3">
        <h2 class="font-display text-4xl sm:text-5xl leading-none text-white">PROJECTS</h2>
        <div class="font-script text-2xl text-cyan-300 -mt-2 ml-12">Showcase</div>
      </div>

      <div class="space-y-2 mb-3">${listHtml}</div>

      <div class="p-3.5 rounded bg-slate-950/80 border border-cyan-400/35 backdrop-blur-md">
        <div class="text-[10px] font-bold tracking-[0.18em] uppercase text-cyan-400 mb-1.5">
          MISSION BRIEFING • ${selected.title}
        </div>
        <ul class="space-y-1.5">${bulletsHtml}</ul>
      </div>

      <div class="mt-3 flex items-center gap-3">
        <a id="open-selected-repo-btn" href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs tracking-widest uppercase shadow-lg transition">
          <span>VIEW GITHUB PROFILE</span>
          <span>▸</span>
        </a>
        <span class="text-[10px] text-slate-400 uppercase tracking-wider">Click card or press ENTER</span>
      </div>
    </section>
  `;
}

export function bindProjectsEvents({ selectedIndex, onSelectProject, onOpenRepo }) {
  document.querySelectorAll('.proj-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.proj-repo-link')) {
        onOpenRepo();
        return;
      }
      const idx = Number(card.getAttribute('data-proj-idx'));
      if (selectedIndex === idx) {
        onOpenRepo(PROJECTS[idx].repoUrl);
      } else {
        onSelectProject(idx);
      }
    });
  });
}
