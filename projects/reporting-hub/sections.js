// Keep the section index in sync with scrolling. Native links handle navigation.
(() => {
  const items = Array.from(document.querySelectorAll('.hub-index a'), link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);
  if (!items.length) return;

  // Without JavaScript the complete set of links stays visible.
  const index = document.querySelector('.hub-index');
  const toggle = index.querySelector('button');
  const compact = window.matchMedia('(max-width: 47.99rem)');
  function setExpanded(open) {
    toggle.setAttribute('aria-expanded', String(open));
  }
  function resizeIndex() {
    toggle.hidden = !compact.matches;
    setExpanded(false);
  }
  toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') !== 'true'));
  index.addEventListener('click', event => {
    if (event.target.closest('a')) setExpanded(false);
  });
  index.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setExpanded(false);
      toggle.focus();
    }
  });
  index.addEventListener('focusout', event => {
    if (!index.contains(event.relatedTarget)) setExpanded(false);
  });
  document.addEventListener('click', event => {
    if (!index.contains(event.target)) setExpanded(false);
  });
  compact.addEventListener('change', resizeIndex);
  resizeIndex();

  let current;
  let scheduled = false;
  function update() {
    scheduled = false;
    const marker = Math.min(window.innerHeight * .28, 220);
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let next = items[0];
    for (const item of items) {
      if (atEnd || item.section.getBoundingClientRect().top <= marker) next = item;
    }
    if (next === current) return;
    current?.link.removeAttribute('aria-current');
    next.link.setAttribute('aria-current', 'location');
    current = next;
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  document.fonts?.ready.then(schedule);
  update();
})();
