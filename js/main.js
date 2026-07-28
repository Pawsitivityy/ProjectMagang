/* =====================================================
   PUSPAGA — Main JavaScript
   Header sticky, back-to-top, scroll animations, copyright
   ===================================================== */

(function () {
  'use strict';

  // ---- DOM Ready ----
  document.addEventListener('DOMContentLoaded', function () {
    initStickyHeader();
    initBackToTop();
    initScrollAnimations();
    initCopyrightYear();
    initFlowStepAnimation();
  });

  // =====================================================
  // STICKY HEADER
  // =====================================================
  function initStickyHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    var scrollThreshold = 50;

    function onScroll() {
      if (window.scrollY > scrollThreshold) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Run on load
  }

  // =====================================================
  // BACK TO TOP
  // =====================================================
  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // =====================================================
  // SCROLL ANIMATIONS (Intersection Observer)
  // =====================================================
  function initScrollAnimations() {
    // Respect reduced motion
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      // Make all animated elements visible immediately
      var allAnimated = document.querySelectorAll('.animate-fadein, .animate-fadein-left, .animate-fadein-right, .stagger-children');
      allAnimated.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var options = {
      root: null,
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.1
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    var elements = document.querySelectorAll('.animate-fadein, .animate-fadein-left, .animate-fadein-right, .stagger-children');
    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // =====================================================
  // AUTO COPYRIGHT YEAR
  // =====================================================
  function initCopyrightYear() {
    var yearEl = document.getElementById('copyrightYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // =====================================================
  // FLOW STEP ANIMATION
  // =====================================================
  function initFlowStepAnimation() {
    var steps = document.querySelectorAll('.flow-step');
    if (!steps.length) return;

    // Highlight steps one by one on first view
    var flowSection = document.querySelector('.flow-steps');
    if (!flowSection) return;

    var activated = false;

    var observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !activated) {
        activated = true;
        steps.forEach(function (step, idx) {
          setTimeout(function () {
            step.classList.add('active');
          }, idx * 200);
        });
        observer.disconnect();
      }
    }, { threshold: 0.3 });

    observer.observe(flowSection);
  }

})();
