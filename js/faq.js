/* =====================================================
   PUSPAGA — FAQ Accordion JavaScript
   ===================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initFAQ();
  });

  function initFAQ() {
    var faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      var answer = item.querySelector('.faq-answer');

      if (!btn || !answer) return;

      // Set initial ARIA attributes
      var answerId = 'faq-answer-' + Math.random().toString(36).substr(2, 9);
      answer.id = answerId;
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', answerId);

      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');

        // If configured to close others when one opens:
        // (currently allowing multiple open — set closeOthers = true to change)
        var closeOthers = false;
        if (closeOthers) {
          faqItems.forEach(function (other) {
            if (other !== item && other.classList.contains('open')) {
              closeItem(other);
            }
          });
        }

        if (isOpen) {
          closeItem(item);
        } else {
          openItem(item);
        }
      });
    });
  }

  function openItem(item) {
    var answer = item.querySelector('.faq-answer');
    var btn = item.querySelector('.faq-question');
    var inner = item.querySelector('.faq-answer-inner');

    item.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');

    // Set explicit max-height for transition
    if (inner) {
      answer.style.maxHeight = inner.scrollHeight + 'px';
    } else {
      answer.style.maxHeight = '400px';
    }
  }

  function closeItem(item) {
    var answer = item.querySelector('.faq-answer');
    var btn = item.querySelector('.faq-question');

    item.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    answer.style.maxHeight = '0';
  }

})();
