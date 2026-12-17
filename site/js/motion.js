// Mesin animasi & transisi halaman editorial (Plain JS):
// 1. Navigasi antar-bagian ala membalik lembaran horizontal (Silk Vellum Page-Turn)
// 2. Parallax GPU rAF tunggal yang ringan untuk mobile
// 3. Sistem Reveal dua-lapis (IntersectionObserver + scroll/resize safety net)
(function (global) {
  'use strict';

  var scrollListeners = new Set();
  var activeCancel = null;
  var activePageTurnEl = null;

  function subscribeProgrammaticScroll(listener) {
    scrollListeners.add(listener);
    return function () {
      scrollListeners.delete(listener);
    };
  }

  function notifyProgrammaticScroll(targetId) {
    scrollListeners.forEach(function (fn) {
      fn(targetId);
    });
  }

  function getOrCreatePageTurnSheet() {
    if (activePageTurnEl && document.body.contains(activePageTurnEl)) {
      return activePageTurnEl;
    }
    var sheet = document.createElement('div');
    sheet.setAttribute('aria-hidden', 'true');
    sheet.className = 'azure-page-turn-sheet';
    document.body.appendChild(sheet);
    activePageTurnEl = sheet;
    return sheet;
  }

  function easeInOutQuint(t) {
    return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
  }

  function easeOutQuint(t) {
    return 1 - Math.pow(1 - t, 5);
  }

  function scrollToSection(targetId) {
    if (typeof window === 'undefined') return;
    var targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    if (activeCancel) {
      activeCancel();
      activeCancel = null;
    }

    var reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var scrollMarginTop = parseFloat(getComputedStyle(targetEl).scrollMarginTop || '16') || 16;
    var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    var rawTop = targetEl.getBoundingClientRect().top + window.scrollY - scrollMarginTop;
    var destinationY = Math.max(0, Math.min(maxScroll, Math.round(rawTop)));

    if (reducedMotion) {
      window.scrollTo({ top: destinationY, behavior: 'auto' });
      return;
    }

    var startY = window.scrollY;
    var distance = destinationY - startY;
    if (Math.abs(distance) < 4) return;

    var cancelled = false;
    var rafId = 0;
    var timerA = 0;
    var timerB = 0;
    var sheet = getOrCreatePageTurnSheet();
    var mainEl = document.querySelector('main');

    function resetDestinationStage() {
      if (mainEl) {
        mainEl.style.transition =
          'transform 680ms cubic-bezier(0.16, 1, 0.3, 1), opacity 520ms cubic-bezier(0.16, 1, 0.3, 1)';
        mainEl.style.transform = '';
        mainEl.style.opacity = '';
      }
    }

    function onUserInterrupt() {
      cleanup();
    }

    function cleanup() {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (timerA) window.clearTimeout(timerA);
      if (timerB) window.clearTimeout(timerB);
      sheet.style.transition = 'opacity 220ms ease';
      sheet.style.opacity = '0';
      resetDestinationStage();
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchstart', onUserInterrupt);
      notifyProgrammaticScroll(null);
      if (activeCancel === cleanup) {
        activeCancel = null;
      }
    }

    activeCancel = cleanup;
    notifyProgrammaticScroll(targetId);
    window.addEventListener('wheel', onUserInterrupt, { passive: true });
    window.addEventListener('touchstart', onUserInterrupt, { passive: true });

    function animateScroll(fromY, toY, durationMs, easingFn, onDone) {
      var startTime = performance.now();
      var delta = toY - fromY;
      function tick(now) {
        if (cancelled) return;
        var elapsed = now - startTime;
        var progress = Math.min(1, elapsed / durationMs);
        var eased = easingFn(progress);
        window.scrollTo({ top: fromY + delta * eased, behavior: 'instant' });
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          window.dispatchEvent(new Event('scroll'));
          if (onDone) onDone();
        }
      }
      rafId = window.requestAnimationFrame(tick);
    }

    var longJumpThreshold = window.innerHeight * 1.4;
    if (Math.abs(distance) <= longJumpThreshold) {
      var duration = Math.min(1120, Math.max(780, Math.round(660 + Math.abs(distance) * 0.42)));
      animateScroll(startY, destinationY, duration, easeInOutQuint, cleanup);
      return;
    }

    var forward = distance > 0;
    sheet.style.transition = 'none';
    sheet.style.transform = forward ? 'translate3d(105%, 0, 0)' : 'translate3d(-105%, 0, 0)';
    sheet.style.opacity = '1';
    void sheet.offsetWidth;

    if (mainEl) {
      mainEl.style.transition =
        'transform 340ms cubic-bezier(0.76, 0, 0.24, 1), opacity 320ms ease';
      mainEl.style.transform = 'scale(0.975)';
      mainEl.style.opacity = '0.78';
    }

    sheet.style.transition = 'transform 360ms cubic-bezier(0.76, 0, 0.24, 1)';
    sheet.style.transform = 'translate3d(0%, 0, 0)';

    timerA = window.setTimeout(function () {
      if (cancelled) return;
      var approachOffset = forward ? -96 : 96;
      var approachY = Math.max(0, Math.min(maxScroll, destinationY + approachOffset));
      window.scrollTo({ top: approachY, behavior: 'instant' });
      window.dispatchEvent(new Event('scroll'));

      timerB = window.setTimeout(function () {
        if (cancelled) return;
        sheet.style.transition =
          'transform 540ms cubic-bezier(0.16, 1, 0.3, 1), opacity 320ms ease 240ms';
        sheet.style.transform = forward ? 'translate3d(-105%, 0, 0)' : 'translate3d(105%, 0, 0)';
        sheet.style.opacity = '0';

        if (mainEl) {
          mainEl.style.transition =
            'transform 720ms cubic-bezier(0.16, 1, 0.3, 1), opacity 580ms cubic-bezier(0.16, 1, 0.3, 1)';
          mainEl.style.transform = 'scale(1)';
          mainEl.style.opacity = '1';
        }

        animateScroll(approachY, destinationY, 680, easeOutQuint, cleanup);
      }, 45);
    }, 360);
  }

  // --- Parallax rAF tunggal ---
  var parallaxEntries = new Set();
  var isParallaxListening = false;
  var parallaxRafId = 0;

  function updateParallaxAll() {
    parallaxRafId = 0;
    if (typeof window === 'undefined') return;
    var vh = window.innerHeight || 800;
    parallaxEntries.forEach(function (entry) {
      var rect = entry.el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      if (entry.mode === 'hero') {
        var progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
        entry.el.style.transform = 'translate3d(0, ' + (progress * entry.range).toFixed(1) + 'px, 0)';
      } else {
        var center = rect.top + rect.height * 0.5;
        var norm = Math.max(-1, Math.min(1, (center - vh * 0.5) / (vh * 0.65)));
        entry.el.style.transform =
          'translate3d(0, ' + (norm * (entry.range * 0.5)).toFixed(1) + 'px, 0)';
      }
    });
  }

  function scheduleParallaxUpdate() {
    if (!parallaxRafId && parallaxEntries.size > 0) {
      parallaxRafId = window.requestAnimationFrame(updateParallaxAll);
    }
  }

  function registerParallax(el, range, mode) {
    if (!el || typeof window === 'undefined') return function () {};
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return function () {};
    }
    var entry = {
      el: el,
      range: typeof range === 'number' ? range : 24,
      mode: mode || 'center',
    };
    parallaxEntries.add(entry);
    if (!isParallaxListening) {
      isParallaxListening = true;
      window.addEventListener('scroll', scheduleParallaxUpdate, { passive: true });
      window.addEventListener('resize', scheduleParallaxUpdate, { passive: true });
    }
    scheduleParallaxUpdate();
    return function () {
      parallaxEntries.delete(entry);
      el.style.transform = '';
      if (isParallaxListening && parallaxEntries.size === 0) {
        isParallaxListening = false;
        window.removeEventListener('scroll', scheduleParallaxUpdate);
        window.removeEventListener('resize', scheduleParallaxUpdate);
        if (parallaxRafId) {
          window.cancelAnimationFrame(parallaxRafId);
          parallaxRafId = 0;
        }
      }
    };
  }

  // --- Reveal System (IntersectionObserver + scroll/resize safety net) ---
  var revealPending = new Set();
  var revealObservers = new Map();
  var revealListenersAttached = false;

  function getHiddenTransform(variant, y) {
    if (variant === 'fade') return 'translate3d(0, 0, 0)';
    if (variant === 'card') {
      return 'perspective(1200px) translate3d(0, ' + y + 'px, 0) rotateX(4deg) scale(0.96)';
    }
    if (variant === 'scale') {
      return 'translate3d(0, ' + y + 'px, 0) scale(0.95)';
    }
    return 'translate3d(0, ' + y + 'px, 0)';
  }

  function getVisibleTransform(variant) {
    if (variant === 'card') {
      return 'perspective(1200px) translate3d(0, 0, 0) rotateX(0deg) scale(1)';
    }
    if (variant === 'scale') {
      return 'translate3d(0, 0, 0) scale(1)';
    }
    return 'translate3d(0, 0, 0)';
  }

  function markElementVisible(el) {
    el.setAttribute('data-visible', 'true');
    var variant = el.getAttribute('data-reveal') || 'rise';
    if (variant !== 'stagger') {
      el.style.opacity = '1';
      el.style.transform = getVisibleTransform(variant);
    }
    revealPending.delete(el);
  }

  function checkRevealInViewport(el) {
    var rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 12 && rect.bottom >= -12) {
      markElementVisible(el);
      return true;
    }
    return false;
  }

  function checkPendingRevealsOnViewport() {
    revealPending.forEach(function (el) {
      if (!document.body.contains(el)) {
        revealPending.delete(el);
        return;
      }
      checkRevealInViewport(el);
    });
  }

  function getObserverForMargin(rootMargin) {
    var key = rootMargin || '0px 0px -28px 0px';
    if (revealObservers.has(key)) return revealObservers.get(key);
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            markElementVisible(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: key }
    );
    revealObservers.set(key, obs);
    return obs;
  }

  function setupRevealElement(el) {
    if (!el || el.dataset.revealInit === '1') return;
    el.dataset.revealInit = '1';

    var variant = el.getAttribute('data-reveal') || 'rise';
    var delay = Number(el.getAttribute('data-delay') || '0');
    var duration = Number(el.getAttribute('data-duration') || '920');
    var y = Number(el.getAttribute('data-y') || '34');
    var rootMargin = el.getAttribute('data-root-margin') || '0px 0px -28px 0px';

    var reducedMotion =
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
      typeof IntersectionObserver === 'undefined';

    if (variant !== 'stagger') {
      if (variant === 'card') {
        el.style.transformOrigin = 'center bottom';
      }
      el.style.transitionProperty = 'opacity, transform';
      el.style.transitionDuration = 'var(--dur-base, ' + duration + 'ms)';
      el.style.transitionTimingFunction = 'var(--ease-editorial, cubic-bezier(0.16, 1, 0.3, 1))';
      el.style.transitionDelay = delay + 'ms';
    }

    if (reducedMotion || el.getAttribute('data-visible') === 'true') {
      markElementVisible(el);
      return;
    }

    el.setAttribute('data-visible', 'false');
    if (variant !== 'stagger') {
      el.style.opacity = '0';
      el.style.transform = getHiddenTransform(variant, y);
    }

    if (checkRevealInViewport(el)) {
      return;
    }

    revealPending.add(el);
    getObserverForMargin(rootMargin).observe(el);
  }

  function initReveals(root) {
    var scope = root || document;
    var els = scope.querySelectorAll('[data-reveal]');
    els.forEach(setupRevealElement);

    if (!revealListenersAttached && typeof window !== 'undefined') {
      revealListenersAttached = true;
      window.addEventListener('scroll', checkPendingRevealsOnViewport, { passive: true });
      window.addEventListener('resize', checkPendingRevealsOnViewport, { passive: true });
    }
  }

  global.AzureMotion = {
    scrollToSection: scrollToSection,
    subscribeProgrammaticScroll: subscribeProgrammaticScroll,
    registerParallax: registerParallax,
    initReveals: initReveals,
    refreshReveals: checkPendingRevealsOnViewport,
  };
})(window);
