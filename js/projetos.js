// Filtro de projetos
const filtros = document.querySelectorAll('.filtro-btn');
const cards = document.querySelectorAll('.projeto-card-full');
const count = document.getElementById('count');

filtros.forEach(btn => {
  btn.addEventListener('click', () => {
    filtros.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let visible = 0;

    cards.forEach(card => {
      const cats = card.dataset.categories || '';
      const show = filter === 'all' || cats.includes(filter);
      card.dataset.hidden = show ? 'false' : 'true';
      if (show) visible++;
    });

    count.textContent = visible;
  });
});

// Sticky nav sidebar active state na página de projeto
const sections = document.querySelectorAll('.projeto-section');
const navLinks = document.querySelectorAll('.projeto-nav-sticky a');

if (sections.length && navLinks.length) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.projeto-nav-sticky a[href="#${entry.target.id}"]`);
        active?.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  sections.forEach(s => obs.observe(s));
}
