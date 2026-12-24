/* ============================================================
   PUPS 'N' CUTS — Main JavaScript
   ============================================================ */

'use strict';

// ========================
// STICKY HEADER
// ========================
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const onScroll = () => siteHeader.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ========================
// ACTIVE NAV LINK
// ========================
const currentFile = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.main-nav a').forEach(link => {
  if (link.getAttribute('href') === currentFile) link.classList.add('active');
});

// ========================
// MOBILE NAV
// ========================
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

// ========================
// BOOKING MODAL
// ========================
const modalBackdrop = document.getElementById('bookingModal');

function openBookingModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  // Close any open mobile nav first
  if (mobileNav) mobileNav.classList.remove('is-open');
  if (hamburger) hamburger.classList.remove('is-open');
}

function closeBookingModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove('is-open');
  document.body.style.overflow = '';
}

// Open from any .book-now-btn
document.querySelectorAll('.book-now-btn').forEach(btn => {
  btn.addEventListener('click', openBookingModal);
});

// Close button
const modalCloseBtn = document.getElementById('modalCloseBtn');
if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeBookingModal);

// Click backdrop to close
if (modalBackdrop) {
  modalBackdrop.addEventListener('click', e => {
    if (e.target === modalBackdrop) closeBookingModal();
  });
}

// Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeBookingModal();
});

// ========================
// REVIEWS CAROUSEL
// ========================
(function initReviews() {
  const outer  = document.querySelector('.reviews-outer');
  const track  = document.querySelector('.reviews-track');
  const dotsEl = document.querySelector('.rev-dots');
  const prevBtn = document.querySelector('.rev-btn.prev');
  const nextBtn = document.querySelector('.rev-btn.next');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.review-card'));
  if (!cards.length) return;

  let current = 0;
  let timer;

  function perView() {
    const w = window.innerWidth;
    if (w < 600) return 1;
    if (w < 900) return 2;
    return 3;
  }

  function maxIdx() { return Math.max(0, cards.length - perView()); }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, maxIdx()));
    const cardW = cards[0].offsetWidth + 20; // gap = 20px
    track.style.transform = `translateX(-${current * cardW}px)`;
    document.querySelectorAll('.rev-dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function buildDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = '';
    const total = maxIdx() + 1;
    for (let i = 0; i < total; i++) {
      const btn = document.createElement('button');
      btn.className = 'rev-dot' + (i === 0 ? ' active' : '');
      btn.setAttribute('aria-label', `Review ${i + 1}`);
      btn.addEventListener('click', () => { goTo(i); resetTimer(); });
      dotsEl.appendChild(btn);
    }
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current >= maxIdx() ? 0 : current + 1), 5000);
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });

  // Touch swipe
  let sx = 0;
  track.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = sx - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 44) { goTo(dx > 0 ? current + 1 : current - 1); resetTimer(); }
  }, { passive: true });

  // Pause on hover
  if (outer) {
    outer.addEventListener('mouseenter', () => clearInterval(timer));
    outer.addEventListener('mouseleave', resetTimer);
  }

  buildDots();
  resetTimer();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { buildDots(); goTo(0); }, 200);
  }, { passive: true });
})();

// ========================
// FAQ ACCORDION
// ========================
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('is-open');

    // Close others
    document.querySelectorAll('.faq-item.is-open').forEach(el => el.classList.remove('is-open'));

    // Toggle this one
    if (!isOpen) item.classList.add('is-open');
  });
});

// ========================
// SCROLL FADE-IN
// ========================
(function initFadeUp() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in-view'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
})();

// ========================
// GALLERY LIGHTBOX
// ========================
(function initLightbox() {
  const items = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbClose = document.getElementById('lightboxClose');
  if (!items.length || !lightbox || !lbImg) return;

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt || 'Gallery photo';
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });
})();

// ========================
// CONTACT FORM
// ========================
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  const error = document.getElementById('formError');
  const button = form.querySelector('[type="submit"]');

  function showError(message) {
    error.textContent = message;
    error.hidden = false;
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    error.hidden = true;
    button.disabled = true;
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form) });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error('not sent');
      form.style.display = 'none';
      if (success) success.style.display = 'block';
    } catch (err) {
      showError('Sorry, your message did not send. Please call us at (813) 415-3122.');
    } finally {
      button.disabled = false;
    }
  });
})();

// ========================
// SMOOTH ANCHOR SCROLL
// ========================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const id = this.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ========================
// BOOKING LINKS (set in site-config.js)
// ========================
(function initBookingLinks() {
  const links = (window.SITE_CONFIG && window.SITE_CONFIG.booking) || {};
  document.querySelectorAll('[data-book]').forEach(a => {
    const url = links[a.dataset.book];
    if (url) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      const note = a.querySelector('.bo-text span');
      if (note) note.textContent = 'Call (813) 415-3122';
      else a.textContent = 'Call to Book';
    }
  });
})();
