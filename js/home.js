const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }));

  // Buscador desplegable
  const searchToggle = document.getElementById('searchToggle');
  const searchBar = document.getElementById('searchBar');
  searchToggle.addEventListener('click', () => {
    const open = searchBar.classList.toggle('open');
    searchToggle.setAttribute('aria-expanded', open);
    if (open) searchBar.querySelector('input').focus();
  });

  // Selector d'idioma (visual — cal connectar-lo a les traduccions reals del contingut)
  document.querySelectorAll('.lang-switch button, .mobile-lang button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-switch button, .mobile-lang button').forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`[data-lang="${btn.dataset.lang}"]`).forEach(b => b.classList.add('active'));
    });
  });

  // Slider de publicacions
  const pubSlider = document.getElementById('pubSlider');
  const pubPrev = document.getElementById('pubPrev');
  const pubNext = document.getElementById('pubNext');
  if (pubSlider && pubPrev && pubNext) {
    const scrollByCard = (dir) => {
      const card = pubSlider.querySelector('.pub-slide');
      const gap = 24;
      const amount = (card ? card.offsetWidth + gap : 300) * dir;
      pubSlider.scrollBy({ left: amount, behavior: 'smooth' });
    };
    pubPrev.addEventListener('click', () => scrollByCard(-1));
    pubNext.addEventListener('click', () => scrollByCard(1));
  }

  // Botó flotant "Uneix-te" — apareix un cop passat el hero
  const fab = document.getElementById('fab');
  const heroEl = document.getElementById('home');
  const uneixEl = document.getElementById('uneix');
  if (fab && heroEl) {
    const fabIo = new IntersectionObserver((entries) => {
      entries.forEach(e => fab.classList.toggle('show', !e.isIntersecting));
    }, { threshold:0 });
    fabIo.observe(heroEl);
    if (uneixEl) {
      const hideIo = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) fab.classList.remove('show'); });
      }, { threshold:.3 });
      hideIo.observe(uneixEl);
    }
  }

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold:.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  document.getElementById('year').textContent = new Date().getFullYear();