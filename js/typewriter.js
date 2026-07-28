/* =====================================================
   PUSPAGA — Typewriter JavaScript
   Efek typewriter dengan reduced-motion support
   ===================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initTypewriter();
  });

  function initTypewriter() {
    var el = document.getElementById('typewriterText');
    if (!el) return;

    // Respect reduced motion preference
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var texts = [
      'PUSPAGA BAHAGIA Kota Palembang',
      'Pusat Pembelajaran Keluarga Kota Palembang',
      'Layanan Konsultasi & Edukasi Keluarga Gratis',
      'Tempat Belajar Pengasuhan Anak Positif',
      'Ruang Aman Konsultasi Anak & Keluarga'
    ];

    var config = {
      typeSpeed:   70,   // ms per char while typing
      deleteSpeed: 40,   // ms per char while deleting
      pauseAfter:  1500, // ms pause after fully typed
      pauseBefore: 300,  // ms pause before typing next
    };

    if (prefersReduced) {
      // Just show the first text statically
      el.textContent = texts[0];
      return;
    }

    var currentIndex = 0;
    var currentText = '';
    var isDeleting = false;
    var charIndex = 0;

    function tick() {
      var targetText = texts[currentIndex];

      if (!isDeleting) {
        // Typing forward
        charIndex++;
        currentText = targetText.substring(0, charIndex);
        el.textContent = currentText;

        if (charIndex === targetText.length) {
          // Fully typed — pause then start deleting
          isDeleting = true;
          setTimeout(tick, config.pauseAfter);
          return;
        }

        setTimeout(tick, config.typeSpeed);

      } else {
        // Deleting
        charIndex--;
        currentText = targetText.substring(0, charIndex);
        el.textContent = currentText;

        if (charIndex === 0) {
          // Fully deleted — move to next
          isDeleting = false;
          currentIndex = (currentIndex + 1) % texts.length;
          setTimeout(tick, config.pauseBefore);
          return;
        }

        setTimeout(tick, config.deleteSpeed);
      }
    }

    // Start with a small delay
    setTimeout(tick, 500);
  }

})();
