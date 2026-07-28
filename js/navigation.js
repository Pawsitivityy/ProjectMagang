/* =====================================================
   PUSPAGA — Navigation JavaScript
   Mobile hamburger, menu open/close, scroll lock
   ===================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initActiveNavLink();
    initStickyHeader();
  });

  // =====================================================
  // STICKY HEADER — scroll effect
  // =====================================================
  function initStickyHeader() {
    var header = document.querySelector('.site-header');
    var topbar = document.querySelector('.topbar');
    if (!header) return;

    var lastScrollY = window.pageYOffset;
    var ticking = false;

    function updateHeader() {
      var currentScrollY = window.pageYOffset;

      // Efek bayangan saat sudah scroll
      if (currentScrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      // Sembunyikan topbar saat scroll ke bawah, tampilkan saat scroll ke atas
      if (topbar) {
        if (currentScrollY > lastScrollY && currentScrollY > 80) {
          // Scroll ke bawah: sembunyikan topbar, header naik ke top:0
          topbar.style.transform = 'translateY(-100%)';
          document.body.classList.add('topbar-hidden');
        } else {
          // Scroll ke atas: tampilkan topbar, header turun ke top: topbar-height
          topbar.style.transform = 'translateY(0)';
          document.body.classList.remove('topbar-hidden');
        }
      }

      lastScrollY = currentScrollY;
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });

    // Jalankan sekali saat load
    updateHeader();
  }

  // =====================================================
  // MOBILE NAVIGATION
  // =====================================================
  function initMobileNav() {
    var hamburger = document.getElementById('hamburger');
    var mobileNav = document.getElementById('mobileNav');

    if (!hamburger || !mobileNav) return;

    var isOpen = false;

    function openMenu() {
      isOpen = true;
      hamburger.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      isOpen = false;
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function () {
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close when nav link clicked
    var mobileLinks = mobileNav.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    // Close when clicking outside
    document.addEventListener('click', function (e) {
      if (isOpen && !mobileNav.contains(e.target) && !hamburger.contains(e.target)) {
        closeMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) {
        closeMenu();
        hamburger.focus();
      }
    });

    // Close on resize to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 992 && isOpen) {
        closeMenu();
      }
    });
  }

  // =====================================================
  // ACTIVE NAV LINK
  // =====================================================
  function initActiveNavLink() {
    var currentPath = window.location.pathname;
    var currentFile = currentPath.split('/').pop() || 'index.html';

    var navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href) return;

      var linkFile = href.split('/').pop();

      if (
        (currentFile === 'index.html' || currentFile === '') && (href === 'index.html' || href === './') ||
        (linkFile && currentFile === linkFile)
      ) {
        link.classList.add('active');
      }
    });
  }

})();
