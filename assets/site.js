/* =============================================================================
   CHENGLIN PUA - SITE SCRIPT (progressive enhancement; no libraries, no build)
   Every page works without this file: all text, links and photos are plain HTML.

   WHAT IT DOES
   1 Mobile menu    2 Footer year       3 Gallery filter buttons
   4 Image viewer (click a photo: prev/next, arrow keys, swipe on phones)
   5 Scroll polish: header shadow, progress bar, back-to-top button, fade-in
   6 Legacy gallery/viewer.html?src=... links
   ============================================================================= */
(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Mobile menu ---------------------------------------------------------- */
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (menu && nav) {
    const closeMenu = () => { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); };
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menu.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('click', event => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menu.focus(); }
    });
    document.documentElement.classList.add('js');
  }

  /* 2. Footer year ---------------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* 3. Gallery filter buttons ----------------------------------------------- */
  const filters = document.querySelector('.filter-bar');
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      const category = button.dataset.filter;
      filters.querySelectorAll('button').forEach(el => el.setAttribute('aria-pressed', String(el === button)));
      document.querySelectorAll('[data-category]').forEach(el => { el.hidden = category !== 'all' && el.dataset.category !== category; });
      document.querySelector('[data-filter-status]').textContent = `Showing ${button.textContent.toLowerCase()}.`;
    });
  }

  /* 4. Image viewer --------------------------------------------------------- */
  const dialog = document.querySelector('.lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    const img = dialog.querySelector('img');
    const caption = dialog.querySelector('[data-caption]');
    const original = dialog.querySelector('[data-original]');
    const closeButton = dialog.querySelector('[data-close]');
    let items = [];
    let index = 0;
    let lastFocus;

    // Previous / next controls are added here, so the HTML stays simple.
    const controls = document.createElement('div');
    controls.className = 'lightbox-nav';
    controls.innerHTML = '<button type="button" data-prev aria-label="Previous image">&#8249;</button>' +
      '<span class="lightbox-count" aria-live="polite"></span>' +
      '<button type="button" data-next aria-label="Next image">&#8250;</button>';
    closeButton.before(controls);
    const count = controls.querySelector('.lightbox-count');

    const show = i => {
      index = (i + items.length) % items.length;
      const link = items[index];
      img.src = link.href;
      img.alt = link.querySelector('img')?.alt || '';
      caption.textContent = img.alt;
      caption.hidden = link.dataset.showCaption === 'false';
      original.href = link.href;
      count.textContent = `${index + 1} / ${items.length}`;
      controls.hidden = items.length < 2;
    };

    document.addEventListener('click', event => {
      const link = event.target.closest('a[data-lightbox]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      lastFocus = link;
      items = [...document.querySelectorAll('a[data-lightbox]')].filter(a => !a.closest('[hidden]'));
      show(Math.max(items.indexOf(link), 0));
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      closeButton.focus();
    });
    controls.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
    controls.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { document.body.style.overflow = ''; lastFocus?.focus(); });
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
    });
    // Swipe left/right on touch screens.
    let touchX = null;
    dialog.addEventListener('touchstart', event => { touchX = event.touches.length === 1 ? event.touches[0].clientX : null; }, { passive: true });
    dialog.addEventListener('touchend', event => {
      if (touchX === null) return;
      const dx = event.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 60) show(index + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* 5. Scroll polish -------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  const toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '&#8593;';
  document.body.append(bar, toTop);
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      toTop.classList.toggle('is-visible', y > 700);
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  // Gentle fade-in for headings and cards (photos are not delayed). Skipped for reduced motion.
  if ('IntersectionObserver' in window && !reduceMotion) {
    const FADE = '.section-heading, .research-card, .split-grid > .article-card, .article-list .article-card, .video-card, .project-heading, .about-grid > div, .contact-band';
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        observer.unobserve(el);
        el.classList.add('is-visible');
        // Remove helper classes afterwards so hover effects behave normally.
        setTimeout(() => { el.classList.remove('reveal', 'is-visible'); el.style.transitionDelay = ''; }, 900);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll(FADE).forEach(el => {
      const index = [...el.parentElement.children].filter(child => child.matches(FADE)).indexOf(el);
      if (index > 0) el.style.transitionDelay = `${(index % 3) * 70}ms`;
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  /* 6. Legacy viewer: keeps old gallery/viewer.html?src=... links working ---- */
  // Only images from this site's media/ folder are accepted.
  const viewer = document.querySelector('#legacy-viewer');
  if (viewer) {
    const params = new URLSearchParams(location.search);
    const source = params.get('src');
    const base = new URL('../', location.href);
    const message = viewer.querySelector('[data-viewer-message]');
    if (source) {
      try {
        const url = new URL(source, location.href);
        const path = decodeURIComponent(url.pathname);
        if (url.origin !== base.origin || !path.startsWith(base.pathname + 'media/') || !/\.(png|jpe?g|webp)$/i.test(path) || url.search || url.hash) throw new Error('Invalid image');
        const title = params.get('title') || path.split('/').pop().replace(/[_-]/g, ' ');
        const image = viewer.querySelector('[data-viewer-image]');
        image.alt = title; image.src = url.href; image.hidden = false;
        message.textContent = title;
        document.title = `${title} | Chenglin Pua Gallery`;
        for (const selector of ['[data-viewer-original]', '[data-viewer-download]']) {
          const link = viewer.querySelector(selector); link.href = url.href; link.hidden = false;
        }
        image.addEventListener('error', () => { image.hidden = true; message.textContent = 'This image could not be loaded. Please return to the gallery.'; });
      } catch {
        message.textContent = 'Please select an image from this website’s gallery.';
      }
    }
  }
})();
