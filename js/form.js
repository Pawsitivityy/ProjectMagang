/* =====================================================
   PUSPAGA — Form / WhatsApp JavaScript
   Validasi, redirect WhatsApp, info privasi
   ===================================================== */

(function () {
  'use strict';

  // WhatsApp number
  var WA_NUMBER = '62895345043130';
  var WA_BASE   = 'https://wa.me/';

  document.addEventListener('DOMContentLoaded', function () {
    initWhatsAppLinks();
    initConsultForm();
    initPrivacyToggle();
  });

  // =====================================================
  // BUILD WHATSAPP URL WITH AUTO-MESSAGE
  // =====================================================
  function buildWAUrl(message) {
    var msg = message || 'Halo, saya ingin mendapatkan informasi dan melakukan konsultasi melalui layanan PUSPAGA.';
    return WA_BASE + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  // =====================================================
  // INIT ALL WHATSAPP LINKS
  // =====================================================
  function initWhatsAppLinks() {
    var waLinks = document.querySelectorAll('[data-wa-link]');
    waLinks.forEach(function (link) {
      var msg = link.dataset.waMessage || null;
      link.href = buildWAUrl(msg);
      link.setAttribute('rel', 'noopener noreferrer');
      link.setAttribute('target', '_blank');
    });

    // Floating WA button
    var floatBtn = document.getElementById('waFloatBtn');
    if (floatBtn) {
      floatBtn.href = buildWAUrl();
      floatBtn.setAttribute('rel', 'noopener noreferrer');
      floatBtn.setAttribute('target', '_blank');
    }
  }

  // =====================================================
  // CONSULTATION FORM (if present)
  // =====================================================
  function initConsultForm() {
    var form = document.getElementById('consultForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var isValid = validateForm(form);
      if (!isValid) return;

      // Build WhatsApp message from form fields
      var name    = getVal(form, 'nama') || 'Tidak disebutkan';
      var topic   = getVal(form, 'topik') || 'Tidak disebutkan';
      var time    = getVal(form, 'waktu') || 'Fleksibel';

      var message = [
        'Halo, saya ingin mendapatkan informasi mengenai layanan PUSPAGA.',
        '',
        'Nama/Inisial: ' + name,
        'Topik: ' + topic,
        'Waktu yang bisa dihubungi: ' + time,
      ].join('\n');

      // Open WhatsApp
      window.open(buildWAUrl(message), '_blank', 'noopener,noreferrer');

      // Show confirmation
      showConfirmation(form);
    });
  }

  function getVal(form, name) {
    var el = form.querySelector('[name="' + name + '"]');
    return el ? el.value.trim() : '';
  }

  function validateForm(form) {
    var valid = true;
    var required = form.querySelectorAll('[required]');

    // Clear previous errors
    form.querySelectorAll('.field-error').forEach(function (el) {
      el.textContent = '';
      el.style.display = 'none';
    });
    form.querySelectorAll('.input-error').forEach(function (el) {
      el.classList.remove('input-error');
    });

    required.forEach(function (field) {
      if (!field.value.trim()) {
        valid = false;
        field.classList.add('input-error');

        // Show error message
        var errEl = form.querySelector('.field-error[data-for="' + field.name + '"]');
        if (errEl) {
          errEl.textContent = 'Kolom ini wajib diisi.';
          errEl.style.display = 'block';
        }
      }
    });

    if (!valid) {
      // Scroll to first error
      var firstError = form.querySelector('.input-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
    }

    return valid;
  }

  function showConfirmation(form) {
    var confirm = document.getElementById('formConfirmation');
    if (confirm) {
      form.style.display = 'none';
      confirm.style.display = 'block';
    }
  }

  // =====================================================
  // PRIVACY TOGGLE
  // =====================================================
  function initPrivacyToggle() {
    var toggleBtn = document.getElementById('privacyToggle');
    var privacyContent = document.getElementById('privacyContent');
    if (!toggleBtn || !privacyContent) return;

    toggleBtn.addEventListener('click', function () {
      var isHidden = privacyContent.style.display === 'none' || !privacyContent.style.display;
      privacyContent.style.display = isHidden ? 'block' : 'none';
      toggleBtn.textContent = isHidden ? 'Sembunyikan' : 'Lihat kebijakan privasi';
    });
  }

})();
