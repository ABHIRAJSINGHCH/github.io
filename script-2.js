/* ═══════════════════════════════════════
   TRAINFOLIO — SCRIPT
   Handles: scene transitions, scroll progress,
   reveal animations, nav state, star field
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Generate star field ---------- */
  const starsLayer = document.getElementById('stars');
  for (let i = 0; i < 90; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() < 0.25 ? 4 : 2;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.top = (Math.random() * 68) + '%';
    star.style.left = (Math.random() * 100) + '%';
    star.style.animationDelay = (Math.random() * 4).toFixed(2) + 's';
    starsLayer.appendChild(star);
  }

  /* ---------- Scene state ---------- */
  const skyLayers = Array.from({ length: 7 }, (_, i) => document.getElementById('sky' + i));
  const sceneSVGs = Array.from({ length: 7 }, (_, i) => document.getElementById('svg' + i));
  const celestial = document.getElementById('celestial');
  const celClasses = ['', 'cel-1', 'cel-2', 'cel-3', 'cel-4', 'cel-5', 'cel-6'];
  const starsOpacity = [0, 0, 0, 0, 0.35, 0.75, 1];
  const scenes = Array.from(document.querySelectorAll('.scene[data-scene]'));

  let currentScene = -1;

  function setScene(idx) {
    if (idx === currentScene || idx < 0 || idx > 6) return;
    currentScene = idx;
    skyLayers.forEach((el, i) => el && el.classList.toggle('active', i === idx));
    sceneSVGs.forEach((el, i) => el && el.classList.toggle('active', i === idx));
    celClasses.forEach(c => c && celestial.classList.remove(c));
    if (celClasses[idx]) celestial.classList.add(celClasses[idx]);
    starsLayer.style.opacity = starsOpacity[idx];
  }

  /* ---------- Scroll progress + active scene detection ---------- */
  const root = document.documentElement;
  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    root.style.setProperty('--prog', progress + '%');

    const center = scrollTop + window.innerHeight * 0.5;
    let idx = 0;
    scenes.forEach((sec, i) => {
      if (sec.offsetTop <= center) idx = i;
    });
    setScene(idx);
  }
  setScene(0);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- Nav background on scroll ---------- */
  const nav = document.getElementById('nav');
  function navScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }
  navScroll();
  window.addEventListener('scroll', navScroll, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ---------- Active nav link ---------- */
  const navAnchors = document.querySelectorAll('.nav-links a');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      }
    });
  }, { threshold: 0.4, rootMargin: '-80px 0px -40% 0px' });
  scenes.forEach(sec => navObserver.observe(sec));

  /* ---------- Reveal animations ---------- */
  const revealTargets = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach((el, i) => {
    const siblings = Array.from(el.parentElement.children);
    const idx = siblings.indexOf(el);
    el.style.transitionDelay = (idx * 90) + 'ms';
    revealObserver.observe(el);
  });

  // Fallback: reveal everything after 2.5s regardless
  setTimeout(() => revealTargets.forEach(el => el.classList.add('in-view')), 2500);

  /* ---------- Footer year ---------- */
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

});
