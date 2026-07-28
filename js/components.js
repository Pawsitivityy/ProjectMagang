/* =====================================================
   PUSPAGA — Component Loader JavaScript
   Dynamic Header & Footer Component Ingestion
   ===================================================== */

(function () {
  'use strict';

  var path = window.location.pathname;
  var isSubfolder = path.includes('/articles/');
  var prefix = isSubfolder ? '../' : './';
  var currentFile = path.split('/').pop() || 'index.html';
  if (currentFile === '') currentFile = 'index.html';

  document.addEventListener('DOMContentLoaded', function () {
    loadComponents();
  });

  function loadComponents() {
    var headerEl = document.getElementById('header-component');
    var footerEl = document.getElementById('footer-component');

    if (headerEl) {
      fetch(prefix + 'components/header.html')
        .then(function (res) {
          if (!res.ok) throw new Error('Failed to load header component');
          return res.text();
        })
        .then(function (html) {
          if (isSubfolder) {
            html = adaptSubfolderHtml(html);
          }
          headerEl.innerHTML = html;
          highlightActiveNav(currentFile);
          initHeaderEvents();
        })
        .catch(function (err) {
          console.error(err);
        });
    }

    if (footerEl) {
      fetch(prefix + 'components/footer.html')
        .then(function (res) {
          if (!res.ok) throw new Error('Failed to load footer component');
          return res.text();
        })
        .then(function (html) {
          if (isSubfolder) {
            html = adaptSubfolderHtml(html);
          }
          footerEl.innerHTML = html;
          initFooterEvents();
        })
        .catch(function (err) {
          console.error(err);
        });
    }
  }

  function adaptSubfolderHtml(html) {
    return html
      .replace(/href="(?!https?:\/\/|#|tel:|mailto:)([^"]+)"/g, function (match, p1) {
        return 'href="../' + p1 + '"';
      })
      .replace(/src="(?!https?:\/\/)([^"]+)"/g, function (match, p1) {
        return 'src="../' + p1 + '"';
      });
  }

  function highlightActiveNav(file) {
    var links = document.querySelectorAll('.nav-link, .mobile-nav-link');
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href) return;
      var linkFile = href.split('/').pop();
      if (linkFile === file || (file === 'index.html' && (linkFile === 'index.html' || href === './'))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  function initHeaderEvents() {
    var header = document.querySelector('.site-header');
    var topbar = document.querySelector('.topbar');

    // ── Sticky / Fixed header scroll behavior ──────────────────
    if (header) {
      var lastScrollY = window.pageYOffset;
      var ticking = false;

      function updateHeader() {
        var currentScrollY = window.pageYOffset;

        // Efek bayangan
        if (currentScrollY > 10) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }

        // Topbar: sembunyikan saat scroll ke bawah, tampilkan saat scroll ke atas
        if (topbar) {
          if (currentScrollY > lastScrollY && currentScrollY > 80) {
            topbar.style.transform = 'translateY(-100%)';
            document.body.classList.add('topbar-hidden');
          } else {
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

      // Jalankan sekali untuk kondisi awal
      updateHeader();
    }

    var hamburger = document.getElementById('hamburger');
    var mobileNav = document.getElementById('mobileNav');
    if (hamburger && mobileNav) {
      var isOpen = false;

      var openMenu = function () {
        isOpen = true;
        hamburger.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        mobileNav.classList.add('open');
        document.body.style.overflow = 'hidden';
      };

      var closeMenu = function () {
        isOpen = false;
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      };

      hamburger.addEventListener('click', function (e) {
        e.stopPropagation();
        if (isOpen) closeMenu();
        else openMenu();
      });

      var mobileLinks = mobileNav.querySelectorAll('.mobile-nav-link');
      mobileLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('click', function (e) {
        if (isOpen && !mobileNav.contains(e.target) && !hamburger.contains(e.target)) {
          closeMenu();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && isOpen) {
          closeMenu();
          hamburger.focus();
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 992 && isOpen) {
          closeMenu();
        }
      });
    }
  }

  function initFooterEvents() {
    var yearEl = document.getElementById('copyrightYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    var backBtn = document.getElementById('backToTop');
    if (backBtn) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 400) {
          backBtn.classList.add('visible');
        } else {
          backBtn.classList.remove('visible');
        }
      }, { passive: true });

      backBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

})();
