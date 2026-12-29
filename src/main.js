 import { LOADOUT_ITEMS, MENU_ITEMS, PROFILE, PROJECTS, SKILL_CATS } from './data/portfolioData.js';
import { playViceBack, playViceHover, playViceSelect } from './utils/audio.js';
import { copyText, showActionToast } from './utils/clipboard.js';
import { updateHudForScreen } from './components/Hud.js';
import { bindHomeEvents, renderHome } from './components/HomeMenu.js';
import { bindAboutEvents, renderAbout } from './components/AboutScreen.js';
import { bindSkillsEvents, renderSkills } from './components/SkillsScreen.js';
import { bindProjectsEvents, renderProjects } from './components/ProjectsScreen.js';
import { renderAcademy } from './components/AcademyScreen.js';
import { renderCertificates } from './components/CertificatesScreen.js';
import { bindContactEvents, renderContact } from './components/ContactScreen.js';
import { buildWheel, updateWheelHighlight } from './components/LoadoutWheel.js';
import { updateExitChoiceUI } from './components/ExitModal.js';
import { bindMessageModal } from './components/MessageModal.js';
 
import { init3DEvents, is3DWorldOpen, open3DWorld } from './components/World3D.js'; // <-- ADD THIS

const state = {
  screen: 'home',
  focusedIndex: 0,
  soundOn: true,
  selectedSkillCat: 'ALL',
  selectedProjectIndex: 0,
  aboutFocusIndex: 0,
  contactFocusIndex: 0,
  wheelOpen: false,
  wheelIndex: 0,
  exitModalOpen: false,
  exitChoice: 'no',
  exited: false,
  msgModalOpen: false,
};

function navigateTo(screenId, isBack = false) {
  if (screenId === 'play3d') { open3DWorld(); return; }
  if (screenId === 'loadout') { openWheel(); return; }
  if (screenId === 'exit') { openExitModal(); return; }
  state.screen = screenId;
  if (isBack) playViceBack(state.soundOn); else playViceSelect(state.soundOn);
  updateHudForScreen(screenId);
  renderStage();
}

function openWheel() {
  state.wheelOpen = true;
  buildWheel(state.wheelIndex, (idx) => {
    state.wheelIndex = idx;
    updateWheelHighlight(state.wheelIndex);
    playViceHover(state.soundOn);
  });
  document.getElementById('loadout-modal').classList.add('open');
  playViceSelect(state.soundOn);
}

function closeWheel() {
  state.wheelOpen = false;
  document.getElementById('loadout-modal').classList.remove('open');
  playViceBack(state.soundOn);
}

function openExitModal() {
  state.exitModalOpen = true;
  state.exitChoice = 'no';
  document.getElementById('exit-modal').classList.add('open');
  updateExitChoiceUI(state.exitChoice);
  playViceSelect(state.soundOn);
}

function closeExitModal() {
  state.exitModalOpen = false;
  document.getElementById('exit-modal').classList.remove('open');
  playViceBack(state.soundOn);
}

function confirmExitPortfolio() {
  state.exitModalOpen = false;
  state.exited = true;
  document.getElementById('exit-modal').classList.remove('open');
  playViceBack(state.soundOn);
  try { window.close(); } catch {}
  document.getElementById('exited-screen').classList.add('open');
}

function reenterPortfolio() {
  state.exited = false;
  document.getElementById('exited-screen').classList.remove('open');
  navigateTo('home');
}

function openMsgModal() {
  state.msgModalOpen = true;
  document.getElementById('message-modal').classList.add('open');
  playViceSelect(state.soundOn);
}

function closeMsgModal() {
  state.msgModalOpen = false;
  document.getElementById('message-modal').classList.remove('open');
  playViceBack(state.soundOn);
}

function toggleSound() {
  state.soundOn = !state.soundOn;
  const btn = document.getElementById('mic-sound-btn');
  if (btn) {
    btn.classList.toggle('opacity-45', !state.soundOn);
    btn.classList.toggle('border-pink-500/70', state.soundOn);
  }
  if (state.soundOn) playViceSelect(true);
  showActionToast(state.soundOn ? 'Vice City SFX: ON' : 'Vice City SFX: MUTED');
}

