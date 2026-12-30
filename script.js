/**
 * Roll.icious - Interactions
 * - Sticky header style on scroll
 * - Mobile navigation toggle
 * - Smooth in-page scrolling with header offset
 * - Scroll reveal animations
 */
(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));

  function getHeaderOffset() {
    if (!header) return 0;
    return header.offsetHeight + 20;
  }

  /* ---------- Header scroll state ---------- */
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('load', updateHeader);
  updateHeader();

  /* ---------- Mobile menu ---------- */
  function openMenu() {
    if (!menu || !toggle) return;
    menu.classList.add('open');
    toggle.classList.add('active');
    header.classList.add('menu-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Tutup menu');
    document.body.classList.add('nav-open');
  }

  function closeMenu() {
    if (!menu || !toggle) return;
    menu.classList.remove('open');
    toggle.classList.remove('active');
    header.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');
    document.body.classList.remove('nav-open');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var isOpen = menu && menu.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  // Close menu when clicking outside
  document.addEventListener('click', function (e) {
    if (!menu || !toggle) return;
    var isOpen = menu.classList.contains('open');
    if (!isOpen) return;
    if (header && header.contains(e.target)) return;
    closeMenu();
  });

  // Close menu on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMenu();
      if (toggle) toggle.focus();
    }
  });

  // Reset menu state when resizing to desktop
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    }, 100);
  });

  /* ---------- Smooth scroll with offset ---------- */
  function smoothScrollTo(target) {
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: Math.max(top, 0),
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      smoothScrollTo(target);
      // Update hash without jump
      history.pushState(null, '', href);
    });
  });

  // Also handle other in-page anchors (hero buttons, scroll hint, footer brand/links)
  document.addEventListener('click', function (e) {
    var anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    // navLinks already handled
    if (anchor.classList.contains('nav-link')) return;
    var href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    var target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    smoothScrollTo(target);
    history.pushState(null, '', href);
  });

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var selectors = [
      '.feature-card',
      '.product-card',
      '.section-head',
      '.menu-note',
      '.cta-banner-content',
      '.footer-brand-col',
      '.footer-nav-col',
      '.footer-contact-col'
    ];
    var elements = Array.prototype.slice.call(document.querySelectorAll(selectors.join(', ')));

    // Don't reveal elements already in view on top of page awkwardly; small delay for hero
    elements.forEach(function (el) {
      el.classList.add('reveal');
    });

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(function (el) { observer.observe(el); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }

})();
