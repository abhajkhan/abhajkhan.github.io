const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const opening = document.querySelector('.opening');
const mascot = document.querySelector('.mascot');
const portrait = document.querySelector('.garden');
const bee = document.querySelector('.bee');
const flowers = [...document.querySelectorAll('.sprig')];
const water = document.querySelector('.water');

const root = document.documentElement;
const criticalImages = [...document.querySelectorAll('img[data-critical-image]')];
let leavingPage = false;
const enteringViaTransition = () => root.classList.contains('transition-in-progress');

// Preloaded responsive images decode before either the flower or the rounded
// page reveal uncovers the content. Broken/slow downloads cannot trap the UI.
let imageTimeout;
const criticalReady = Promise.race([
  Promise.allSettled(criticalImages.map(image => image.decode())),
  new Promise(resolve => { imageTimeout = setTimeout(resolve, 2000); }),
]).then(() => {
  clearTimeout(imageTimeout);
  root.classList.remove('awaiting-critical-images');
});

if (opening && root.classList.contains('entry-loading')) {
  const entrance = reducedMotion.matches ? Promise.resolve() : new Promise(resolve => setTimeout(resolve, 420));
  Promise.all([criticalReady, entrance]).then(() => {
    if (!root.classList.contains('entry-loading') || enteringViaTransition() || leavingPage) return;
    const finish = () => {
      root.classList.remove('entry-loading');
      opening.classList.remove('is-leaving');
      opening.removeEventListener('animationend', onEnd);
    };
    function onEnd(event) {
      if (event.target === opening) finish();
    }
    if (reducedMotion.matches) {
      finish();
      return;
    }
    opening.classList.add('is-leaving');
    opening.addEventListener('animationend', onEnd);
    // Also release if animation is cancelled by a preference change.
    setTimeout(finish, 450);
  });
}

function lookToward(element, bounds, x, y, range, distance) {
  if (!element || !bounds) return;
  const dx = x - bounds.left - bounds.width / 2;
  const dy = y - bounds.top - bounds.height / 2;
  const scale = distance / Math.max(range, Math.hypot(dx, dy));
  element.style.setProperty('--look-x', `${dx * scale}px`);
  element.style.setProperty('--look-y', `${dy * scale}px`);
}

let pendingFrame = 0;
let pointerX = 0;
let pointerY = 0;
window.addEventListener('pointermove', event => {
  if (leavingPage || enteringViaTransition() || !finePointer.matches || reducedMotion.matches || event.pointerType === 'touch') return;
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (pendingFrame) return;
  pendingFrame = requestAnimationFrame(() => {
    pendingFrame = 0;
    if (leavingPage || enteringViaTransition()) return;
    const x = pointerX, y = pointerY;
    // Read all geometry before changing styles; coalesce rapid pointer updates.
    const mascotBounds = mascot?.getBoundingClientRect();
    const portraitBounds = portrait?.getBoundingClientRect();
    const direction = x > innerWidth - 65 ? -1 : 1;
    bee.style.setProperty('--x', `${x + 26 * direction}px`);
    bee.style.setProperty('--y', `${Math.max(5, y - 25)}px`);
    bee.style.setProperty('--direction', direction);
    bee.classList.add('flying');
    lookToward(mascot, mascotBounds, x, y, 75, 2);
    lookToward(portrait, portraitBounds, x, y, 260, 12);
  });
}, { passive: true });

function clearPointer() {
  cancelAnimationFrame(pendingFrame);
  pendingFrame = 0;
  bee.classList.remove('flying');
  for (const element of [mascot, portrait]) {
    element?.style.removeProperty('--look-x');
    element?.style.removeProperty('--look-y');
  }
}
document.documentElement.addEventListener('pointerleave', clearPointer);
// Do not mutate the outgoing DOM immediately before the browser captures it.
window.addEventListener('pageswap', () => {
  leavingPage = true;
  cancelAnimationFrame(pendingFrame);
  pendingFrame = 0;
});
window.addEventListener('pagehide', () => {
  leavingPage = true;
  cancelAnimationFrame(pendingFrame);
  pendingFrame = 0;
});
window.addEventListener('pageshow', event => {
  leavingPage = false;
  if (event.persisted) {
    root.classList.remove('entry-loading', 'awaiting-critical-images');
    clearPointer();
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
      if (!enteringViaTransition()) entry.target.classList.add('arrive');
      reveal.unobserve(entry.target);
    }
  }, { threshold: .16 });

  for (const card of document.querySelectorAll('.project, .building-grid article')) {
    reveal.observe(card);
  }
}