function renderStage() {
  const stage = document.getElementById('stage-content');
  if (!stage) return;

  if (state.screen === 'home') {
    stage.innerHTML = renderHome(state.focusedIndex);
    bindHomeEvents({
      onHover: (idx) => { state.focusedIndex = idx; playViceHover(state.soundOn); },
      onSelect: (id) => navigateTo(id),
    });
  } else if (state.screen === 'about') {
    stage.innerHTML = renderAbout(state.aboutFocusIndex);
    bindAboutEvents({
      onOpenAcademy: () => navigateTo('academy'),
      onOpenWheel: openWheel,
    });
  } else if (state.screen === 'skills') {
    stage.innerHTML = renderSkills(state.selectedSkillCat);
    bindSkillsEvents({
      onSelectCat: (cat) => { state.selectedSkillCat = cat; playViceHover(state.soundOn); renderStage(); },
    });
    requestAnimationFrame(() => {
      stage.querySelectorAll('.skill-bar-fill').forEach((bar) => {
        bar.style.width = bar.getAttribute('data-pct') + '%';
      });
    });
  } else if (state.screen === 'projects') {
    stage.innerHTML = renderProjects(state.selectedProjectIndex);
    bindProjectsEvents({
      selectedIndex: state.selectedProjectIndex,
      onSelectProject: (idx) => { state.selectedProjectIndex = idx; playViceHover(state.soundOn); renderStage(); },
      onOpenRepo: (url) => { playViceSelect(state.soundOn); if (url) window.open(url, '_blank', 'noopener,noreferrer'); },
    });
  } else if (state.screen === 'academy') {
    stage.innerHTML = renderAcademy();
  } else if (state.screen === 'certificates') {
  } else if (state.screen === 'contact') {
    stage.innerHTML = renderContact(state.contactFocusIndex);
    bindContactEvents({
      onCopy: (val, label) => { playViceSelect(state.soundOn); copyText(val, label); },
      onOpenMessage: () => {
        playViceSelect(state.soundOn);
        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        if (isMobile) {
          window.location.href = `mailto:${PROFILE.email}`;
        } else {
          window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`,
            '_blank',
            'noopener,noreferrer'
          );
        }
      },
    });
  }
}
// Global UI Listeners
document.getElementById('mic-sound-btn')?.addEventListener('click', toggleSound);
document.getElementById('avatar-loadout-btn')?.addEventListener('click', () => (state.wheelOpen ? closeWheel() : openWheel()));
document.getElementById('esc-pill')?.addEventListener('click', () => navigateTo('home', true));
document.getElementById('top-back-btn')?.addEventListener('click', () => navigateTo('home', true));
document.getElementById('close-wheel-btn')?.addEventListener('click', closeWheel);
document.getElementById('loadout-modal')?.addEventListener('click', (e) => { if (e.target.id === 'loadout-modal') closeWheel(); });

document.getElementById('exit-yes-btn')?.addEventListener('mouseenter', () => { state.exitChoice = 'yes'; updateExitChoiceUI('yes'); playViceHover(state.soundOn); });
document.getElementById('exit-no-btn')?.addEventListener('mouseenter', () => { state.exitChoice = 'no'; updateExitChoiceUI('no'); playViceHover(state.soundOn); });
document.getElementById('exit-yes-btn')?.addEventListener('click', confirmExitPortfolio);
document.getElementById('exit-no-btn')?.addEventListener('click', closeExitModal);
document.getElementById('exit-modal')?.addEventListener('click', (e) => { if (e.target.id === 'exit-modal') closeExitModal(); });
document.getElementById('reenter-btn')?.addEventListener('click', reenterPortfolio);

bindMessageModal({
  onClose: closeMsgModal,
  onSent: (mailtoUrl) => {
    closeMsgModal();
    playViceSelect(state.soundOn);
    showActionToast('Transmission ready — opening email client');
    window.open(mailtoUrl, '_blank');
  },
});

// Full ↑ ↓ ← → Keyboard Navigation
document.addEventListener('keydown', (e) => {
  if (is3DWorldOpen()) return;
  const tag = document.activeElement?.tagName;
  if (state.msgModalOpen) { if (e.key === 'Escape') closeMsgModal(); return; }
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (state.exited) { if (e.key === 'Enter' || e.key === 'Escape') reenterPortfolio(); return; }

  if (state.exitModalOpen) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); state.exitChoice = 'yes'; updateExitChoiceUI('yes'); playViceHover(state.soundOn); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); state.exitChoice = 'no'; updateExitChoiceUI('no'); playViceHover(state.soundOn); }
    else if (e.key === 'Enter') { e.preventDefault(); state.exitChoice === 'yes' ? confirmExitPortfolio() : closeExitModal(); }
    else if (e.key === 'Escape') { e.preventDefault(); closeExitModal(); }
    return;
  }

  if (state.wheelOpen) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); state.wheelIndex = (state.wheelIndex + 1) % LOADOUT_ITEMS.length; updateWheelHighlight(state.wheelIndex); playViceHover(state.soundOn); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); state.wheelIndex = (state.wheelIndex - 1 + LOADOUT_ITEMS.length) % LOADOUT_ITEMS.length; updateWheelHighlight(state.wheelIndex); playViceHover(state.soundOn); }
    else if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); closeWheel(); }
    return;
  }

  if (e.key === 'Tab') { e.preventDefault(); openWheel(); return; }
  if (e.key === 'Escape' && state.screen !== 'home') { navigateTo('home', true); return; }
  if (e.key.toLowerCase() === 'm') { toggleSound(); return; }

  if (state.screen === 'home') {
    if (e.key === 'ArrowDown') { e.preventDefault(); state.focusedIndex = (state.focusedIndex + 1) % MENU_ITEMS.length; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); state.focusedIndex = (state.focusedIndex - 1 + MENU_ITEMS.length) % MENU_ITEMS.length; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); navigateTo(MENU_ITEMS[state.focusedIndex].id); }
    return;
  }

  const scrollPanel = document.getElementById('active-scroll-panel');

  if (state.screen === 'about') {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); state.aboutFocusIndex = (state.aboutFocusIndex + 1) % 2; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); if (e.key === 'ArrowLeft' && state.aboutFocusIndex === 0) { navigateTo('home', true); return; } state.aboutFocusIndex = (state.aboutFocusIndex + 1) % 2; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'Enter') { e.preventDefault(); state.aboutFocusIndex === 0 ? navigateTo('academy') : openWheel(); }
  } else if (state.screen === 'skills') {
    const idx = SKILL_CATS.indexOf(state.selectedSkillCat);
    if (e.key === 'ArrowRight') { e.preventDefault(); state.selectedSkillCat = SKILL_CATS[(idx + 1) % SKILL_CATS.length]; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); state.selectedSkillCat = SKILL_CATS[(idx - 1 + SKILL_CATS.length) % SKILL_CATS.length]; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'ArrowDown' && scrollPanel) { e.preventDefault(); scrollPanel.scrollBy({ top: 90, behavior: 'smooth' }); }
    else if (e.key === 'ArrowUp' && scrollPanel) { e.preventDefault(); scrollPanel.scrollBy({ top: -90, behavior: 'smooth' }); }
  } else if (state.screen === 'projects') {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); state.selectedProjectIndex = (state.selectedProjectIndex + 1) % PROJECTS.length; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); state.selectedProjectIndex = (state.selectedProjectIndex - 1 + PROJECTS.length) % PROJECTS.length; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'Enter') { e.preventDefault(); playViceSelect(state.soundOn); window.open(PROJECTS[state.selectedProjectIndex].repoUrl, '_blank', 'noopener,noreferrer'); }
  } else if (state.screen === 'contact') {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); state.contactFocusIndex = (state.contactFocusIndex + 1) % 3; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); state.contactFocusIndex = (state.contactFocusIndex - 1 + 3) % 3; playViceHover(state.soundOn); renderStage(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); navigateTo('home', true); }
    else if (e.key === 'Enter') {
      e.preventDefault(); playViceSelect(state.soundOn);
      if (state.contactFocusIndex === 0) copyText(PROFILE.email, 'Email');
      else if (state.contactFocusIndex === 1) window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
      else openMsgModal();
    }
  } else if (state.screen === 'academy' || state.screen === 'certificates') {
    if (e.key === 'ArrowDown' && scrollPanel) { e.preventDefault(); scrollPanel.scrollBy({ top: 90, behavior: 'smooth' }); }
    else if (e.key === 'ArrowUp' && scrollPanel) { e.preventDefault(); scrollPanel.scrollBy({ top: -90, behavior: 'smooth' }); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); navigateTo('home', true); }
  }
});

window.addEventListener('resize', () => {
  if (state.wheelOpen) buildWheel(state.wheelIndex, () => {});
});
init3DEvents({ getSoundOn: () => state.soundOn, onToggleSound: toggleSound });
updateHudForScreen('home');
renderStage();
