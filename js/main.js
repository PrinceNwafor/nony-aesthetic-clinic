/* ==========================================================================
   NONY AESTHETIC CLINIC — MAIN JS
   ==========================================================================
   ▸ EDIT ME: set the clinic's WhatsApp number in international format,
     digits only (country code + number, no “+”, spaces or zeros-prefix).
     Nigeria example: 0803 000 0000  ->  2348030000000
   ========================================================================== */
const WHATSAPP_NUMBER = '2348000000000';        // <-- replace before launch
const CLINIC_NAME = 'Nony Aesthetic Clinic';

(function () {
  'use strict';

  const waLink = (msg) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Generic WhatsApp buttons ---------- */
  const genericMsg =
    `Hello ${CLINIC_NAME}! 👋 I saw your website and I'd like to ask about your skincare treatments / book an appointment.`;
  ['hero-wa', 'product-wa', 'final-wa', 'footer-wa', 'wa-float'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute('href', waLink(
      id === 'product-wa'
        ? `Hello ${CLINIC_NAME}! I'd like to ask about the skincare products you recommend and home-care for my skin type.`
        : genericMsg
    ));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  /* ---------- Navigation: scroll state + mobile menu ---------- */
  const nav = document.querySelector('.nav');
  const menuBtn = document.getElementById('menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavClose = document.getElementById('mobile-nav-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link, .mobile-nav__cta');

  if (nav) {
    const onScroll = () => nav.classList.toggle('nav--scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  const openMenu = () => { mobileNav.classList.add('mobile-nav--open'); document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { mobileNav.classList.remove('mobile-nav--open'); document.body.style.overflow = ''; };
  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMenu);
  mobileLinks.forEach((l) => l.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('reveal--visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('reveal--visible'));
  }

  /* ---------- Smooth-scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href.length < 2 || href === '#wa-chat') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Accordion (FAQ) ---------- */
  document.querySelectorAll('.accordion__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion__item');
      const panel = item.querySelector('.accordion__panel');
      const isOpen = item.classList.contains('accordion--open');
      document.querySelectorAll('.accordion__item').forEach((i) => {
        i.classList.remove('accordion--open');
        const p = i.querySelector('.accordion__panel');
        if (p) p.style.maxHeight = '0';
      });
      if (!isOpen) { item.classList.add('accordion--open'); panel.style.maxHeight = panel.scrollHeight + 'px'; }
    });
  });

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.stat__num[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const cObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        const dur = 1700;
        const tick = (t) => {
          const p = Math.min((t - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(target * eased).toLocaleString() + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => cObs.observe(el));
  }

  /* ---------- Gallery reels: tap to play / pause (one at a time) ---------- */
  document.querySelectorAll('.reel').forEach((reel) => {
    const video = reel.querySelector('video');
    const playBtn = reel.querySelector('.reel__play');
    if (!video || !playBtn) return;
    playBtn.addEventListener('click', () => {
      const playing = !video.paused && !video.ended;
      // pause every other reel
      document.querySelectorAll('.reel video').forEach((v) => {
        if (v !== video) { v.pause(); v.closest('.reel').classList.remove('playing'); }
      });
      if (playing) { video.pause(); reel.classList.remove('playing'); }
      else { video.muted = false; video.play().catch(() => { video.muted = true; video.play(); }); reel.classList.add('playing'); }
    });
    video.addEventListener('ended', () => reel.classList.remove('playing'));
  });

  /* ---------- Treatment "Book" shortcuts → preselect + scroll ---------- */
  document.querySelectorAll('[data-pick]').forEach((a) => {
    a.addEventListener('click', () => {
      const name = a.dataset.pick.replace(/&amp;/g, '&');
      window.__prefillService = name;
      const tile = document.querySelector(`.option-tile[data-group="service"][data-value="${a.dataset.pick}"]`);
      if (tile) tile.click();
    });
  });

  /* ---------- Booking engine (→ WhatsApp handoff) ---------- */
  const booking = document.getElementById('booking');
  if (booking) initBooking(booking);

  function initBooking(root) {
    const panels = Array.from(root.querySelectorAll('.booking__panel'));
    const steps = Array.from(root.querySelectorAll('.booking__step'));
    const success = root.querySelector('.booking__success');
    const stepperWrap = root.querySelector('.booking__steps');
    const bodyWrap = root.querySelector('.booking__body');
    let current = 0;
    const state = { service: null, date: null, time: null, name: '', phone: '', notes: '', newPatient: null };

    /* Date scroller — next ~12 open days (skip Sundays) */
    const dateScroller = root.querySelector('.date-scroller');
    if (dateScroller) {
      const dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const base = new Date();
      let added = 0, offset = 1;
      while (added < 12) {
        const d = new Date(base); d.setDate(base.getDate() + offset); offset++;
        if (d.getDay() === 0) continue;
        const pill = document.createElement('button');
        pill.type = 'button'; pill.className = 'date-pill';
        pill.dataset.date = `${dow[d.getDay()]}, ${mon[d.getMonth()]} ${d.getDate()}`;
        pill.innerHTML = `<div class="date-pill__dow">${dow[d.getDay()]}</div><div class="date-pill__day">${d.getDate()}</div><div class="date-pill__mon">${mon[d.getMonth()]}</div>`;
        pill.addEventListener('click', () => {
          dateScroller.querySelectorAll('.date-pill').forEach((p) => p.classList.remove('date-pill--selected'));
          pill.classList.add('date-pill--selected');
          state.date = pill.dataset.date;
          revealTimes(); validate();
        });
        dateScroller.appendChild(pill);
        added++;
      }
    }

    const timeGrid = root.querySelector('.time-grid');
    const timeWrap = root.querySelector('[data-time-wrap]');
    function revealTimes() {
      if (timeWrap) timeWrap.style.display = 'block';
      if (timeGrid) timeGrid.querySelectorAll('.time-slot--selected').forEach((s) => s.classList.remove('time-slot--selected'));
      state.time = null;
    }
    if (timeGrid) {
      timeGrid.querySelectorAll('.time-slot').forEach((slot) => {
        if (slot.classList.contains('time-slot--unavailable')) return;
        slot.addEventListener('click', () => {
          timeGrid.querySelectorAll('.time-slot').forEach((s) => s.classList.remove('time-slot--selected'));
          slot.classList.add('time-slot--selected');
          state.time = slot.textContent.trim(); validate();
        });
      });
    }

    /* Service tiles */
    root.querySelectorAll('.option-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        root.querySelectorAll('.option-tile[data-group="service"]').forEach((t) => t.classList.remove('option-tile--selected'));
        tile.classList.add('option-tile--selected');
        state.service = tile.dataset.value.replace(/&amp;/g, '&');
        validate();
      });
    });

    /* Detail inputs */
    const fName = root.querySelector('#bk-name');
    const fPhone = root.querySelector('#bk-phone');
    const fNotes = root.querySelector('#bk-notes');
    [fName, fPhone, fNotes].forEach((f) => f && f.addEventListener('input', () => {
      state.name = fName.value.trim(); state.phone = fPhone.value.trim(); state.notes = fNotes.value.trim(); validate();
    }));
    root.querySelectorAll('input[name="bk-newpatient"]').forEach((r) =>
      r.addEventListener('change', () => { state.newPatient = r.value; validate(); }));

    /* Nav buttons */
    root.querySelectorAll('[data-booking-next]').forEach((b) => b.addEventListener('click', () => goTo(current + 1)));
    root.querySelectorAll('[data-booking-prev]').forEach((b) => b.addEventListener('click', () => goTo(current - 1)));

    const confirmBtn = root.querySelector('[data-booking-confirm]');
    if (confirmBtn) confirmBtn.addEventListener('click', () => {
      if (!validate()) return;
      const lines = [
        `Hello ${CLINIC_NAME}! I'd like to book an appointment.`,
        '',
        `• Treatment: ${state.service}`,
        `• Preferred date: ${state.date}`,
        `• Preferred time: ${state.time}`,
        `• Name: ${state.name}`,
        `• Phone: ${state.phone}`,
        `• Client: ${state.newPatient}`,
      ];
      if (state.notes) lines.push(`• Notes: ${state.notes}`);
      lines.push('', 'Please confirm my slot. Thank you!');
      const url = waLink(lines.join('\n'));

      const fallback = document.getElementById('wa-fallback');
      if (fallback) fallback.setAttribute('href', url);

      // show success state
      if (stepperWrap) stepperWrap.style.display = 'none';
      if (bodyWrap) bodyWrap.style.display = 'none';
      if (success) success.classList.add('booking__success--active');
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // open WhatsApp
      window.open(url, '_blank', 'noopener');
    });

    function goTo(i) {
      if (i < 0 || i >= panels.length) return;
      if (i > current && !validate()) return;
      current = i;
      panels.forEach((p, idx) => p.classList.toggle('booking__panel--active', idx === current));
      steps.forEach((s, idx) => {
        s.classList.toggle('booking__step--active', idx === current);
        s.classList.toggle('booking__step--done', idx < current);
      });
      if (current === panels.length - 1) renderSummary();
      validate();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function validate() {
      let ok = true;
      switch (current) {
        case 0: ok = !!state.service; break;
        case 1: ok = !!state.date && !!state.time; break;
        case 2: ok = !!(state.name && state.phone && state.newPatient); break;
        default: ok = true;
      }
      const advance = panels[current] && panels[current].querySelector('[data-booking-next],[data-booking-confirm]');
      if (advance) {
        advance.disabled = !ok;
        advance.style.opacity = ok ? '1' : '0.5';
        advance.style.cursor = ok ? 'pointer' : 'not-allowed';
      }
      return ok;
    }

    function renderSummary() {
      const map = {
        '[data-sum-service]': state.service || '—',
        '[data-sum-date]': state.date || '—',
        '[data-sum-time]': state.time || '—',
        '[data-sum-name]': state.name || '—',
        '[data-sum-phone]': state.phone || '—',
        '[data-sum-patient]': state.newPatient || '—',
      };
      Object.entries(map).forEach(([sel, val]) => root.querySelectorAll(sel).forEach((el) => (el.textContent = val)));
    }

    validate();
  }
})();
