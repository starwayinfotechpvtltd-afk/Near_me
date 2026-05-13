/* ═══════════════════════════════════════════════════
   INTERIORGROWTH — main.js
   Pure vanilla JS, no dependencies. WordPress-ready.
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── Navbar scroll shadow ── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.classList.add('navbar--scrolled');
      } else {
        navbar.classList.remove('navbar--scrolled');
      }
    }, { passive: true });
  }

  /* ── Hamburger / mobile menu ── */
  const hamburger = document.getElementById('hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');

      // Create or toggle mobile nav
      let mobileNav = document.getElementById('mobileNav');
      if (!mobileNav) {
        const navLinks = document.getElementById('navLinks');
        if (!navLinks) return;

        mobileNav = document.createElement('div');
        mobileNav.id = 'mobileNav';
        mobileNav.className = 'navbar__mobile';

        // Clone all nav links
        const links = navLinks.querySelectorAll('.nav-link');
        links.forEach(function (link) {
          const a = link.cloneNode(true);
          mobileNav.appendChild(a);
        });

        // CTA button
        const ctaBtn = document.createElement('a');
        ctaBtn.href = '#contact';
        ctaBtn.className = 'btn btn--gold';
        ctaBtn.style.marginTop = '6px';
        ctaBtn.textContent = '📞 Book Free Strategy Call';
        mobileNav.appendChild(ctaBtn);

        navbar.appendChild(mobileNav);
      }

      mobileNav.classList.toggle('open');
    });
  }

  /* ── Scroll reveal ── */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: show all immediately
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ── Portfolio filter ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length && portfolioItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter');

        // Active state
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        // Show/hide items
        portfolioItems.forEach(function (item) {
          const cat = item.getAttribute('data-category');
          if (filter === 'All Projects' || cat === filter) {
            item.classList.remove('hidden');
            item.style.animation = 'none';
            void item.offsetWidth; // reflow
            item.style.animation = '';
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  /* ── Audit form submit ── */
  const auditForm = document.getElementById('auditForm');
  const formSuccess = document.getElementById('formSuccess');

  if (auditForm && formSuccess) {
    auditForm.addEventListener('submit', function (e) {
      e.preventDefault();
      auditForm.style.display = 'none';
      formSuccess.style.display = 'flex';
      formSuccess.style.flexDirection = 'column';
      formSuccess.style.alignItems = 'center';
      formSuccess.style.textAlign = 'center';
      formSuccess.style.padding = '40px 20px';
    });
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = navbar ? navbar.offsetHeight + 16 : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length && navLinks.length) {
    const activateNav = function () {
      let current = '';
      sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(function (link) {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.includes('#' + current) && current) {
          link.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', activateNav, { passive: true });
  }

});


/* ── Before / After compare slider ── */
(function () {
  const slider   = document.getElementById('compareSlider');
  if (!slider) return;

  const after    = slider.querySelector('.compare-slider__after');
  const divider  = slider.querySelector('.compare-slider__divider');
  let dragging   = false;

  function setPosition(clientX) {
    const rect     = slider.getBoundingClientRect();
    let pct        = ((clientX - rect.left) / rect.width) * 100;
    pct            = Math.max(2, Math.min(98, pct));
    after.style.clipPath          = `inset(0 0 0 ${pct}%)`;
    divider.style.left            = `${pct}%`;
  }

  /* Default start at 50 % */
  setPosition(slider.getBoundingClientRect().left + slider.offsetWidth / 2);

  /* Mouse */
  slider.addEventListener('mousedown',  ()     => { dragging = true; });
  window.addEventListener('mouseup',    ()     => { dragging = false; });
  window.addEventListener('mousemove',  e      => { if (dragging) requestAnimationFrame(() => setPosition(e.clientX)); });

  /* Touch */
  slider.addEventListener('touchstart', ()     => { dragging = true; },  { passive: true });
  window.addEventListener('touchend',   ()     => { dragging = false; });
  window.addEventListener('touchmove',  e      => { if (dragging) requestAnimationFrame(() => setPosition(e.touches[0].clientX)); }, { passive: true });
})();

/* ── Stats counter animation ── */
(function () {
  const statNums = document.querySelectorAll('.stat-num');
  if (!statNums.length) return;

  const easeOut = t => 1 - Math.pow(1 - t, 3);

  const animateCounter = (el) => {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1600;
    const start    = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(easeOut(progress) * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach(el => obs.observe(el));
  } else {
    statNums.forEach(el => (el.textContent = el.getAttribute('data-target')));
  }
})();

/* ── FAQ accordion ── */
(function () {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', function () {
      const answer   = this.nextElementSibling;
      const isOpen   = this.getAttribute('aria-expanded') === 'true';

      // Close all
      document.querySelectorAll('.faq-question').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        b.nextElementSibling.classList.remove('open');
      });

      // Toggle clicked
      if (!isOpen) {
        this.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });
})();