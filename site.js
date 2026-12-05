const reviewWindow = document.querySelector('.review-window');
if (reviewWindow) {
  const pages = [...reviewWindow.querySelectorAll('.review-page')];
  let active = 0;
  window.setInterval(() => {
    if (document.hidden || reviewWindow.matches(':hover, :focus-within')) return;
    const previous = pages[active];
    active = (active + 1) % pages.length;
    const next = pages[active];
    previous.setAttribute('aria-hidden', 'true');
    next.removeAttribute('aria-hidden');
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const [page, from, to] of [[previous, '0%', '-100%'], [next, '100%', '0%']]) {
        page.animate([
          { transform: 'translateY(' + from + ')', visibility: 'visible' },
          { transform: 'translateY(' + to + ')', visibility: 'visible' }
        ], { duration: 750, easing: 'cubic-bezier(.42,0,.18,1)' });
      }
    }
  }, 9000);
}
