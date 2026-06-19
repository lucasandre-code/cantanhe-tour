/* ============================================================
   CANTANHÊDE TOUR — script.js
   ============================================================ */

/* ── Variáveis configuráveis ── */
const GOOGLE_SHEETS_WEBAPP_URL = 'COLE_AQUI_A_URL_DO_GOOGLE_APPS_SCRIPT';
const N8N_WEBHOOK_URL          = 'COLE_AQUI_A_URL_DO_WEBHOOK_N8N';
const WHATSAPP_URL             = 'https://wa.me/5598XXXXXXXXX?text=Ol%C3%A1!%20Tenho%20interesse%20em%20conhecer%20os%20Len%C3%A7%C3%B3is%20Maranhenses%20com%20a%20Cantanh%C3%AAde%20Tour.';

/* ── Wiring WhatsApp links ── */
(function wireWhatsApp() {
  const ids = ['nav-whatsapp', 'cta-whatsapp', 'footer-whatsapp', 'modal-whatsapp'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = WHATSAPP_URL;
  });
})();

/* ── Nav: scroll behavior + mobile toggle ── */
(function initNav() {
  const nav    = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const mobile = document.getElementById('nav-mobile');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  toggle.addEventListener('click', () => {
    mobile.classList.toggle('open');
  });

  mobile.querySelectorAll('.nav__mobile-link').forEach(link => {
    link.addEventListener('click', () => mobile.classList.remove('open'));
  });
})();

/* ── Scroll-reveal with IntersectionObserver ── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
})();

/* ── Lightbox ── */
(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lightbox-img');
  const lbCap    = document.getElementById('lightbox-caption');
  const lbClose  = document.getElementById('lightbox-close');
  const lbPrev   = document.getElementById('lightbox-prev');
  const lbNext   = document.getElementById('lightbox-next');

  const items = Array.from(document.querySelectorAll('.galeria__item'));
  let current = 0;

  function open(idx) {
    current = idx;
    const item = items[idx];
    lbImg.src = item.dataset.src;
    lbImg.alt = item.dataset.caption || '';
    lbCap.textContent = item.dataset.caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  function prev() { open((current - 1 + items.length) % items.length); }
  function next() { open((current + 1) % items.length); }

  items.forEach((item, idx) => item.addEventListener('click', () => open(idx)));
  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', prev);
  lbNext.addEventListener('click', next);

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });
})();

/* ── FAQ Accordion ── */
(function initFAQ() {
  document.querySelectorAll('.faq__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item     = btn.closest('.faq__item');
      const isOpen   = item.classList.contains('open');

      document.querySelectorAll('.faq__item.open').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ── Modal ── */
(function initModal() {
  const modal    = document.getElementById('modal-success');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');

  window.openModal = function () {
    modal.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function closeModal() {
    modal.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
})();

/* ── Form phone mask ── */
(function initPhoneMask() {
  document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (v.length >= 7) {
        v = v.length === 11
          ? `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`
          : `(${v.slice(0,2)}) ${v.slice(2,6)}-${v.slice(6)}`;
      } else if (v.length >= 3) {
        v = `(${v.slice(0,2)}) ${v.slice(2)}`;
      } else if (v.length > 0) {
        v = `(${v}`;
      }
      e.target.value = v;
    });
  });
})();

/* ── Form submission ── */
(function initForms() {
  document.querySelectorAll('form.form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn       = form.querySelector('button[type="submit"]');
      const btnText   = btn.querySelector('.btn__text');
      const btnLoad   = btn.querySelector('.btn__loading');
      const origem    = form.dataset.origem || 'Landing Page Cantanhêde Tour';

      btn.disabled = true;
      btnText.hidden = true;
      btnLoad.hidden = false;

      const data = {
        nome:         form.querySelector('[name="nome"]').value.trim(),
        telefone:     form.querySelector('[name="telefone"]').value.trim(),
        pessoas:      form.querySelector('[name="pessoas"]').value,
        data_viagem:  form.querySelector('[name="data_viagem"]').value,
        origem:       'Landing Page Cantanhêde Tour',
        timestamp:    new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
      };

      const payload = JSON.stringify(data);

      /* 1. Google Sheets */
      const sheetsPromise = (GOOGLE_SHEETS_WEBAPP_URL && !GOOGLE_SHEETS_WEBAPP_URL.startsWith('COLE'))
        ? fetch(GOOGLE_SHEETS_WEBAPP_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload,
            mode: 'no-cors',
          }).catch(() => {})
        : Promise.resolve();

      /* 2. n8n Webhook */
      const n8nPromise = (N8N_WEBHOOK_URL && !N8N_WEBHOOK_URL.startsWith('COLE'))
        ? fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload,
          }).catch(() => {})
        : Promise.resolve();

      await Promise.allSettled([sheetsPromise, n8nPromise]);

      /* Reset form */
      form.reset();
      btn.disabled = false;
      btnText.hidden = false;
      btnLoad.hidden = true;

      /* Open success modal */
      if (window.openModal) window.openModal();
    });
  });
})();

/* ── Smooth scroll for anchor links ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ── Set min date for date inputs ── */
(function initDateMin() {
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = today;
  });
})();
