/* =========================================================
   Databeryl Technologies — site scripts (no dependencies)
   ========================================================= */
(function () {
  'use strict';

  var CONFIG = window.DATABERYL_CONFIG || {};
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- Data ---------- */
  var INDUSTRIES = [
    { short: 'Education', name: 'Coaching Classes & Colleges', icon: 'M2 9l10-5 10 5-10 5z M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5',
      desc: 'Smart systems that handle admissions, academics and parent communication, so educators can focus on teaching.',
      solutions: ['Student management system', 'Automated grading & results', 'AI learning portals', 'Admission enquiry chatbot'],
      flow: [['Enquiry arrives', 'A parent asks about batches on WhatsApp or your website.'], ['AI answers & books', 'The assistant shares timings, fees and books a demo class.'], ['Synced to your CRM', 'Counsellors get the lead with automatic follow-up reminders.']] },
    { short: 'Restaurants', name: 'Restaurants & Hospitality', icon: 'M7 2v9 M4 2v5a3 3 0 006 0V2 M7 11v11 M17 2c-2 0-3 3-3 7h3v13',
      desc: 'Faster ordering, fuller tables and kitchens that never run out of the essentials.',
      solutions: ['Smart QR & online ordering', 'Dynamic inventory management', 'Automated reservations', 'WhatsApp order bot'],
      flow: [['Guest orders', 'Customers order from a QR menu, app or WhatsApp.'], ['Kitchen & stock update', 'Orders reach the kitchen and inventory adjusts in real time.'], ['Smart re-ordering', 'Low-stock alerts and supplier orders go out automatically.']] },
    { short: 'Retail & B2B', name: 'Retail & Wholesale B2B', icon: 'M2 7h13v10H2z M15 10h4l3 3v4h-7 M6 20a2 2 0 100-.01 M18 20a2 2 0 100-.01',
      desc: 'Connected stores, distributors and dealers with full visibility from warehouse to customer.',
      solutions: ['Supply chain tracking', 'Automated invoicing', 'Customer & dealer portals', 'Stock & payment alerts'],
      flow: [['Dealer places order', 'Retailers order from a self-service B2B portal.'], ['Invoice auto-generated', 'GST-ready invoices and dispatch notes are created instantly.'], ['Tracked to delivery', 'Shipment status and payment reminders go out automatically.']] },
    { short: 'Healthcare', name: 'Pharmacies & Hospitals', icon: 'M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z',
      desc: 'Shorter queues, accurate stock and better patient experiences across pharmacies, clinics and hospitals.',
      solutions: ['Patient queue management', 'Prescription & inventory sync', 'Online appointment booking', 'Expiry & refill alerts'],
      flow: [['Patient books', 'Appointments are booked online or by AI over WhatsApp.'], ['Smart queueing', 'Live queue updates cut waiting-room time.'], ['Prescription sync', 'Pharmacy stock updates automatically from prescriptions.']] },
    { short: 'Real Estate', name: 'Real Estate & Property', icon: 'M3 11l9-7 9 7 M5 10v10h14V10 M10 20v-5h4v5',
      desc: 'Capture every lead, show every property and never miss a follow-up.',
      solutions: ['Virtual tour integration', 'Automated lead capture', 'CRM synchronisation', 'Site-visit scheduling'],
      flow: [['Lead captured', 'Enquiries from portals, ads and your website land in one place.'], ['AI qualifies', 'Budget, location and timeline are collected automatically.'], ['Visit scheduled', 'Site visits are booked and your sales team is notified.']] },
    { short: 'Custom', name: 'Custom Enterprise Solutions', icon: 'M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z M19 15v6 M16 18h6',
      desc: 'Have a unique process? We design custom software and AI workflows around your business, whatever the industry.',
      solutions: ['Custom AI workflows', 'ERP & tool integrations', 'Internal dashboards', 'Domain-specific bots'],
      flow: [['Discover', 'We map your current process and pain points.'], ['Design & build', 'A tailored system is prototyped, approved and built.'], ['Automate & scale', 'Launch, train your team and keep improving.']] }
  ];

  var REVIEWS = [
    ['Whatsleft Connect', 'Application', 'Pune', '4.9', 'Databeryl built Whatsleft Connect, the best anonymous dating application. It has great future scope.'],
    ['Sakshay Connect', 'Application', 'Ahilyanagar', '4.9', 'Databeryl designed our B2B client portal with real-time product tracking and instant delivery service. The easy and simple UI layout impressed all our wholesalers, retailers and clients, and automated 80% of my work.'],
    ['Apex IIT & NEET Academy', 'Education (Coaching)', 'Pune', '5.0', 'Databeryl built an AI-powered attendance and student performance tracking portal for us. The automated test analytics reduced our administrative workload by 60%.'],
    ['Sahyadri Multi-Speciality Hospital', 'Healthcare', 'Nashik', '5.0', 'The smart patient queue management and pharmacy inventory sync system they developed streamlined our daily OPD operations seamlessly. Outstanding UI/UX work!'],
    ['SpiceRoute Fine Dining & Lounge', 'Hospitality / Restaurant', 'Mumbai', '4.9', 'Our digital QR ordering and automated kitchen workflow system boosted our peak-hour order turnaround speed by 35%. Their animation work on our landing page looks mind-blowing.'],
    ['Vanguard Real Estate Developers', 'Real Estate', 'Thane', '5.0', 'The interactive 3D property tour integration and automated CRM lead capture system Databeryl deployed doubled our online buyer inquiries within the first month.'],
    ['Mahalaxmi Wholesale Pharma', 'Pharmacy B2B', 'Nagpur', '4.8', 'Managing wholesale medicine stock and automated batch expiry alerts used to be a nightmare. Databeryl’s custom B2B inventory web app solved it completely.'],
    ['St. Vincent Junior & Senior College', 'Education (College)', 'Chhatrapati Sambhajinagar', '5.0', 'They delivered an ultra-modern web portal and mobile app for student admissions and fee automation. Smooth, fast, and extremely easy for staff and students to use.'],
    ['Vaidya Ayurvedic Care & Wellness', 'Healthcare & Pharmacy', 'Kolhapur', '4.9', 'From customer prescription uploads to automated WhatsApp order updates, Databeryl transformed our local pharmacy into a fully digital store.'],
    ['Kirloskar Tech-Logistics Pvt. Ltd.', 'B2B Manufacturing & Supply', 'PCMC, Pune', '5.0', 'Databeryl designed our B2B client portal with real-time consignment tracking and automated invoicing. The high-tech dark UI layout impressed all our corporate clients.'],
    ['UrbanRoots Retail Supermarket Chain', 'Retail', 'Chinchwad, Pune', '4.9', 'Our custom mobile shopping app built by Databeryl handles thousands of daily orders without a glitch. Their team’s technical depth in AI automation is unmatched.'],
    ['Deccan Horizon Realty & Commercial', 'Real Estate', 'Navi Mumbai', '5.0', 'The website design they crafted for our premium commercial projects is stunningly animated. Visitors instantly get a futuristic feel for our architectural brand.']
  ];

  var FORM_INDUSTRIES = ['Education / Coaching / College', 'Restaurant & Hospitality', 'Retail & Wholesale B2B', 'Pharmacy & Healthcare', 'Real Estate', 'Other / Custom'];

  /* ---------- Footer year ---------- */
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  var toggle = $('.nav-toggle'), links = $('#nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    $$('a, button', links).forEach(function (el) {
      el.addEventListener('click', function () { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
    });
  }

  /* ---------- Scroll reveal ---------- */
  if ('IntersectionObserver' in window && !reduceMotion) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el) { rio.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Stats counter ---------- */
  function runCounters() {
    var els = $$('[data-count]');
    var t0 = performance.now(), dur = reduceMotion ? 0 : 2200;
    function frame(t) {
      var p = dur ? Math.min(1, (t - t0) / dur) : 1;
      var e = 1 - Math.pow(1 - p, 3);
      els.forEach(function (el) {
        var target = parseFloat(el.dataset.count), dec = parseInt(el.dataset.decimals || '0', 10);
        el.textContent = (target * e).toFixed(dec) + (el.dataset.suffix || '');
      });
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var statsEl = $('.stats');
  if (statsEl && 'IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { runCounters(); sio.disconnect(); } });
    sio.observe(statsEl);
  } else { runCounters(); }

  /* ---------- Hero particles (react to cursor) ---------- */
  (function particles() {
    var c = $('.hero-canvas'), hero = $('.hero');
    if (!c || !c.getContext) return;
    var ctx = c.getContext('2d');
    var cols = ['#E5284B', '#F7802F', '#F59A8B', '#FFFFFF'];
    var W = 0, H = 0, pts = [], mouse = { x: -9999, y: -9999 }, visible = true, raf;
    function fit() {
      var r = c.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      var n = Math.min(W < 700 ? 50 : 110, Math.round(W * H / 12000));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45, r: Math.random() * 1.8 + .8, c: cols[i % 4] });
    }
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(c); else window.addEventListener('resize', fit);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(c);
    hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
    function step() {
      raf = requestAnimationFrame(step);
      if (!visible || document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      var i, j, a, b, d;
      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        var dx = a.x - mouse.x, dy = a.y - mouse.y, dd = Math.sqrt(dx * dx + dy * dy);
        if (dd < 140 && dd > 0) { a.vx += dx / dd * .06; a.vy += dy / dd * .06; }
        a.vx *= .985; a.vy *= .985;
        if (Math.abs(a.vx) < .08) a.vx += (Math.random() - .5) * .04;
        if (Math.abs(a.vy) < .08) a.vy += (Math.random() - .5) * .04;
        if (!reduceMotion) { a.x += a.vx; a.y += a.vy; }
        if (a.x < 0) a.x = W; if (a.x > W) a.x = 0; if (a.y < 0) a.y = H; if (a.y > H) a.y = 0;
      }
      ctx.lineWidth = 1;
      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        for (j = i + 1; j < pts.length; j++) {
          b = pts[j]; d = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
          if (d < 120) { ctx.strokeStyle = 'rgba(247,128,47,' + ((1 - d / 120) * .22) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        var md = Math.sqrt((a.x - mouse.x) * (a.x - mouse.x) + (a.y - mouse.y) * (a.y - mouse.y));
        if (md < 200) { ctx.strokeStyle = 'rgba(229,40,75,' + ((1 - md / 200) * .5) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.globalAlpha = .85; ctx.fillStyle = a.c; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
      }
    }
    step();
  })();

  /* ---------- Magnetic buttons ---------- */
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    $$('.magnetic').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = 'translate(' + Math.round((e.clientX - r.left - r.width / 2) * .25) + 'px,' + Math.round((e.clientY - r.top - r.height / 2) * .35) + 'px)';
      });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- Industries showcase ---------- */
  (function industries() {
    var pills = $('#industry-pills'), panel = $('#industry-panel');
    if (!pills || !panel) return;
    pills.innerHTML = INDUSTRIES.map(function (it, i) {
      return '<button type="button" class="pill" aria-pressed="' + (i === 0) + '" data-i="' + i + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + it.icon + '"/></svg>' + esc(it.short) + '</button>';
    }).join('');
    var dots = ['#E5284B', '#EE5538', '#F7802F'];
    function show(i) {
      var it = INDUSTRIES[i];
      $$('.pill', pills).forEach(function (p) { p.setAttribute('aria-pressed', String(+p.dataset.i === i)); });
      $('[data-ind-icon]', panel).setAttribute('d', it.icon);
      $('[data-ind-name]', panel).textContent = it.name;
      $('[data-ind-desc]', panel).textContent = it.desc;
      $('[data-ind-solutions]', panel).innerHTML = it.solutions.map(function (s) {
        return '<div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>' + esc(s) + '</div>';
      }).join('');
      $('[data-ind-flow]', panel).innerHTML = it.flow.map(function (f, k) {
        return '<li><div class="flow-rail"><div class="flow-dot" style="background:' + dots[k] + '">' + (k + 1) + '</div><div class="flow-line"></div></div><div class="flow-text"><strong>' + esc(f[0]) + '</strong><span>' + esc(f[1]) + '</span></div></li>';
      }).join('');
      panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
    }
    pills.addEventListener('click', function (e) { var b = e.target.closest('.pill'); if (b) show(+b.dataset.i); });
    show(0);
  })();

  /* ---------- Reviews marquee ---------- */
  (function reviews() {
    function initials(name) {
      return name.split(/\s+/).filter(function (w) { return /^[A-Za-z]/.test(w); }).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
    }
    function card(r, hidden) {
      return '<figure class="review glass"' + (hidden ? ' aria-hidden="true"' : '') + '>' +
        '<div class="review-top"><div class="stars" aria-label="Rated ' + r[3] + ' out of 5"><span aria-hidden="true">★★★★★</span><b>' + r[3] + '</b></div><span class="review-tag">' + esc(r[1]) + '</span></div>' +
        '<blockquote>“' + esc(r[4]) + '”</blockquote>' +
        '<figcaption><div class="avatar" aria-hidden="true">' + initials(r[0]) + '</div><div><strong>' + esc(r[0]) + '</strong><small>' + esc(r[2]) + '</small></div></figcaption></figure>';
    }
    function fill(el, list) {
      if (!el) return;
      // the list is repeated once so the loop is seamless; the copy is hidden from screen readers
      el.innerHTML = list.map(function (r) { return card(r, false); }).join('') + list.map(function (r) { return card(r, true); }).join('');
    }
    fill($('#reviews-a'), REVIEWS.slice(0, 6));
    fill($('#reviews-b'), REVIEWS.slice(6));
  })();

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    $('.toast-text', t).textContent = msg;
    t.hidden = false; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 4500);
  }

  /* ---------- Google Form submission ---------- */
  function formConfigured() {
    var e = CONFIG.entries || {};
    return !!CONFIG.googleFormId && Object.keys(e).length === 7 && Object.keys(e).every(function (k) { return /^entry\.\d+$/.test(e[k]) && e[k] !== 'entry.0000000000'; });
  }
  function submitToGoogleForm(enquiry) {
    if (!formConfigured()) return Promise.reject(new Error('Google Form is not configured yet (see js/config.js).'));
    var body = new URLSearchParams();
    Object.keys(CONFIG.entries).forEach(function (k) { body.append(CONFIG.entries[k], enquiry[k] || ''); });
    // Google Forms doesn't let other sites read its reply, so "no-cors" is used.
    // The submission still goes through; we just can't see Google's response.
    return fetch('https://docs.google.com/forms/d/e/' + CONFIG.googleFormId + '/formResponse', {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString()
    });
  }

  /* ---------- Multi-step enquiry form ---------- */
  var tpl = $('#enquiry-template');
  function mountForm(host) {
    if (!tpl || !host) return;
    host.appendChild(tpl.content.cloneNode(true));
    var root = $('.eq', host);
    var state = { step: 1, industry: '', services: [] };
    var titles = ['Your industry', 'Services needed', 'Your details'];
    var pillBox = $('[data-industries]', root);
    pillBox.innerHTML = FORM_INDUSTRIES.map(function (l) { return '<button type="button" class="eq-pill" aria-pressed="false">' + esc(l) + '</button>'; }).join('');

    function go(step) {
      state.step = step;
      $$('[data-step]', root).forEach(function (s) { s.hidden = +s.dataset.step !== step; });
      $('[data-title]', root).textContent = titles[step - 1];
      $('[data-step-num]', root).textContent = step;
      $$('.eq-bars span', root).forEach(function (b, i) { b.classList.toggle('on', i < step); });
      var first = $('[data-step="' + step + '"] input, [data-step="' + step + '"] button', root);
      if (first && root.contains(document.activeElement)) first.focus();
    }
    function sync() {
      $('[data-step="1"] [data-next]', root).disabled = !state.industry;
      $('[data-step="2"] [data-next]', root).disabled = state.services.length === 0;
    }

    pillBox.addEventListener('click', function (e) {
      var b = e.target.closest('.eq-pill'); if (!b) return;
      state.industry = b.textContent;
      $$('.eq-pill', pillBox).forEach(function (p) { p.setAttribute('aria-pressed', String(p === b)); });
      sync();
    });
    $$('.eq-checks input', root).forEach(function (cb) {
      cb.addEventListener('change', function () {
        state.services = $$('.eq-checks input', root).filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
        sync();
      });
    });
    $$('[data-next]', root).forEach(function (b) { b.addEventListener('click', function () { go(Math.min(3, state.step + 1)); }); });
    $$('[data-back]', root).forEach(function (b) { b.addEventListener('click', function () { go(Math.max(1, state.step - 1)); }); });

    var form = $('form', root), err = $('[data-error]', root), submitBtn = $('[data-submit]', root);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.hidden = true;
      var bad = $$('input', form).filter(function (i) { var ok = i.checkValidity() && i.value.trim() !== '' && (i.name !== 'phone' || i.value.replace(/\D/g, '').length >= 10); i.classList.toggle('invalid', !ok); return !ok; });
      if (bad.length) { err.textContent = 'Please fill in all required fields with valid details.'; err.hidden = false; bad[0].focus(); return; }
      var f = new FormData(form);
      var enquiry = {
        industry: state.industry,
        services: state.services.join(', '),
        name: String(f.get('name')).trim(),
        business: String(f.get('business')).trim(),
        email: String(f.get('email')).trim(),
        phone: String(f.get('phone')).trim(),
        overview: String(f.get('overview') || '').trim()
      };
      submitBtn.disabled = true; submitBtn.textContent = 'Sending…';
      submitToGoogleForm(enquiry).then(function () {
        $('[data-first-name]', root).textContent = enquiry.name.split(' ')[0];
        $('[data-sum-services]', root).textContent = enquiry.services;
        $('[data-sum-industry]', root).textContent = enquiry.industry;
        $('.eq-body', root).hidden = true;
        $('.eq-done', root).hidden = false;
        toast('Enquiry submitted successfully!');
      }).catch(function (ex) {
        console.error(ex);
        err.textContent = 'Sorry, we could not send your enquiry. Please call ' + (CONFIG.contact && CONFIG.contact.phone || '') + ' or email ' + (CONFIG.contact && CONFIG.contact.email || '') + '.';
        err.hidden = false;
      }).then(function () { submitBtn.disabled = false; submitBtn.textContent = 'Submit enquiry'; });
    });

    $('[data-restart]', root).addEventListener('click', function () {
      form.reset(); state.industry = ''; state.services = [];
      $$('.eq-pill', pillBox).forEach(function (p) { p.setAttribute('aria-pressed', 'false'); });
      $$('.eq-checks input', root).forEach(function (cb) { cb.checked = false; });
      $$('input', form).forEach(function (i) { i.classList.remove('invalid'); });
      $('.eq-done', root).hidden = true; $('.eq-body', root).hidden = false;
      sync(); go(1);
    });
    sync(); go(1);
  }
  $$('[data-form-mount]').forEach(mountForm);

  /* ---------- Modal ---------- */
  var modal = $('#modal'), lastFocus = null;
  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false; document.body.classList.add('modal-open');
    var f = $('.eq-pill, button', $('.modal-box', modal)); if (f) f.focus();
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true; document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-open-modal]').forEach(function (b) { b.addEventListener('click', openModal); });
  $$('[data-close-modal]').forEach(function (b) { b.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab' && modal && !modal.hidden) {
      var f = $$('button:not([disabled]), input, textarea, a[href]', modal).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  if (!formConfigured()) console.warn('[Databeryl] Enquiry form not connected yet: add your Google Form entry codes in js/config.js');
})();
