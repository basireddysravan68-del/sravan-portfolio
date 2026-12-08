(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = !!window.gsap;
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* Custom cursor */
  const cursor = document.querySelector('.cursor');
  if (cursor && !reduce) {
    const dot = cursor.querySelector('span');
    let x = window.innerWidth / 2, y = window.innerHeight / 2, cx = x, cy = y;
    window.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; });
    (function loop() {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .card, .photo-frame').forEach((el) => {
      el.addEventListener('pointerenter', () => cursor.classList.add('hover'));
      el.addEventListener('pointerleave', () => cursor.classList.remove('hover'));
    });
  } else if (cursor) { cursor.style.display = 'none'; }

  /* Split text into characters for reveal */
  document.querySelectorAll('[data-split]').forEach((el) => {
    const text = el.textContent;
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/(\s+)/).map((w) => {
      if (/^\s+$/.test(w)) return w;
      return '<span class="word" style="display:inline-block;white-space:nowrap">' +
        [...w].map((c) => `<span class="split-char" aria-hidden="true">${c}</span>`).join('') + '</span>';
    }).join('');
  });

  if (!hasGSAP || reduce) return;

  /* Hero intro */
  const heroChars = document.querySelectorAll('.hero-name .split-char');
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from(heroChars, { yPercent: 110, opacity: 0, rotateX: -60, duration: 1.1, stagger: 0.03 })
    .from('.hero .reveal-up', { y: 40, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=0.7')
    .from('.reveal-scale', { scale: 0.85, opacity: 0, duration: 1.2 }, '-=1');

  /* Section titles */
  document.querySelectorAll('.section-title[data-split]').forEach((title) => {
    gsap.from(title.querySelectorAll('.split-char'), {
      scrollTrigger: { trigger: title, start: 'top 85%' },
      yPercent: 100, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.015,
    });
  });

  /* Generic reveals */
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    if (el.closest('.hero')) return;
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 88%' },
      y: 50, opacity: 0, duration: 1, ease: 'power3.out',
    });
  });

  /* Timeline progress */
  const timeline = document.querySelector('.timeline');
  if (timeline) {
    gsap.to(timeline, {
      '--progress': 1, ease: 'none',
      scrollTrigger: { trigger: timeline, start: 'top 70%', end: 'bottom 60%', scrub: true },
    });
    timeline.querySelectorAll('.job .dot').forEach((dot) => {
      ScrollTrigger.create({ trigger: dot, start: 'top 80%', onEnter: () => gsap.fromTo(dot, { scale: 0 }, { scale: 1, duration: .5, ease: 'back.out(2)' }) });
    });
  }

  /* Parallax on the hero photo */
  gsap.to('.photo-wrap', {
    yPercent: -12, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  /* Hide nav on scroll down, show on scroll up */
  let lastY = 0;
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('hidden', y > lastY && y > 300);
    lastY = y;
  }, { passive: true });

  /* Magnetic buttons */
  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' });
    });
    btn.addEventListener('pointerleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' }));
  });

  /* 3D tilt on cards and photo */
  document.querySelectorAll('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', px * 100 + '%');
      el.style.setProperty('--my', py * 100 + '%');
      gsap.to(el, { rotateY: (px - 0.5) * 14, rotateX: (0.5 - py) * 14, transformPerspective: 900, duration: 0.4, ease: 'power2.out' });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' }));
  });

  /* Theme toggle */
  const toggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');
  if (stored) document.documentElement.setAttribute('data-theme', stored);
  if (toggle) toggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();
