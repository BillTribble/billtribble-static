(function () {
  function initGalleryLightbox() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-gallery-group]'));
    if (!triggers.length) return;

    var mobileMq = window.matchMedia ? window.matchMedia('(max-width: 640px)') : null;
    function isMobile() {
      return !!(mobileMq && mobileMq.matches);
    }

    function syncTriggerA11y() {
      var mobile = isMobile();
      triggers.forEach(function (btn) {
        if (mobile) {
          btn.setAttribute('tabindex', '-1');
          btn.setAttribute('role', 'presentation');
        } else {
          btn.removeAttribute('tabindex');
          btn.removeAttribute('role');
        }
      });
      if (mobile) closeLightbox();
    }

    var groups = {};
    triggers.forEach(function (btn) {
      var group = btn.getAttribute('data-gallery-group') || 'default';
      if (!groups[group]) groups[group] = [];
      var img = btn.querySelector('img');
      if (!img) return;
      var item = {
        btn: btn,
        src: btn.getAttribute('data-gallery-src') || img.getAttribute('src') || '',
        alt: img.getAttribute('alt') || '',
        caption: btn.getAttribute('data-gallery-caption') || img.getAttribute('alt') || ''
      };
      var idx = groups[group].length;
      groups[group].push(item);
      btn.addEventListener('click', function () {
        if (isMobile()) return;
        openLightbox(group, idx, btn);
      });
    });

    syncTriggerA11y();
    if (mobileMq) {
      if (typeof mobileMq.addEventListener === 'function') {
        mobileMq.addEventListener('change', syncTriggerA11y);
      } else if (typeof mobileMq.addListener === 'function') {
        mobileMq.addListener(syncTriggerA11y);
      }
    }

    var overlay = null;
    var stageImg = null;
    var captionEl = null;
    var counterEl = null;
    var prevBtn = null;
    var nextBtn = null;
    var closeBtn = null;

    var activeGroup = null;
    var activeIndex = 0;
    var lastFocused = null;
    var touchStartX = null;
    var touchStartY = null;

    function buildOverlay() {
      if (overlay) return;
      overlay = document.createElement('div');
      overlay.className = 'gallery-lightbox';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Illustration gallery');
      overlay.hidden = true;

      overlay.innerHTML =
        '<button type="button" class="gallery-lightbox__close" aria-label="Close gallery">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
        '</button>' +
        '<div class="gallery-lightbox__stage">' +
          '<button type="button" class="gallery-lightbox__nav gallery-lightbox__nav--prev" aria-label="Previous illustration">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>' +
          '</button>' +
          '<figure class="gallery-lightbox__figure">' +
            '<img class="gallery-lightbox__img" src="" alt="" />' +
          '</figure>' +
          '<button type="button" class="gallery-lightbox__nav gallery-lightbox__nav--next" aria-label="Next illustration">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>' +
          '</button>' +
        '</div>' +
        '<div class="gallery-lightbox__footer">' +
          '<p class="gallery-lightbox__caption"></p>' +
          '<span class="gallery-lightbox__counter" aria-live="polite"></span>' +
        '</div>';

      document.body.appendChild(overlay);

      stageImg = overlay.querySelector('.gallery-lightbox__img');
      captionEl = overlay.querySelector('.gallery-lightbox__caption');
      counterEl = overlay.querySelector('.gallery-lightbox__counter');
      prevBtn = overlay.querySelector('.gallery-lightbox__nav--prev');
      nextBtn = overlay.querySelector('.gallery-lightbox__nav--next');
      closeBtn = overlay.querySelector('.gallery-lightbox__close');

      closeBtn.addEventListener('click', closeLightbox);
      prevBtn.addEventListener('click', function () { step(-1); });
      nextBtn.addEventListener('click', function () { step(1); });

      overlay.addEventListener('click', function (e) {
        if (e.target === overlay || e.target.classList.contains('gallery-lightbox__stage')) {
          closeLightbox();
        }
      });

      overlay.addEventListener('touchstart', function (e) {
        if (!e.touches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      overlay.addEventListener('touchend', function (e) {
        if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          step(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    function renderSlide() {
      var list = groups[activeGroup] || [];
      if (!list.length) return;
      var item = list[activeIndex];
      stageImg.src = item.src;
      stageImg.alt = item.alt;
      captionEl.textContent = item.caption;
      counterEl.textContent = (activeIndex + 1) + ' / ' + list.length;

      var multi = list.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
      counterEl.hidden = !multi;

      // Preload adjacent slides
      if (multi) {
        var nextItem = list[(activeIndex + 1) % list.length];
        var prevItem = list[(activeIndex - 1 + list.length) % list.length];
        if (nextItem) { var i1 = new Image(); i1.src = nextItem.src; }
        if (prevItem) { var i2 = new Image(); i2.src = prevItem.src; }
      }
    }

    function step(dir) {
      var list = groups[activeGroup] || [];
      if (list.length <= 1) return;
      activeIndex = (activeIndex + dir + list.length) % list.length;
      renderSlide();
    }

    function onKeyDown(e) {
      if (!overlay || overlay.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      }
    }

    function openLightbox(group, index, triggerBtn) {
      if (isMobile()) return;
      buildOverlay();
      activeGroup = group;
      activeIndex = index;
      lastFocused = triggerBtn || document.activeElement;
      renderSlide();
      overlay.hidden = false;
      requestAnimationFrame(function () {
        overlay.classList.add('is-open');
      });
      document.documentElement.classList.add('gallery-lightbox-open');
      document.addEventListener('keydown', onKeyDown);
      closeBtn.focus();
    }

    function closeLightbox() {
      if (!overlay || overlay.hidden) return;
      overlay.classList.remove('is-open');
      document.documentElement.classList.remove('gallery-lightbox-open');
      document.removeEventListener('keydown', onKeyDown);
      overlay.hidden = true;
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGalleryLightbox);
  } else {
    initGalleryLightbox();
  }
})();
