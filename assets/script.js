/* ===== MAIN JS ===== */
(function () {
  'use strict';

  /* ----- Navbar scroll ----- */
  const navbar = document.querySelector('.navbar');
  const stickyCta = document.querySelector('.sticky-cta');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', scrolled > 40);
    if (stickyCta) stickyCta.classList.toggle('show', scrolled > 600);
  }, { passive: true });

  /* ----- Scroll Reveal (IntersectionObserver) ----- */
  const revealSelectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
  const revealEls = document.querySelectorAll(revealSelectors);

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        // stagger children if parent has data-stagger
        const parent = e.target.closest('[data-stagger]');
        if (parent && !parent._staggered) {
          parent._staggered = true;
          const children = parent.querySelectorAll(revealSelectors);
          children.forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 120);
          });
        } else {
          e.target.classList.add('visible');
        }
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => io.observe(el));

  /* ----- Stats counter animation ----- */
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  const statsIo = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        statsIo.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(n => statsIo.observe(n));

  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();
    (function tick(now) {
      const pct = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - pct, 3);
      el.textContent = Math.round(ease * target).toLocaleString('pt-BR') + suffix;
      if (pct < 1) requestAnimationFrame(tick);
    })(performance.now());
  }

  /* ----- FAQ accordion ----- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ----- Smooth hover tilt on product cards ----- */
  const cards = document.querySelectorAll('.product-card, .testi-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -8;
      card.style.transform = `translateY(-6px) perspective(800px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ----- Particle hearts on CTA click ----- */
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function(e) {
      spawnParticles(e.clientX, e.clientY);
    });
  });

  function spawnParticles(x, y) {
    const emojis = ['💗','✨','🌸','💖','⭐'];
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('span');
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.cssText = `
        position:fixed; left:${x}px; top:${y}px; z-index:9999;
        font-size:${16 + Math.random()*16}px;
        pointer-events:none;
        transition: transform 0.9s ease, opacity 0.9s ease;
        will-change:transform,opacity;
      `;
      document.body.appendChild(el);
      const angle = (Math.random() * 360) * (Math.PI / 180);
      const dist  = 60 + Math.random() * 80;
      requestAnimationFrame(() => {
        el.style.transform = `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist - 60}px)`;
        el.style.opacity = '0';
      });
      setTimeout(() => el.remove(), 1000);
    }
  }

  /* ----- Testimonial track: duplicate for seamless loop ----- */
  const tTrack = document.querySelector('.testi-track');
  if (tTrack) {
    const clone = tTrack.innerHTML;
    tTrack.innerHTML += clone;
  }

})();
