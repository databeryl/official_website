/* =========================================================
   Databeryl Technologies — Ads Landing Page Interactions
   ========================================================= */
(() => {
  'use strict';

  // 1. Scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // 2. Mobile navigation drawer
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isHidden = mobileMenu.hasAttribute('hidden');
      if (isHidden) {
        mobileMenu.removeAttribute('hidden');
        navToggle.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.setAttribute('hidden', '');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Hero particle network canvas
  const canvas = document.getElementById('hero-canvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(48, Math.max(18, Math.floor(width / 28)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 179, 122, 0.45)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(229, 40, 75, ${(1 - dist / 130) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize, { passive: true });
  }

  // 4. Stat count-up animation
  const statNums = document.querySelectorAll('.stat-num[data-count]');
  if (statNums.length && 'IntersectionObserver' in window) {
    const animateStat = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1200;
      const start = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = (target * eased).toFixed(decimals);
        el.textContent = `${val}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStat(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statNums.forEach((el) => observer.observe(el));
  }

  // 5. Callback form submission -> Databeryl Google Form
  const callbackForm = document.getElementById('callback-form');
  const callbackSuccess = document.getElementById('callback-success');
  if (callbackForm && callbackSuccess) {
    callbackForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = callbackForm.querySelector('button[type="submit"]');
      const data = new FormData(callbackForm);
      const name = (data.get('name') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const service = (data.get('service') || '').toString().trim();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      const cfg = window.DATABERYL_CONFIG;
      if (cfg && cfg.googleFormId && cfg.entries) {
        try {
          const payload = new URLSearchParams();
          payload.append(cfg.entries.name, name);
          payload.append(cfg.entries.phone, phone);
          payload.append(cfg.entries.services, service);
          payload.append(cfg.entries.overview, 'Submitted via Google Ads Landing Page Callback Form');

          await fetch(`https://docs.google.com/forms/d/e/${cfg.googleFormId}/formResponse`, {
            method: 'POST',
            mode: 'no-cors',
            body: payload
          });
        } catch (_) {
          // Fallback silently to confirmation state so user is never blocked
        }
      }

      try {
        sessionStorage.setItem('databeryl_enquiry', JSON.stringify({ name, service }));
      } catch (_) {}

      window.location.href = 'thank-you.html';
    });
  }

  // 5b. Redirect to thank-you.html in the background when any phone/call link is clicked
  const isThankYouPage = /thank-you\.html$/i.test(window.location.pathname);
  if (!isThankYouPage) {
    document.addEventListener('click', (e) => {
      const telLink = e.target.closest('a[href^="tel:"]');
      if (!telLink) return;
      try {
        sessionStorage.setItem('databeryl_enquiry', JSON.stringify({ source: 'call' }));
      } catch (_) {}
      setTimeout(() => {
        window.location.href = 'thank-you.html';
      }, 350);
    });
  }

  // 5c. Personalize thank-you.html if enquiry details exist in sessionStorage
  const thankYouTitle = document.getElementById('thankyou-title');
  const thankYouSub = document.getElementById('thankyou-sub');
  if (thankYouTitle && thankYouSub) {
    try {
      const raw = sessionStorage.getItem('databeryl_enquiry');
      if (raw) {
        const info = JSON.parse(raw);
        if (info.source === 'call') {
          thankYouTitle.textContent = 'Thank You for Calling Us!';
          thankYouSub.textContent = 'Your call to +91 76201 02751 is connecting. Our engineering team is ready to help you with a free consultation and quote.';
        } else {
          if (info.name) {
            thankYouTitle.textContent = `Thank You, ${info.name}!`;
          }
          if (info.service) {
            thankYouSub.textContent = `We've received your request for ${info.service}. Our engineering team will call or WhatsApp you shortly with a free consultation and quote.`;
          }
        }
      }
    } catch (_) {}
  }

  // 6. Current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
