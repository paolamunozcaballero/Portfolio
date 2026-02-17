// Smooth section highlighting + subtle reveal animations
(() => {
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.sidenav-link'));
  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  // 1) Side nav active state (fix: use a middle viewport band)
  const setActive = (id) => {
    navLinks.forEach(a =>
      a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`)
    );

    // ✅ Fondo blanco solo en Through my Lens
    document.body.classList.toggle('is-lens', id === 'lens');
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    // Si varias entran a la vez, nos quedamos con la más cercana a la parte superior del viewport
    const candidates = entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

    if (candidates.length) setActive(candidates[0].target.id);
  }, {
    // Esta franja hace que “active” sea la sección cuyo top esté por el centro de la pantalla
    rootMargin: "-45% 0px -50% 0px",
    threshold: 0
  });

  sections.forEach(s => sectionObserver.observe(s));

  // 2) Reveal on scroll (light animations)
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('is-visible');
    });
  }, { threshold: 0.18 });

  revealEls.forEach(el => revealObserver.observe(el));

  // 3) Optional: close the hash jump offset on first load (keeps it smooth)
  if (window.location.hash) {
    const el = document.querySelector(window.location.hash);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
})();
