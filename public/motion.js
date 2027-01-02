const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const opening = document.querySelector('.opening');
const mascot = document.querySelector('.mascot');
const portrait = document.querySelector('.garden');
const bee = document.querySelector('.bee');
const flowers = [...document.querySelectorAll('.sprig')];
const water = document.querySelector('.water');

if (opening && !reducedMotion.matches) {
  try {
    if (!sessionStorage.getItem('portfolio-visited')) {
      sessionStorage.setItem('portfolio-visited', 'yes');
      opening.classList.add('play');
    }
  } catch {
    // The page also works when storage is disabled.
  }
}

function lookToward(element, x, y, range, distance) {
  if (!element) return;
  const bounds = element.getBoundingClientRect();
  const dx = x - bounds.left - bounds.width / 2;
  const dy = y - bounds.top - bounds.height / 2;
  const scale = distance / Math.max(range, Math.hypot(dx, dy));
  element.style.setProperty('--look-x', `${dx * scale}px`);
  element.style.setProperty('--look-y', `${dy * scale}px`);
}

let pendingFrame = 0;
window.addEventListener('pointermove', event => {
  if (!finePointer.matches || reducedMotion.matches || event.pointerType === 'touch') return;
  cancelAnimationFrame(pendingFrame);
  pendingFrame = requestAnimationFrame(() => {
    const { clientX: x, clientY: y } = event;
    const direction = x > innerWidth - 65 ? -1 : 1;
    bee.style.setProperty('--x', `${x + 26 * direction}px`);
    bee.style.setProperty('--y', `${Math.max(5, y - 25)}px`);
    bee.style.setProperty('--direction', direction);
    bee.classList.add('flying');
    lookToward(mascot, x, y, 75, 2);
    lookToward(portrait, x, y, 260, 12);
  });
}, { passive: true });

document.documentElement.addEventListener('pointerleave', () => {
  cancelAnimationFrame(pendingFrame);
  bee.classList.remove('flying');
  for (const element of [mascot, portrait]) {
    element?.style.removeProperty('--look-x');
    element?.style.removeProperty('--look-y');
  }
});

water.hidden = false;
water.addEventListener('click', () => {
  const watered = water.getAttribute('aria-pressed') === 'true';
  water.setAttribute('aria-pressed', String(!watered));
  document.querySelector('.bed').classList.toggle('watered', !watered);
  if (reducedMotion.matches) return;
  for (const [index, flower] of flowers.entries()) {
    const bloom = flower.querySelector('.bloom');
    for (const previous of bloom.getAnimations()) previous.cancel();
    bloom.animate([
      { transform: 'translateY(0) rotate(0deg)' },
      { transform: 'translateY(-13px) rotate(26deg) scale(1.2)', offset: .5 },
      { transform: 'translateY(0) rotate(0deg)' }
    ], { duration: 500, delay: index * 32, easing: 'ease-in-out' });
  }
});

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrive');
      reveal.unobserve(entry.target);
    }
  }, { threshold: .16 });

  for (const card of document.querySelectorAll('.project, .building-grid article')) {
    reveal.observe(card);
  }
}
