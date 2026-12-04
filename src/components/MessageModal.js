import { PROFILE } from '../data/portfolioData.js';

export function bindMessageModal({ onClose, onSent }) {
  document.getElementById('close-msg-btn')?.addEventListener('click', onClose);
  document.getElementById('cancel-msg-btn')?.addEventListener('click', onClose);
  document.getElementById('message-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'message-modal') onClose();
  });

  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('msg-name').value.trim();
    const email = document.getElementById('msg-email').value.trim();
    const body = document.getElementById('msg-body').value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${body}`);
    e.target.reset();
    onSent(`mailto:${PROFILE.email}?subject=${subject}&body=${mailBody}`);
  });
}
