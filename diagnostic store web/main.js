// ─── NAV SCROLL ─────────────────────────────────────────────────────────────
(function () {
  const navbar = document.getElementById('navbar');
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburger = document.getElementById('hamburger');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // Mark active nav link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();

// ─── SCROLL REVEAL ──────────────────────────────────────────────────────────
(function () {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  reveals.forEach(el => obs.observe(el));
})();

// ─── STATS COUNTER ──────────────────────────────────────────────────────────
(function () {
  const statsBar = document.querySelector('.stats-bar');
  if (!statsBar) return;
  let triggered = false;
  const obs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !triggered) {
      triggered = true;
      statsBar.style.opacity = '1';
    }
  }, { threshold: 0.3 });
  obs.observe(statsBar);
  statsBar.style.transition = 'opacity 0.8s';
  statsBar.style.opacity = '0';
})();
