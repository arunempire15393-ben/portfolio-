export function updateExitChoiceUI(choice) {
  const yesBtn = document.getElementById('exit-yes-btn');
  const noBtn = document.getElementById('exit-no-btn');
  if (!yesBtn || !noBtn) return;
  yesBtn.classList.toggle('kbd-ring', choice === 'yes');
  noBtn.classList.toggle('kbd-ring', choice === 'no');
}
