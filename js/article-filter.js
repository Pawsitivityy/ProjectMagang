/* =====================================================
   PUSPAGA — Article Filter & Search JavaScript
   ===================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initArticleFilter();
  });

  function initArticleFilter() {
    var searchInput  = document.getElementById('articleSearch');
    var filterChips  = document.querySelectorAll('.filter-chip[data-category]');
    var articleCards = document.querySelectorAll('.article-card-item');
    var noResult     = document.getElementById('noArticleResult');

    if (!articleCards.length) return;

    var currentCategory = 'all';
    var currentSearch   = '';

    // Filter chip click
    filterChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        filterChips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        currentCategory = chip.dataset.category || 'all';
        applyFilter();
      });
    });

    // Search input
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        currentSearch = searchInput.value.toLowerCase().trim();
        applyFilter();
      });
    }

    function applyFilter() {
      var visible = 0;

      articleCards.forEach(function (card) {
        var category = (card.dataset.category || '').toLowerCase();
        var title    = (card.dataset.title    || '').toLowerCase();
        var tags     = (card.dataset.tags     || '').toLowerCase();

        var matchCat    = (currentCategory === 'all') || (category === currentCategory);
        var matchSearch = !currentSearch || title.includes(currentSearch) || tags.includes(currentSearch);

        if (matchCat && matchSearch) {
          card.style.display = '';
          card.classList.add('animate-fadein');
          // Force reflow for animation restart
          void card.offsetWidth;
          card.classList.add('visible');
          visible++;
        } else {
          card.style.display = 'none';
          card.classList.remove('visible');
        }
      });

      if (noResult) {
        noResult.style.display = visible === 0 ? 'block' : 'none';
      }
    }

    // Initial run
    applyFilter();
  }

})();
