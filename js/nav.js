/* nav.js — loads navbar and sets active link */
(function () {
  'use strict';

  /* ── 1. Inject navbar HTML ── */
  fetch('../navbar.html')
    .then(function (r) { return r.text(); })
    .then(function (html) {
      document.getElementById('nav').innerHTML = html;
      setActive();
      initScroll();
      initToggle();
    })
    .catch(function () {
      /* silently fail — page still works without navbar */
    });

  /* ── 2. Highlight current page link ── */
  function setActive() {
    var page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.menu nav ul li a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('/').pop();
      if (href === page) a.classList.add('active');
    });
  }

  /* ── 3. Scrolled class on navbar ── */
  function initScroll() {
    var menu = document.getElementById('the-menu');
    if (!menu) return;
    window.addEventListener('scroll', function () {
      menu.classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });
  }

  /* ── 4. Hamburger toggle (mobile) ── */
  function initToggle() {
    var menu   = document.getElementById('the-menu');
    var toggle = document.getElementById('navToggle');
    var links  = document.querySelectorAll('.menu nav ul li a');

    if (!menu || !toggle) return;

    /* open / close drawer */
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      /* lock body scroll while drawer is open */
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* close drawer when any nav link is tapped */
    links.forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });

    /* close drawer when tapping outside (overlay click) */
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('open') &&
          !menu.contains(e.target)) {
        closeDrawer();
      }
    });

    /* close drawer on Escape key */
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') &&
          menu.classList.contains('open')) {
        closeDrawer();
        toggle.focus(); /* return focus to button for a11y */
      }
    });

    function closeDrawer() {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

})();