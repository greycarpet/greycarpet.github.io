// Keep the section index in sync with scrolling. Native links handle navigation.
(() => {
  const items = Array.from(document.querySelectorAll('.hub-index a'), link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);
  if (!items.length) return;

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
