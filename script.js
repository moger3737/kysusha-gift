'use strict';

const openGiftButton = document.querySelector('#openGift');
const intro = document.querySelector('#intro');
const story = document.querySelector('#story');
const warnButton = document.querySelector('#warnButton');
const warningMessage = document.querySelector('#warningMessage');
const backToTopButton = document.querySelector('#backToTop');

function openGift() {
  intro.classList.add('hidden');
  story.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.body.classList.add('gift-opened');
}

openGiftButton?.addEventListener('click', openGift);

warnButton?.addEventListener('click', () => {
  const isHidden = warningMessage.hidden;
  warningMessage.hidden = !isHidden;
  warnButton.querySelector('span:first-child').textContent = isHidden
    ? 'Спрятать предупреждение'
    : 'Посмотреть предупреждение';
  if (isHidden) {
    warningMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

backToTopButton?.addEventListener('click', () => {
  story.classList.add('hidden');
  intro.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// A few softly twinkling points give the background a gentle, handmade feel.
const sparkleLayer = document.querySelector('#sparkles');
if (sparkleLayer) {
  const count = window.matchMedia('(max-width: 600px)').matches ? 18 : 30;
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'sparkle-dot';
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.setProperty('--duration', `${3 + Math.random() * 5}s`);
    dot.style.setProperty('--delay', `${Math.random() * 6}s`);
    sparkleLayer.appendChild(dot);
  }
}
