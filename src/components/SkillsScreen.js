import { SKILL_CATS, SKILLS } from '../data/portfolioData.js';

export function renderSkills(selectedCat) {
  const filtered = selectedCat === 'ALL' ? SKILLS : SKILLS.filter((s) => s.cat === selectedCat);

  const pillsHtml = SKILL_CATS.map((c) => {
    const active = selectedCat === c;
    return `
      <button type="button" data-skill-cat="${c}" class="skill-cat-btn px-2.5 py-1 rounded text-[10px] font-bold tracking-widest uppercase border transition ${
        active
          ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
          : 'bg-slate-950/60 border-white/15 text-slate-300 hover:border-white/40'
      }">${c}</button>
    `;
  }).join('');

  const barsHtml = filtered.map((s) => `
    <div class="bg-slate-950/55 border border-white/10 rounded px-3 py-2 backdrop-blur-sm">
      <div class="flex items-center justify-between text-xs mb-1">
        <span class="font-bold tracking-wider text-white">${s.name}</span>
        <span class="font-display text-sm text-cyan-300">${s.pct}%</span>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" data-pct="${s.pct}"></div>
      </div>
      <div class="text-[11px] text-slate-400 mt-1">${s.detail}</div>
    </div>
  `).join('');

  return `
    <section id="active-scroll-panel" class="screen-panel panel-scroll max-h-full w-full max-w-lg pl-1 sm:pl-3 pr-2 py-2">
      <div class="mb-3">
        <h2 class="font-display text-4xl sm:text-5xl leading-none text-white">SKILLS</h2>
        <div class="font-script text-2xl text-cyan-400 -mt-2 ml-12">Unlocked</div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">${pillsHtml}</div>
      <div class="space-y-2">${barsHtml}</div>
    </section>
  `;
}

export function bindSkillsEvents({ onSelectCat }) {
  document.querySelectorAll('.skill-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => onSelectCat(btn.getAttribute('data-skill-cat')));
  });
}
