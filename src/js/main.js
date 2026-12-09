const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function scrollToTarget(target) {
  target.scrollIntoView({
    behavior: reducedMotion.matches ? 'auto' : 'smooth',
    block: 'start',
  });
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');

  if (!link || link.hash.length < 2) {
    return;
  }

  const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));

  if (!target) {
    return;
  }

  event.preventDefault();
  scrollToTarget(target);
  window.history.pushState(null, '', link.hash);
  link.closest('.mobile-menu')?.removeAttribute('open');
});

document.querySelector('.hero__button')?.addEventListener('click', () => {
  const catalog = document.getElementById('catalog');

  if (catalog) {
    scrollToTarget(catalog);
  }
});

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const revealSelectors = [
    '.hero__container',
    '.catalog__title',
    '.catalog__card',
    '.catalog__button',
    '.about__list',
    '.about__image',
    '.reviews-title',
    '.reviews-intro',
    '.review-card',
    '.footer-container',
  ];
  const revealTargets = new Set(
    revealSelectors.flatMap(selector => [...document.querySelectorAll(selector)]),
  );
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          return;
        }

        const target = entry.target;
        const animatedSiblings = [...(target.parentElement?.children ?? [])].filter(
          sibling => sibling.matches('.catalog__card, .review-card'),
        );
        const siblingIndex = animatedSiblings.indexOf(target);

        target.animate(
          [
            { opacity: 0, transform: 'translateY(16px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 600,
            delay: Math.max(siblingIndex, 0) * 90,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both',
          },
        );

        observer.unobserve(target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
  );

  revealTargets.forEach(target => observer.observe(target));
}
