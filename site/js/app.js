// Kontroler utama Undangan Pernikahan Azure Modern (Plain Vanilla JS)
(function (global) {
  'use strict';

  var seedData = global.AZURE_SEED;
  var AzureDate = global.AzureDate;
  var AzureStorage = global.AzureStorage;
  var AzureAudio = global.AzureAudio;
  var AzureMotion = global.AzureMotion;

  var NAV_ICONS = {
    heart:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart h-[18px] w-[18px] shrink-0" aria-hidden="true"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path></svg>',
    calendar:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar h-[18px] w-[18px] shrink-0" aria-hidden="true"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>',
    image:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-image h-[18px] w-[18px] shrink-0" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>',
    'check-circle':
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check h-[18px] w-[18px] shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>',
    gift:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-gift h-[18px] w-[18px] shrink-0" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"></rect><path d="M12 8v13"></path><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"></path></svg>',
  };

  var ICONS = {
    calendar:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar h-5 w-5 shrink-0" aria-hidden="true" style="color: var(--color-primary);"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>',
    clock:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock h-5 w-5 shrink-0" aria-hidden="true" style="color: var(--color-primary);"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg>',
    mapPinLg:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" style="color: var(--color-primary);"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    mapPinBtn:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin h-[17px] w-[17px]" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    calendarPlusBtn:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-plus h-[17px] w-[17px]" aria-hidden="true"><path d="M16 19h6"></path><path d="M16 2v4"></path><path d="M19 16v6"></path><path d="M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5"></path><path d="M3 10h18"></path><path d="M8 2v4"></path></svg>',
    expand:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-expand h-[18px] w-[18px]" aria-hidden="true"><path d="m15 15 6 6"></path><path d="m15 9 6-6"></path><path d="M21 16v5h-5"></path><path d="M21 8V3h-5"></path><path d="M3 16v5h5"></path><path d="m3 21 6-6"></path><path d="M3 8V3h5"></path><path d="M9 9 3 3"></path></svg>',
    copy:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy h-[18px] w-[18px]" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>',
    check:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-[18px] w-[18px]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>',
    package:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-package mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" style="color: var(--color-primary);"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg>',
    imageOff:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-image-off h-5 w-5 shrink-0" aria-hidden="true"><line x1="2" x2="22" y1="2" y2="22"></line><path d="M10.41 10.41a2 2 0 1 1-2.83-2.83"></path><line x1="13.5" x2="6" y1="13.5" y2="21"></line><line x1="18" x2="21" y1="12" y2="15"></line><path d="M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"></path><path d="M21 15V5a2 2 0 0 0-2-2H9"></path></svg>',
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createPhotoFallbackHtml(alt, extraClass) {
    var safeAlt = escapeHtml(alt || '');
    return (
      '<div class="flex flex-col items-center justify-center p-5 text-center ' +
      (extraClass || 'absolute inset-0') +
      '" style="background-color: var(--color-surface-soft); color: var(--color-ink-muted);" role="img" aria-label="' +
      safeAlt +
      '">' +
      ICONS.imageOff +
      '<p class="mt-2 max-w-xs line-clamp-2 text-xs font-medium">' +
      safeAlt +
      '</p></div>'
    );
  }

  function attachImageFallbacks(root) {
    var imgs = (root || document).querySelectorAll('img[data-fallback-alt]');
    imgs.forEach(function (img) {
      if (img.dataset.fallbackBound === '1') return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', function () {
        var host = img.parentElement;
        if (!host) return;
        host.innerHTML = createPhotoFallbackHtml(
          img.getAttribute('data-fallback-alt') || img.alt,
          img.getAttribute('data-fallback-class') || 'absolute inset-0'
        );
      });
    });
  }

  function getInitials(name) {
    var words = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return 'T';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function boot() {
    var derivedSchedule = AzureDate.computeDerivedSchedule(seedData);
    var guestInfo = AzureDate.parseGuestFromUrl(
      seedData.meta.guestParam,
      seedData.config.defaultGuestLabel,
      seedData.config.guestNameMaxLength
    );

    // --- State ---
    var isCoverExiting = false;
    var isCoverOpen = false;
    var coverTimer = null;
    var parallaxCleanups = [];

    // Lock page scroll while Cover is up
    document.body.style.overflow = 'hidden';

    // --- Toast Controller ---
    var toastEl = document.getElementById('toast');
    var toastPillEl = document.getElementById('toast-pill');
    var toastMessageEl = document.getElementById('toast-message');
    var toastTimer = null;
    var toastExitTimer = null;

    function showToast(msg) {
      if (!toastEl || !toastPillEl || !toastMessageEl) return;
      if (toastTimer) {
        window.clearTimeout(toastTimer);
        toastTimer = null;
      }
      if (toastExitTimer) {
        window.clearTimeout(toastExitTimer);
        toastExitTimer = null;
      }
      toastMessageEl.textContent = msg;
      toastPillEl.hidden = false;
      toastEl.classList.remove('-translate-y-2.5', 'opacity-0');
      toastEl.classList.add('translate-y-0', 'opacity-100');

      toastTimer = window.setTimeout(function () {
        toastEl.classList.remove('translate-y-0', 'opacity-100');
        toastEl.classList.add('-translate-y-2.5', 'opacity-0');
        toastExitTimer = window.setTimeout(function () {
          toastPillEl.hidden = true;
          toastMessageEl.textContent = '';
          toastExitTimer = null;
        }, 280);
        toastTimer = null;
      }, 2400);
    }

    // --- Populate Cover & Hero dynamic texts ---
    var coverDateEl = document.getElementById('cover-date');
    var coverGuestNameEl = document.getElementById('cover-guest-name');
    if (coverDateEl) coverDateEl.textContent = derivedSchedule.longDate;
    if (coverGuestNameEl) coverGuestNameEl.textContent = guestInfo.displayName;

    var akadEvent = derivedSchedule.events[0];
    var resepsiEvent = derivedSchedule.events[1];
    var scheduleSummary =
      akadEvent && resepsiEvent
        ? akadEvent.name +
          ' ' +
          akadEvent.startTime.replace(':', '.') +
          ' · ' +
          resepsiEvent.name +
          ' ' +
          resepsiEvent.startTime.replace(':', '.') +
          ' ' +
          derivedSchedule.timezoneLabel
        : akadEvent
          ? akadEvent.name + ': ' + akadEvent.formattedTimeRange
          : derivedSchedule.longDate;

    var heroDateEl = document.getElementById('hero-wedding-date');
    var heroSummaryEl = document.getElementById('hero-schedule-summary');
    var heroRsvpBtn = document.getElementById('hero-rsvp-btn');
    if (heroDateEl) heroDateEl.textContent = derivedSchedule.longDate;
    if (heroSummaryEl) heroSummaryEl.textContent = scheduleSummary;
    if (heroRsvpBtn) {
      heroRsvpBtn.addEventListener('click', function () {
        AzureMotion.scrollToSection('rsvp');
      });
    }

    function applyHeroOpened(immediate) {
      var heroParallaxEl = document.getElementById('hero-parallax');
      if (heroParallaxEl) {
        parallaxCleanups.push(AzureMotion.registerParallax(heroParallaxEl, 52, 'hero'));
      }
      var heroPhotoStage = document.getElementById('hero-photo-stage');
      if (heroPhotoStage) {
        heroPhotoStage.style.transitionDelay = immediate ? '0ms' : '100ms';
        heroPhotoStage.style.opacity = '1';
        heroPhotoStage.style.transform = 'scale(1)';
      }
      var heroTitle = document.getElementById('hero-title');
      if (heroTitle) {
        heroTitle.style.transitionDelay = immediate ? '0ms' : '380ms';
        heroTitle.style.opacity = '1';
        heroTitle.style.transform = 'translate3d(0, 0, 0)';
      }
      document.querySelectorAll('[data-hero-item]').forEach(function (el) {
        var delay = immediate ? '0' : el.getAttribute('data-delay') || '0';
        el.style.transitionDelay = delay + 'ms';
        el.style.opacity = '1';
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    }

    // Attach static center parallax handlers (Couple, Closing)
    document.querySelectorAll('[data-parallax="center"]').forEach(function (el) {
      var range = Number(el.getAttribute('data-range') || '20');
      parallaxCleanups.push(AzureMotion.registerParallax(el, range, 'center'));
    });

    // --- 5. WeddingMiniCalendar & Events Section ---
    function renderWeddingCalendarAndEvents() {
      var calHost = document.getElementById('wedding-mini-calendar');
      if (calHost) {
        var cal = derivedSchedule.weddingCalendarMonth;
        var weekdayHtml = cal.weekdayHeaders
          .map(function (dayHeader, idx) {
            return (
              '<span class="py-1 font-bold uppercase" style="font-size: 11px; color: ' +
              (idx === 0 ? 'var(--color-primary)' : 'var(--color-ink-muted)') +
              '; letter-spacing: 0.04em;">' +
              escapeHtml(dayHeader) +
              '</span>'
            );
          })
          .join('');

        var emptyHtml = '';
        for (var e = 0; e < cal.leadingEmptyDays; e++) {
          emptyHtml += '<div class="h-9" aria-hidden="true"></div>';
        }

        var daysHtml = '';
        for (var d = 1; d <= cal.daysInMonth; d++) {
          if (d === cal.weddingDay) {
            daysHtml +=
              '<div class="relative flex h-9 items-center justify-center" aria-label="Tanggal pernikahan: ' +
              d +
              ' ' +
              escapeHtml(cal.monthName) +
              ' ' +
              cal.year +
              '">' +
              '<span id="calendar-stamp-halo" aria-hidden="true" hidden class="azure-stamp-halo pointer-events-none absolute h-9 w-9 rounded-full" style="border: 1.5px solid var(--color-primary);"></span>' +
              '<span id="calendar-stamp-seal" aria-hidden="true" class="pointer-events-none absolute h-9 w-9 rounded-full" style="background-color: var(--color-primary); box-shadow: 0 4px 12px rgba(20, 102, 195, 0.28); transform: scale(0.55); opacity: 0; transition: transform 760ms var(--ease-editorial) 280ms, opacity 520ms var(--ease-editorial) 280ms;"></span>' +
              '<span class="azure-tabular relative z-10 font-extrabold" style="font-size: 0.875rem; color: var(--color-on-primary);">' +
              d +
              '</span>' +
              '</div>';
          } else {
            daysHtml +=
              '<div class="azure-tabular flex h-9 items-center justify-center font-medium" style="font-size: 0.8125rem; color: var(--color-ink-body);">' +
              d +
              '</div>';
          }
        }

        calHost.innerHTML =
          '<div id="wedding-calendar-card" class="mx-auto mb-7 max-w-[380px] rounded-[20px] border border-[#E3ECF6] bg-[#F4F8FD] p-5 md:mb-9" style="box-shadow: var(--shadow-card); opacity: 0; transform: translate3d(0, 26px, 0) scale(0.96); transition: opacity var(--dur-base) var(--ease-editorial), transform var(--dur-base) var(--ease-editorial);">' +
          '<div class="mb-4 border-b border-[#E3ECF6] pb-3.5 text-center">' +
          '<h3 class="azure-tabular font-bold" style="font-size: var(--text-h3); color: var(--color-ink);">' +
          escapeHtml(cal.monthName) +
          ' ' +
          cal.year +
          '</h3>' +
          '<p class="azure-tabular mt-0.5 font-medium" style="font-size: var(--text-small); color: var(--color-ink-body);">' +
          escapeHtml(derivedSchedule.longDate) +
          '</p>' +
          '</div>' +
          '<div class="grid grid-cols-7 gap-1 text-center">' +
          weekdayHtml +
          '</div>' +
          '<div class="mt-1 grid grid-cols-7 gap-y-1 text-center">' +
          emptyHtml +
          daysHtml +
          '</div>' +
          '</div>';

        // Observe calendar reveal to trigger card entrance + cobalt ink stamp halo
        var calCard = document.getElementById('wedding-calendar-card');
        var sealEl = document.getElementById('calendar-stamp-seal');
        var haloEl = document.getElementById('calendar-stamp-halo');
        if (calCard) {
          var calShown = false;
          var showCal = function () {
            if (calShown) return true;
            var rect = calCard.getBoundingClientRect();
            if (rect.top <= window.innerHeight + 12 && rect.bottom >= -12) {
              calShown = true;
              calCard.style.opacity = '1';
              calCard.style.transform = 'translate3d(0, 0, 0) scale(1)';
              if (sealEl) {
                sealEl.style.transform = 'scale(1)';
                sealEl.style.opacity = '1';
              }
              if (haloEl) haloEl.hidden = false;
              return true;
            }
            return false;
          };

          var reduced =
            window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (reduced || typeof IntersectionObserver === 'undefined') {
            calCard.style.opacity = '1';
            calCard.style.transform = 'translate3d(0, 0, 0) scale(1)';
            if (sealEl) {
              sealEl.style.transform = 'scale(1)';
              sealEl.style.opacity = '1';
            }
            if (haloEl) haloEl.hidden = false;
          } else if (!showCal()) {
            var calObs = new IntersectionObserver(
              function (entries) {
                if (entries.some(function (en) { return en.isIntersecting || en.intersectionRatio > 0; })) {
                  calShown = true;
                  calCard.style.opacity = '1';
                  calCard.style.transform = 'translate3d(0, 0, 0) scale(1)';
                  if (sealEl) {
                    sealEl.style.transform = 'scale(1)';
                    sealEl.style.opacity = '1';
                  }
                  if (haloEl) haloEl.hidden = false;
                  calObs.disconnect();
                }
              },
              { threshold: 0, rootMargin: '0px 0px -28px 0px' }
            );
            calObs.observe(calCard);
            var onCalScroll = function () {
              if (showCal()) {
                calObs.disconnect();
                window.removeEventListener('scroll', onCalScroll);
                window.removeEventListener('resize', onCalScroll);
              }
            };
            window.addEventListener('scroll', onCalScroll, { passive: true });
            window.addEventListener('resize', onCalScroll, { passive: true });
          }
        }
      }

      var eventsGridEl = document.getElementById('events-grid');
      if (eventsGridEl) {
        eventsGridEl.className =
          'grid grid-cols-1 gap-5 ' +
          (derivedSchedule.events.length > 1 ? 'md:grid-cols-2 md:gap-6' : 'mx-auto max-w-xl');

        eventsGridEl.innerHTML = derivedSchedule.events
          .map(function (item, idx) {
            var calendarUrl = AzureDate.buildGoogleCalendarUrl(
              item,
              seedData.cover.coupleShortNames,
              derivedSchedule.timezone
            );
            var differentDayHtml =
              item.dayOffset !== 0
                ? '<div class="mt-3 flex items-center gap-2.5">' +
                  ICONS.calendar +
                  '<span class="azure-tabular font-semibold" style="font-size: var(--text-body); color: var(--color-ink);">' +
                  escapeHtml(item.longDate) +
                  '</span></div>'
                : '';
            var noteHtml = item.note
              ? '<p class="mt-4 border-t border-[#E3ECF6] pt-3.5" style="font-size: var(--text-small); color: var(--color-ink-muted); line-height: 1.55;">' +
                escapeHtml(item.note) +
                '</p>'
              : '';
            var mapBtnHtml = item.mapUrl
              ? '<button type="button" data-open-url="' +
                escapeHtml(item.mapUrl) +
                '" class="azure-btn-primary min-h-[46px] gap-1.5 px-3.5 text-[13.5px] inline-flex cursor-pointer items-center justify-center rounded-full font-semibold active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 min-w-[144px] flex-1" style="font-family: var(--font-sans);">' +
                '<span class="shrink-0">' +
                ICONS.mapPinBtn +
                '</span>' +
                '<span class="whitespace-nowrap">' +
                escapeHtml(seedData.events.mapButtonLabel) +
                '</span>' +
                '</button>'
              : '';

            return (
              '<div data-reveal="card" data-delay="' +
              idx * 160 +
              '" data-y="38" class="flex">' +
              '<article class="flex w-full flex-col justify-between rounded-[20px] border border-[#E3ECF6] bg-white p-5 sm:p-6" style="box-shadow: var(--shadow-card);">' +
              '<div>' +
              '<span class="inline-flex items-center rounded-full px-3 py-1 font-semibold" style="background-color: var(--color-surface-tint); color: var(--color-primary); font-size: var(--text-badge);">' +
              escapeHtml(item.badge) +
              '</span>' +
              '<h3 class="mt-3 font-bold" style="font-size: clamp(1.25rem, 3vw, 1.5rem); color: var(--color-ink);">' +
              escapeHtml(item.name) +
              '</h3>' +
              differentDayHtml +
              '<div class="mt-4 space-y-3">' +
              '<div class="flex items-center gap-2.5">' +
              ICONS.clock +
              '<span class="azure-tabular font-bold" style="font-size: var(--text-body); color: var(--color-ink);">' +
              escapeHtml(item.formattedTimeRange) +
              '</span></div>' +
              '<div class="flex items-start gap-2.5">' +
              ICONS.mapPinLg +
              '<div class="min-w-0">' +
              '<p class="font-bold" style="font-size: var(--text-body); color: var(--color-ink);">' +
              escapeHtml(item.venueName) +
              '</p>' +
              '<p class="mt-0.5" style="font-size: var(--text-small); color: var(--color-ink-body);">' +
              escapeHtml(item.address) +
              '</p></div></div></div>' +
              noteHtml +
              '</div>' +
              '<div class="mt-5 flex flex-wrap gap-2.5 pt-1">' +
              mapBtnHtml +
              '<button type="button" data-open-url="' +
              escapeHtml(calendarUrl) +
              '" class="azure-btn-secondary min-h-[46px] gap-1.5 px-3.5 text-[13.5px] inline-flex cursor-pointer items-center justify-center rounded-full font-semibold active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 min-w-[144px] flex-1" style="font-family: var(--font-sans);">' +
              '<span class="shrink-0">' +
              ICONS.calendarPlusBtn +
              '</span>' +
              '<span class="whitespace-nowrap">Simpan Kalender</span>' +
              '</button>' +
              '</div></article></div>'
            );
          })
          .join('');

        eventsGridEl.querySelectorAll('button[data-open-url]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var url = btn.getAttribute('data-open-url');
            if (url) window.open(url, '_blank', 'noopener,noreferrer');
          });
        });
      }
    }

    // --- 6. Countdown Section ---
    function initCountdown() {
      var beforeView = document.getElementById('countdown-before-view');
      var statusView = document.getElementById('countdown-status-view');
      var statusTextEl = document.getElementById('countdown-status-text');
      var statusDateEl = document.getElementById('countdown-status-date');
      var daysEl = document.querySelector('[data-cd="days"]');
      var hoursEl = document.querySelector('[data-cd="hours"]');
      var minsEl = document.querySelector('[data-cd="minutes"]');
      var secsEl = document.querySelector('[data-cd="seconds"]');

      function updateCountdown() {
        var state = AzureDate.calculateCountdownState(derivedSchedule);
        if (state.status === 'before') {
          if (beforeView) beforeView.hidden = false;
          if (statusView) statusView.hidden = true;
          if (daysEl) daysEl.textContent = String(state.days).padStart(2, '0');
          if (hoursEl) hoursEl.textContent = String(state.hours).padStart(2, '0');
          if (minsEl) minsEl.textContent = String(state.minutes).padStart(2, '0');
          if (secsEl) secsEl.textContent = String(state.seconds).padStart(2, '0');
        } else {
          if (beforeView) beforeView.hidden = true;
          if (statusView) statusView.hidden = false;
          if (statusTextEl) {
            statusTextEl.textContent =
              state.status === 'during'
                ? seedData.countdown.duringText
                : seedData.countdown.afterText;
          }
          if (statusDateEl) {
            statusDateEl.textContent = derivedSchedule.longDate;
          }
        }
      }

      updateCountdown();
      window.setInterval(updateCountdown, 1000);
    }

    // --- 7. Love Story Section ---
    function renderLoveStory() {
      var listEl = document.getElementById('love-story-list');
      if (!listEl) return;

      var sortedMoments = seedData.loveStory.moments
        .slice()
        .sort(function (a, b) {
          return b.yearsBeforeWedding - a.yearsBeforeWedding;
        });

      listEl.innerHTML = sortedMoments
        .map(function (moment, idx) {
          var derivedYear = AzureDate.getLoveStoryMomentYear(
            derivedSchedule.weddingYear,
            moment.yearsBeforeWedding
          );
          var hasPhoto = moment.photo !== null;
          var isReversedDesktop = idx % 2 === 1;

          if (hasPhoto && moment.photo) {
            var photo = moment.photo;
            var aspectClass = photo.orientation === 'square' ? 'aspect-square w-full' : 'aspect-[3/4] w-full';
            var objPosClass = moment.id === 'ls5' ? 'object-cover object-top' : 'object-cover';

            return (
              '<div data-reveal="card" data-y="38">' +
              '<article class="grid grid-cols-1 items-center gap-5 overflow-hidden rounded-[20px] border border-[#E3ECF6] bg-white p-4 sm:p-5 md:grid-cols-12 md:gap-7" style="box-shadow: var(--shadow-card);">' +
              '<div class="azure-photo-curtain overflow-hidden rounded-[20px] md:col-span-5 ' +
              (isReversedDesktop ? 'md:order-2' : 'md:order-1') +
              '">' +
              '<div data-parallax="center" data-range="18">' +
              '<div class="azure-photo-settle-bleed">' +
              '<div class="relative overflow-hidden bg-[#F4F8FD] ' +
              aspectClass +
              ' rounded-[20px]">' +
              '<img src="' +
              escapeHtml(photo.src) +
              '" alt="' +
              escapeHtml(photo.alt) +
              '" width="' +
              photo.width +
              '" height="' +
              photo.height +
              '" loading="lazy" fetchpriority="auto" decoding="async" data-fallback-alt="' +
              escapeHtml(photo.alt) +
              '" class="block h-full w-full ' +
              objPosClass +
              '" />' +
              '</div></div></div></div>' +
              '<div class="flex flex-col justify-center px-1 py-1 md:col-span-7 ' +
              (isReversedDesktop ? 'md:order-1' : 'md:order-2') +
              '">' +
              '<span class="azure-tabular inline-flex w-fit items-center rounded-full px-3 py-1 font-bold" style="background-color: var(--color-surface-tint); color: var(--color-primary); font-size: var(--text-badge);">' +
              derivedYear +
              '</span>' +
              '<h3 class="mt-3 font-bold" style="font-size: var(--text-h3); color: var(--color-ink);">' +
              escapeHtml(moment.title) +
              '</h3>' +
              '<p class="mt-2" style="font-size: var(--text-body); color: var(--color-ink-body); line-height: 1.7;">' +
              escapeHtml(moment.text) +
              '</p></div></article></div>'
            );
          }

          return (
            '<div data-reveal="card" data-y="32">' +
            '<article class="rounded-[20px] border border-[#E3ECF6] bg-[#F4F8FD] p-5 sm:p-6">' +
            '<span class="azure-tabular inline-flex items-center rounded-full px-3 py-1 font-bold" style="background-color: var(--color-surface-tint); color: var(--color-primary); font-size: var(--text-badge);">' +
            derivedYear +
            '</span>' +
            '<h3 class="mt-3 font-bold" style="font-size: var(--text-h3); color: var(--color-ink);">' +
            escapeHtml(moment.title) +
            '</h3>' +
            '<p class="mt-2" style="font-size: var(--text-body); color: var(--color-ink-body); line-height: 1.7;">' +
            escapeHtml(moment.text) +
            '</p></article></div>'
          );
        })
        .join('');

      attachImageFallbacks(listEl);
      listEl.querySelectorAll('[data-parallax="center"]').forEach(function (el) {
        var range = Number(el.getAttribute('data-range') || '18');
        parallaxCleanups.push(AzureMotion.registerParallax(el, range, 'center'));
      });
    }

    // --- 8. Gallery + Lightbox ---
    var photos = seedData.gallery.photos;
    var activePhotoIndex = null;
    var prevBodyOverflow = '';
    var touchStartX = null;

    var lightboxEl = document.getElementById('lightbox');
    var lightboxCounterEl = document.getElementById('lightbox-counter');
    var lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    var lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
    var lightboxNextBtn = document.getElementById('lightbox-next-btn');
    var lightboxMediaEl = document.getElementById('lightbox-media-frame');

    function renderLightboxMedia() {
      if (activePhotoIndex === null || !lightboxMediaEl || !lightboxCounterEl || !lightboxEl) return;
      var photo = photos[activePhotoIndex];
      lightboxEl.setAttribute(
        'aria-label',
        'Tampilan foto ' + (activePhotoIndex + 1) + ' dari ' + photos.length
      );
      lightboxCounterEl.textContent = activePhotoIndex + 1 + ' / ' + photos.length;

      if (!photo.src) {
        lightboxMediaEl.innerHTML = createPhotoFallbackHtml(
          photo.alt,
          'min-h-[260px] w-full max-w-md rounded-[20px] p-6'
        );
        return;
      }

      var img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.alt;
      img.width = photo.width;
      img.height = photo.height;
      img.loading = 'eager';
      img.decoding = 'async';
      img.className =
        'azure-arrive-fade h-auto max-h-[76svh] w-auto max-w-full rounded-[20px] object-contain';
      img.addEventListener('error', function () {
        if (!lightboxMediaEl) return;
        lightboxMediaEl.innerHTML = createPhotoFallbackHtml(
          photo.alt,
          'min-h-[260px] w-full max-w-md rounded-[20px] p-6'
        );
      });

      lightboxMediaEl.innerHTML = '';
      lightboxMediaEl.appendChild(img);
    }

    function openLightbox(idx) {
      if (!lightboxEl || idx < 0 || idx >= photos.length) return;
      activePhotoIndex = idx;
      prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      renderLightboxMedia();
      lightboxEl.hidden = false;
      lightboxEl.style.opacity = '0';
      if (lightboxMediaEl) lightboxMediaEl.style.transform = 'scale(0.97)';

      window.requestAnimationFrame(function () {
        if (lightboxEl) lightboxEl.style.opacity = '1';
        if (lightboxMediaEl) lightboxMediaEl.style.transform = 'scale(1)';
      });

      if (lightboxCloseBtn) lightboxCloseBtn.focus();
    }

    function closeLightbox() {
      if (activePhotoIndex === null || !lightboxEl) return;
      activePhotoIndex = null;
      document.body.style.overflow = prevBodyOverflow;
      lightboxEl.style.opacity = '0';
      if (lightboxMediaEl) lightboxMediaEl.style.transform = 'scale(0.97)';
      lightboxEl.hidden = true;
      if (lightboxMediaEl) lightboxMediaEl.innerHTML = '';
    }

    function prevLightboxPhoto() {
      if (activePhotoIndex === null) return;
      activePhotoIndex = (activePhotoIndex - 1 + photos.length) % photos.length;
      renderLightboxMedia();
    }

    function nextLightboxPhoto() {
      if (activePhotoIndex === null) return;
      activePhotoIndex = (activePhotoIndex + 1) % photos.length;
      renderLightboxMedia();
    }

    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
    if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', prevLightboxPhoto);
    if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', nextLightboxPhoto);
    if (lightboxEl) {
      lightboxEl.addEventListener('click', function (e) {
        if (e.target === lightboxEl) closeLightbox();
      });
      lightboxEl.addEventListener(
        'touchstart',
        function (e) {
          touchStartX = e.touches[0] ? e.touches[0].clientX : null;
        },
        { passive: true }
      );
      lightboxEl.addEventListener(
        'touchend',
        function (e) {
          if (touchStartX === null) return;
          var endX = e.changedTouches[0] ? e.changedTouches[0].clientX : touchStartX;
          var deltaX = endX - touchStartX;
          touchStartX = null;
          if (Math.abs(deltaX) > 42) {
            if (deltaX > 0) prevLightboxPhoto();
            else nextLightboxPhoto();
          }
        },
        { passive: true }
      );
    }

    window.addEventListener('keydown', function (e) {
      if (activePhotoIndex === null || !lightboxEl || lightboxEl.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevLightboxPhoto();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextLightboxPhoto();
      } else if (e.key === 'Tab') {
        var focusables = lightboxEl.querySelectorAll(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    function renderGallery() {
      var gridEl = document.getElementById('gallery-grid');
      if (!gridEl) return;

      gridEl.innerHTML = photos
        .map(function (photo, idx) {
          var delay = Math.min(idx % 4, 3) * 90;
          var imgDelay = Math.min(idx % 4, 3) * 85 + 60;
          return (
            '<div data-reveal="card" data-delay="' +
            delay +
            '" data-y="32" data-root-margin="0px 0px 40px 0px">' +
            '<button type="button" data-gallery-idx="' +
            idx +
            '" aria-label="Perbesar foto ' +
            (idx + 1) +
            ' dari ' +
            photos.length +
            '" class="azure-photo-curtain group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[20px] border border-[#E3ECF6] bg-white text-left transition-transform duration-200 active:scale-[0.98]" style="box-shadow: var(--shadow-card); --azure-delay: ' +
            delay +
            'ms;">' +
            '<div class="azure-photo-settle h-full w-full" style="--azure-delay: ' +
            imgDelay +
            'ms;">' +
            '<div class="relative overflow-hidden bg-[#F4F8FD] h-full w-full">' +
            '<img src="' +
            escapeHtml(photo.src) +
            '" alt="' +
            escapeHtml(photo.alt) +
            '" width="' +
            photo.width +
            '" height="' +
            photo.height +
            '" loading="lazy" fetchpriority="auto" decoding="async" data-fallback-alt="' +
            escapeHtml(photo.alt) +
            '" class="block h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]" />' +
            '</div></div>' +
            '<span aria-hidden="true" class="pointer-events-none absolute top-3 right-3 z-10 hidden h-8 w-8 items-center justify-center rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:flex" style="background-color: rgba(15, 30, 54, 0.58); color: var(--color-on-primary);">' +
            ICONS.expand +
            '</span>' +
            '</button></div>'
          );
        })
        .join('');

      attachImageFallbacks(gridEl);
      gridEl.querySelectorAll('button[data-gallery-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = Number(btn.getAttribute('data-gallery-idx'));
          openLightbox(idx);
        });
      });
    }

    // --- 9. RSVP Section ---
    function initRsvp() {
      var deadlineEl = document.getElementById('rsvp-deadline');
      var formView = document.getElementById('rsvp-form-view');
      var successView = document.getElementById('rsvp-success-view');
      var formEl = document.getElementById('rsvp-form');
      var nameInput = document.getElementById('rsvp-name');
      var nameErrEl = document.getElementById('rsvp-name-error');
      var attendanceGroup = document.getElementById('rsvp-attendance-group');
      var guestsWrap = document.getElementById('rsvp-guests-wrap');
      var guestsLimitEl = document.getElementById('rsvp-guests-limit');
      var guestsDecBtn = document.getElementById('rsvp-guests-dec');
      var guestsIncBtn = document.getElementById('rsvp-guests-inc');
      var guestsDisplayEl = document.getElementById('rsvp-guests-display');
      var msgInput = document.getElementById('rsvp-message');
      var msgCounterEl = document.getElementById('rsvp-msg-counter');
      var submitBtn = document.getElementById('rsvp-submit-btn');
      var submitLabelEl = document.getElementById('rsvp-submit-label');
      var successTitleEl = document.getElementById('rsvp-success-title');
      var successSummaryEl = document.getElementById('rsvp-success-summary');
      var editBtn = document.getElementById('rsvp-edit-btn');
      var toGuestbookBtn = document.getElementById('rsvp-to-guestbook-btn');

      if (deadlineEl) deadlineEl.textContent = derivedSchedule.rsvpDeadlineLong;
      if (nameInput) {
        nameInput.maxLength = seedData.config.guestNameMaxLength;
        nameInput.value = guestInfo.hasCustomGuest ? guestInfo.displayName : '';
      }
      if (msgInput) {
        msgInput.maxLength = seedData.guestbook.maxMessageLength;
      }

      var attendance = 'yes';
      var guests = 2;
      var isSubmitting = false;

      function setNameError(errText) {
        if (!nameInput || !nameErrEl) return;
        if (errText) {
          nameErrEl.textContent = errText;
          nameErrEl.hidden = false;
          nameInput.style.backgroundColor = 'var(--color-error-bg)';
          nameInput.style.border = '1px solid var(--color-error)';
        } else {
          nameErrEl.textContent = '';
          nameErrEl.hidden = true;
          nameInput.style.backgroundColor = 'var(--color-surface-soft)';
          nameInput.style.border = '1px solid var(--color-border)';
        }
      }

      function renderAttendanceButtons() {
        if (!attendanceGroup) return;
        attendanceGroup.innerHTML = seedData.rsvp.attendanceOptions
          .map(function (option) {
            var isSelected = attendance === option.value;
            return (
              '<button type="button" data-att="' +
              escapeHtml(option.value) +
              '" aria-pressed="' +
              (isSelected ? 'true' : 'false') +
              '" class="flex min-h-[46px] cursor-pointer items-center justify-center rounded-full px-2 font-semibold active:scale-95" style="background-color: ' +
              (isSelected ? 'var(--color-primary)' : 'var(--color-surface-soft)') +
              '; color: ' +
              (isSelected ? 'var(--color-on-primary)' : 'var(--color-ink-body)') +
              '; border: ' +
              (isSelected ? '1px solid var(--color-primary)' : '1px solid var(--color-border)') +
              '; font-size: var(--text-small); transition: background-color 240ms var(--ease-editorial), border-color 240ms var(--ease-editorial), color 240ms var(--ease-editorial), transform 180ms var(--ease-editorial);"><span class="whitespace-nowrap">' +
              escapeHtml(option.label) +
              '</span></button>'
            );
          })
          .join('');

        attendanceGroup.querySelectorAll('button[data-att]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            attendance = btn.getAttribute('data-att') || 'yes';
            renderAttendanceButtons();
            syncGuestsState();
          });
        });
      }

      function syncGuestsState() {
        var isNotAttending = attendance === 'no';
        if (guestsWrap) {
          if (isNotAttending) guestsWrap.classList.add('opacity-50');
          else guestsWrap.classList.remove('opacity-50');
        }
        if (guestsLimitEl) {
          guestsLimitEl.textContent = isNotAttending
            ? 'Tidak berlaku'
            : 'Maks. ' + seedData.rsvp.maxGuests + ' orang';
        }
        if (guestsDisplayEl) {
          guestsDisplayEl.textContent = (isNotAttending ? 0 : guests) + ' Orang';
        }
        if (guestsDecBtn) {
          guestsDecBtn.disabled = isNotAttending || guests <= 1;
        }
        if (guestsIncBtn) {
          guestsIncBtn.disabled = isNotAttending || guests >= seedData.rsvp.maxGuests;
        }
      }

      if (guestsDecBtn) {
        guestsDecBtn.addEventListener('click', function () {
          if (attendance === 'no') return;
          guests = Math.max(1, guests - 1);
          syncGuestsState();
        });
      }
      if (guestsIncBtn) {
        guestsIncBtn.addEventListener('click', function () {
          if (attendance === 'no') return;
          guests = Math.min(seedData.rsvp.maxGuests, guests + 1);
          syncGuestsState();
        });
      }
      if (nameInput) {
        nameInput.addEventListener('input', function () {
          if (nameErrEl && !nameErrEl.hidden) setNameError('');
        });
      }
      if (msgInput && msgCounterEl) {
        var updateMsgCounter = function () {
          msgCounterEl.textContent =
            msgInput.value.length + '/' + seedData.guestbook.maxMessageLength;
        };
        msgInput.addEventListener('input', updateMsgCounter);
        updateMsgCounter();
      }

      if (formEl) {
        formEl.addEventListener('submit', function (e) {
          e.preventDefault();
          if (isSubmitting || !nameInput) return;

          var trimmedName = nameInput.value.trim();
          if (!trimmedName) {
            setNameError('Mohon isi nama lengkap Anda terlebih dahulu.');
            return;
          }

          setNameError('');
          isSubmitting = true;
          if (submitBtn) submitBtn.disabled = true;
          if (submitLabelEl) submitLabelEl.textContent = 'Mengirim...';

          window.setTimeout(function () {
            try {
              var isNotAttending = attendance === 'no';
              AzureStorage.saveRsvpSubmission({
                name: trimmedName,
                attendance: attendance,
                guests: isNotAttending ? 0 : guests,
                message: msgInput ? msgInput.value.trim() : '',
              });

              if (successTitleEl) successTitleEl.textContent = seedData.rsvp.successText;
              if (successSummaryEl) {
                var detailLabel =
                  attendance === 'yes'
                    ? 'Hadir · ' + guests + ' Tamu'
                    : attendance === 'no'
                      ? 'Tidak Hadir'
                      : 'Belum Pasti · ' + guests + ' Tamu';
                successSummaryEl.innerHTML =
                  'Data atas nama <strong>' +
                  escapeHtml(trimmedName) +
                  '</strong> (' +
                  escapeHtml(detailLabel) +
                  ') sudah tersimpan.';
              }

              if (formView) formView.hidden = true;
              if (successView) successView.hidden = false;
              showToast(seedData.rsvp.successText);
            } catch (_err) {
              setNameError(seedData.rsvp.errorText);
            } finally {
              isSubmitting = false;
              if (submitBtn) submitBtn.disabled = false;
              if (submitLabelEl) submitLabelEl.textContent = seedData.rsvp.submitLabel;
            }
          }, 360);
        });
      }

      if (editBtn) {
        editBtn.addEventListener('click', function () {
          if (successView) successView.hidden = true;
          if (formView) formView.hidden = false;
        });
      }
      if (toGuestbookBtn) {
        toGuestbookBtn.addEventListener('click', function () {
          AzureMotion.scrollToSection('guestbook');
        });
      }

      renderAttendanceButtons();
      syncGuestsState();
    }

    // --- 10. Guestbook Section ---
    function initGuestbook() {
      var listWrap = document.getElementById('guestbook-list-wrap');
      var totalCountEl = document.getElementById('gb-total-count');
      var formEl = document.getElementById('gb-form');
      var nameInput = document.getElementById('gb-name');
      var msgInput = document.getElementById('gb-message');
      var charCounterEl = document.getElementById('gb-char-counter');
      var errorEl = document.getElementById('gb-error');
      var submitBtn = document.getElementById('gb-submit-btn');
      var submitLabelEl = document.getElementById('gb-submit-label');

      var visibleCount = seedData.guestbook.pageSize;
      var expandedIds = {};
      var isSubmitting = false;

      if (nameInput) {
        nameInput.maxLength = seedData.config.guestNameMaxLength;
        nameInput.value = guestInfo.hasCustomGuest ? guestInfo.displayName : '';
      }
      if (msgInput) {
        msgInput.maxLength = seedData.guestbook.maxMessageLength;
      }

      function setGbError(msg) {
        if (!errorEl || !msgInput) return;
        if (msg) {
          errorEl.textContent = msg;
          errorEl.hidden = false;
          msgInput.style.backgroundColor = 'var(--color-error-bg)';
          msgInput.style.border = '1px solid var(--color-error)';
        } else {
          errorEl.textContent = '';
          errorEl.hidden = true;
          msgInput.style.backgroundColor = 'var(--color-surface-soft)';
          msgInput.style.border = '1px solid var(--color-border)';
        }
      }

      function syncCharCounter() {
        if (!msgInput || !charCounterEl) return;
        var len = msgInput.value.length;
        var remaining = seedData.guestbook.maxMessageLength - len;
        charCounterEl.textContent = len + '/' + seedData.guestbook.maxMessageLength;
        charCounterEl.style.color =
          remaining <= 30 ? 'var(--color-primary)' : 'var(--color-ink-muted)';
      }

      function renderGuestbookList() {
        if (!listWrap) return;
        var entries = AzureStorage.getAllGuestbookEntries();
        if (totalCountEl) {
          totalCountEl.textContent = entries.length + ' ucapan';
        }

        if (entries.length === 0) {
          listWrap.innerHTML =
            '<div class="rounded-[12px] border border-[#E3ECF6] bg-white p-8 text-center" style="color: var(--color-ink-muted);">' +
            escapeHtml(seedData.guestbook.emptyText) +
            '</div>';
          return;
        }

        var visibleEntries = entries.slice(0, visibleCount);
        var hasMore = visibleCount < entries.length;

        var cardsHtml = visibleEntries
          .map(function (entry, idx) {
            var isLong =
              entry.message.length > 155 || entry.message.split('\n').length > 3;
            var isExpanded = Boolean(expandedIds[entry.id]);
            var delay = idx < 5 ? idx * 75 : 0;

            return (
              '<div data-reveal="rise" data-delay="' +
              delay +
              '" data-y="20" data-root-margin="0px 0px 40px 0px">' +
              '<article class="rounded-[12px] border border-[#E3ECF6] bg-white p-4 sm:p-5">' +
              '<div class="flex items-center gap-3">' +
              '<div aria-hidden="true" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold" style="background-color: var(--color-surface-tint); color: var(--color-primary); font-size: 12px;">' +
              escapeHtml(getInitials(entry.name)) +
              '</div>' +
              '<div class="min-w-0">' +
              '<h4 class="truncate font-bold" style="font-size: var(--text-body); color: var(--color-ink);">' +
              escapeHtml(entry.name) +
              '</h4>' +
              '<span class="block font-medium" style="color: var(--color-ink-muted); font-size: 12px;">' +
              escapeHtml(AzureDate.formatRelativeIndonesianTime(entry.createdAt)) +
              '</span></div></div>' +
              '<p class="mt-3 whitespace-pre-line ' +
              (isLong && !isExpanded ? 'line-clamp-4' : '') +
              '" style="font-size: var(--text-body); color: var(--color-ink-body); line-height: 1.6;">' +
              escapeHtml(entry.message) +
              '</p>' +
              (isLong
                ? '<button type="button" data-gb-toggle="' +
                  escapeHtml(entry.id) +
                  '" class="mt-1 inline-flex min-h-[44px] cursor-pointer items-center font-semibold active:scale-95" style="color: var(--color-primary); font-size: var(--text-small);">' +
                  (isExpanded ? 'Ringkas' : 'Selengkapnya') +
                  '</button>'
                : '') +
              '</article></div>'
            );
          })
          .join('');

        var loadMoreHtml = hasMore
          ? '<div class="pt-2 text-center">' +
            '<button id="gb-load-more-btn" type="button" class="azure-btn-secondary min-h-[48px] gap-2 px-5 inline-flex cursor-pointer items-center justify-center rounded-full font-semibold active:scale-[0.97]" style="font-size: var(--text-body); font-family: var(--font-sans);">' +
            '<span class="whitespace-nowrap">' +
            escapeHtml(seedData.guestbook.loadMoreLabel) +
            '</span></button></div>'
          : '';

        listWrap.innerHTML = cardsHtml + loadMoreHtml;

        listWrap.querySelectorAll('button[data-gb-toggle]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-gb-toggle');
            if (!id) return;
            expandedIds[id] = !expandedIds[id];
            renderGuestbookList();
          });
        });

        var loadMoreBtn = document.getElementById('gb-load-more-btn');
        if (loadMoreBtn) {
          loadMoreBtn.addEventListener('click', function () {
            visibleCount += seedData.guestbook.pageSize;
            renderGuestbookList();
          });
        }

        AzureMotion.initReveals(listWrap);
      }

      if (nameInput) {
        nameInput.addEventListener('input', function () {
          if (errorEl && !errorEl.hidden) setGbError('');
        });
      }
      if (msgInput) {
        msgInput.addEventListener('input', function () {
          syncCharCounter();
          if (errorEl && !errorEl.hidden) setGbError('');
        });
        syncCharCounter();
      }

      if (formEl) {
        formEl.addEventListener('submit', function (e) {
          e.preventDefault();
          if (isSubmitting || !nameInput || !msgInput) return;

          var cleanName = nameInput.value.trim();
          var cleanMsg = msgInput.value.trim();

          if (!cleanName) {
            setGbError('Mohon tuliskan nama Anda.');
            return;
          }
          if (!cleanMsg) {
            setGbError('Mohon tuliskan ucapan atau doa Anda.');
            return;
          }
          if (cleanMsg.length > seedData.guestbook.maxMessageLength) {
            setGbError('Ucapan maksimal ' + seedData.guestbook.maxMessageLength + ' karakter.');
            return;
          }

          setGbError('');
          isSubmitting = true;
          if (submitBtn) submitBtn.disabled = true;
          if (submitLabelEl) submitLabelEl.textContent = 'Mengirim...';

          window.setTimeout(function () {
            try {
              AzureStorage.addGuestbookEntry(cleanName, cleanMsg);
              msgInput.value = '';
              syncCharCounter();
              showToast('Terima kasih atas ucapan dan doa hangat Anda.');
            } catch (_err) {
              setGbError('Maaf, ucapan belum terkirim. Silakan coba lagi.');
            } finally {
              isSubmitting = false;
              if (submitBtn) submitBtn.disabled = false;
              if (submitLabelEl) submitLabelEl.textContent = seedData.guestbook.submitLabel;
            }
          }, 320);
        });
      }

      AzureStorage.subscribe(renderGuestbookList);
      renderGuestbookList();
    }

    // --- 11. Wedding Gift Section ---
    function initGift() {
      var methodsGridEl = document.getElementById('gift-methods-grid');
      var shippingWrapEl = document.getElementById('gift-shipping-wrap');
      var gift = seedData.gift;

      function selectElementText(el) {
        if (!el || typeof window === 'undefined' || !window.getSelection) return;
        try {
          var selection = window.getSelection();
          var range = document.createRange();
          range.selectNodeContents(el);
          if (selection) {
            selection.removeAllRanges();
            selection.addRange(range);
          }
        } catch (_e) {
          // Abaikan jika browser menolak selection
        }
      }

      function wireCopyButton(btn, targetTextEl, textToCopy, label, defaultLabel) {
        if (!btn) return;
        var timer = null;
        var iconSpan = btn.querySelector('[data-copy-icon]');
        var textSpan = btn.querySelector('[data-copy-text]');

        function setBtnVisual(mode) {
          btn.classList.remove('azure-btn-primary', 'azure-btn-secondary');
          if (mode === 'copied') {
            btn.classList.add('azure-btn-primary');
            if (iconSpan) iconSpan.innerHTML = ICONS.check;
            if (textSpan) textSpan.textContent = gift.copiedLabel;
          } else if (mode === 'fallback') {
            btn.classList.add('azure-btn-secondary');
            if (iconSpan) iconSpan.innerHTML = ICONS.copy;
            if (textSpan) textSpan.textContent = gift.copyFallbackLabel;
          } else {
            btn.classList.add('azure-btn-secondary');
            if (iconSpan) iconSpan.innerHTML = ICONS.copy;
            if (textSpan) textSpan.textContent = defaultLabel;
          }
        }

        btn.addEventListener('click', async function () {
          if (timer) {
            window.clearTimeout(timer);
            timer = null;
          }
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(textToCopy);
              setBtnVisual('copied');
              showToast(label + ' berhasil disalin');
              timer = window.setTimeout(function () {
                setBtnVisual('idle');
                timer = null;
              }, 2000);
              return;
            }
            throw new Error('Clipboard unavailable');
          } catch (_e) {
            selectElementText(targetTextEl);
            setBtnVisual('fallback');
            showToast(gift.copyFallbackLabel + ': teks telah dipilih');
            timer = window.setTimeout(function () {
              setBtnVisual('idle');
              timer = null;
            }, 3000);
          }
        });
      }

      if (methodsGridEl) {
        methodsGridEl.className =
          'grid grid-cols-1 gap-5 ' +
          (gift.methods.length >= 3
            ? 'lg:grid-cols-3'
            : gift.methods.length === 2
              ? 'md:grid-cols-2'
              : 'mx-auto max-w-md');

        methodsGridEl.innerHTML = gift.methods
          .map(function (method, idx) {
            var logoHtml = method.logoSrc
              ? '<img src="' +
                escapeHtml(method.logoSrc) +
                '" alt="Logo ' +
                escapeHtml(method.provider) +
                '" width="120" height="32" loading="lazy" decoding="async" data-gift-logo="' +
                escapeHtml(method.id) +
                '" class="h-7 w-auto max-w-[140px] object-contain object-left" />' +
                '<span data-gift-badge="' +
                escapeHtml(method.id) +
                '" hidden class="inline-flex items-center rounded-full px-3.5 py-1 font-bold" style="background-color: var(--color-surface-tint); color: var(--color-primary); font-size: var(--text-badge); letter-spacing: 0.06em;">' +
                escapeHtml(method.provider) +
                '</span>'
              : '<span class="inline-flex items-center rounded-full px-3.5 py-1 font-bold" style="background-color: var(--color-surface-tint); color: var(--color-primary); font-size: var(--text-badge); letter-spacing: 0.06em;">' +
                escapeHtml(method.provider) +
                '</span>';

            return (
              '<div data-reveal="card" data-delay="' +
              idx * 130 +
              '" data-y="34" class="flex">' +
              '<article class="flex w-full flex-col justify-between rounded-[20px] border border-[#E3ECF6] bg-white p-5 sm:p-6" style="box-shadow: var(--shadow-card);">' +
              '<div>' +
              '<div class="flex items-center justify-between gap-3">' +
              logoHtml +
              '<span class="rounded-full px-2.5 py-1 font-medium" style="background-color: var(--color-surface-soft); color: var(--color-ink-muted); font-size: 11px;">' +
              (method.type === 'ewallet' ? 'E-Wallet' : 'Transfer Bank') +
              '</span></div>' +
              '<div class="mt-5">' +
              '<p data-copy-target="' +
              escapeHtml(method.id) +
              '" class="azure-tabular select-all font-extrabold tracking-wide" style="font-size: clamp(1.25rem, 4.6vw, 1.5rem); color: var(--color-ink);">' +
              escapeHtml(method.accountNumber) +
              '</p>' +
              '<p class="mt-1 font-medium" style="font-size: var(--text-small); color: var(--color-ink-body);">a.n. ' +
              escapeHtml(method.accountName) +
              '</p></div></div>' +
              '<div class="mt-5 pt-1">' +
              '<button type="button" data-copy-btn="' +
              escapeHtml(method.id) +
              '" class="azure-btn-secondary min-h-[48px] gap-2 px-5 inline-flex cursor-pointer items-center justify-center rounded-full font-semibold active:scale-[0.97] w-full" style="font-size: var(--text-body); font-family: var(--font-sans);">' +
              '<span data-copy-icon class="shrink-0">' +
              ICONS.copy +
              '</span>' +
              '<span data-copy-text class="whitespace-nowrap">' +
              escapeHtml(gift.copyLabel) +
              '</span>' +
              '</button></div></article></div>'
            );
          })
          .join('');

        gift.methods.forEach(function (method) {
          var img = methodsGridEl.querySelector('img[data-gift-logo="' + method.id + '"]');
          var badge = methodsGridEl.querySelector('[data-gift-badge="' + method.id + '"]');
          if (img && badge) {
            img.addEventListener('error', function () {
              img.hidden = true;
              badge.hidden = false;
            });
          }
          var btn = methodsGridEl.querySelector('button[data-copy-btn="' + method.id + '"]');
          var targetEl = methodsGridEl.querySelector('[data-copy-target="' + method.id + '"]');
          wireCopyButton(
            btn,
            targetEl,
            method.accountNumber,
            'Nomor ' + method.provider,
            gift.copyLabel
          );
        });
      }

      if (shippingWrapEl && gift.shippingAddress) {
        var ship = gift.shippingAddress;
        var phoneHtml = ship.phone
          ? '<p class="azure-tabular mt-1 font-medium" style="font-size: 12px; color: var(--color-ink-muted);">Telp: ' +
            escapeHtml(ship.phone) +
            '</p>'
          : '';

        shippingWrapEl.innerHTML =
          '<div data-reveal="card" data-delay="140" data-y="32">' +
          '<div class="mt-5 flex flex-col justify-between gap-5 rounded-[20px] border border-[#E3ECF6] bg-[#F4F8FD] p-5 sm:p-6 lg:flex-row lg:items-center">' +
          '<div class="flex items-start gap-3.5">' +
          ICONS.package +
          '<div class="min-w-0">' +
          '<p class="font-bold uppercase" style="color: var(--color-primary); font-size: var(--text-kicker); letter-spacing: 0.12em;">' +
          escapeHtml(ship.label) +
          '</p>' +
          '<h3 class="mt-1 font-bold" style="font-size: var(--text-body); color: var(--color-ink);">' +
          escapeHtml(ship.recipient) +
          '</h3>' +
          '<p id="shipping-address-text" class="mt-0.5 select-all" style="font-size: var(--text-small); color: var(--color-ink-body);">' +
          escapeHtml(ship.address) +
          '</p>' +
          phoneHtml +
          '</div></div>' +
          '<div class="shrink-0">' +
          '<button id="shipping-copy-btn" type="button" class="azure-btn-secondary min-h-[48px] gap-2 px-5 inline-flex cursor-pointer items-center justify-center rounded-full font-semibold active:scale-[0.97] w-full lg:w-auto" style="font-size: var(--text-body); font-family: var(--font-sans);">' +
          '<span data-copy-icon class="shrink-0">' +
          ICONS.copy +
          '</span>' +
          '<span data-copy-text class="whitespace-nowrap">Salin Alamat</span>' +
          '</button></div></div></div>';

        var shipBtn = document.getElementById('shipping-copy-btn');
        var shipTextEl = document.getElementById('shipping-address-text');
        wireCopyButton(
          shipBtn,
          shipTextEl,
          ship.recipient + ' — ' + ship.address + ' (' + ship.phone + ')',
          'Alamat pengiriman',
          'Salin Alamat'
        );
      }
    }

    // --- 12. Closing Brand Logo Fallback ---
    var closingLogoImg = document.getElementById('closing-brand-logo');
    var closingLogoFallback = document.getElementById('closing-brand-fallback');
    if (closingLogoImg && closingLogoFallback) {
      closingLogoImg.addEventListener('error', function () {
        closingLogoImg.hidden = true;
        closingLogoFallback.hidden = false;
      });
    }

    // --- AudioControl ---
    var audioControlEl = document.getElementById('audio-control');
    var audioToggleBtn = document.getElementById('audio-toggle-btn');
    var audioPulseRing = document.getElementById('audio-pulse-ring');
    var audioIconPause = document.getElementById('audio-icon-pause');
    var audioIconPlay = document.getElementById('audio-icon-play');

    if (!seedData.config.audio.enabled && audioControlEl) {
      audioControlEl.hidden = true;
    } else {
      AzureAudio.subscribe(function (state) {
        var playing = state.isPlaying;
        if (audioPulseRing) audioPulseRing.hidden = !playing;
        if (audioIconPause) {
          if (playing) audioIconPause.classList.remove('hidden');
          else audioIconPause.classList.add('hidden');
        }
        if (audioIconPlay) {
          if (playing) audioIconPlay.classList.add('hidden');
          else audioIconPlay.classList.remove('hidden');
        }
        if (audioToggleBtn) {
          audioToggleBtn.setAttribute(
            'aria-label',
            playing ? 'Jeda musik latar' : 'Putar musik latar'
          );
          audioToggleBtn.title = (playing ? 'Jeda: ' : 'Putar: ') + state.title;
          audioToggleBtn.style.backgroundColor = playing
            ? 'var(--color-primary)'
            : 'var(--color-surface)';
          audioToggleBtn.style.color = playing
            ? 'var(--color-on-primary)'
            : 'var(--color-primary)';
          audioToggleBtn.style.border = playing
            ? '2px solid rgba(255, 255, 255, 0.92)'
            : '1px solid var(--color-border-strong)';
        }
      });

      if (audioToggleBtn) {
        audioToggleBtn.addEventListener('click', function () {
          var nowPlaying = AzureAudio.togglePlayPause();
          showToast(nowPlaying ? 'Musik latar diputar' : 'Musik latar dijeda');
        });
      }
    }

    // --- BottomNav + ScrollSpy + Gliding Indicator ---
    var bottomNavEl = document.getElementById('bottom-nav');
    var bottomNavList = document.getElementById('bottom-nav-list');
    var bottomNavIndicator = document.getElementById('bottom-nav-indicator');
    var navItems = seedData.navigation.items.slice(0, seedData.navigation.maxItems);
    var activeTargetId = navItems[0] ? navItems[0].targetId : 'couple';
    var programmaticTargetId = null;

    function updateBottomNavActive(targetId) {
      activeTargetId = targetId;
      var activeIndex = Math.max(
        0,
        navItems.findIndex(function (item) {
          return item.targetId === activeTargetId;
        })
      );
      if (bottomNavIndicator) {
        bottomNavIndicator.style.width = 100 / navItems.length + '%';
        bottomNavIndicator.style.transform = 'translate3d(' + activeIndex * 100 + '%, 0, 0)';
      }
      if (bottomNavList) {
        bottomNavList.querySelectorAll('button[data-nav-target]').forEach(function (btn) {
          var isActive = btn.getAttribute('data-nav-target') === activeTargetId;
          btn.style.color = isActive ? 'var(--color-primary)' : 'var(--color-ink-muted)';
          btn.style.fontWeight = isActive ? '700' : '500';
          if (isActive) btn.setAttribute('aria-current', 'location');
          else btn.removeAttribute('aria-current');
        });
      }
    }

    if (bottomNavList) {
      navItems.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'relative z-10 flex px-[1px]';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-nav-target', item.targetId);
        btn.className =
          'flex min-h-[48px] w-full cursor-pointer flex-col items-center justify-center rounded-full py-1.5 transition-transform duration-150 active:scale-95';
        btn.style.transitionProperty = 'color, transform';
        btn.style.transitionDuration = '260ms';
        btn.style.transitionTimingFunction = 'var(--ease-editorial)';
        btn.innerHTML =
          (NAV_ICONS[item.icon] || '') +
          '<span class="mt-1 whitespace-nowrap text-[11px] leading-none">' +
          escapeHtml(item.label) +
          '</span>';

        btn.addEventListener('click', function () {
          updateBottomNavActive(item.targetId);
          AzureMotion.scrollToSection(item.targetId);
        });

        li.appendChild(btn);
        bottomNavList.appendChild(li);
      });
      updateBottomNavActive(activeTargetId);
    }

    AzureMotion.subscribeProgrammaticScroll(function (targetId) {
      programmaticTargetId = targetId;
      if (targetId) updateBottomNavActive(targetId);
    });

    function initBottomNavScrollSpy() {
      if (typeof IntersectionObserver === 'undefined') return;
      var elements = navItems
        .map(function (item) {
          return document.getElementById(item.targetId);
        })
        .filter(Boolean);
      if (elements.length === 0) return;

      var obs = new IntersectionObserver(
        function (entries) {
          if (programmaticTargetId) return;
          var visibleEntries = entries
            .filter(function (entry) {
              return entry.isIntersecting;
            })
            .sort(function (a, b) {
              return b.intersectionRatio - a.intersectionRatio;
            });
          if (visibleEntries.length > 0) {
            updateBottomNavActive(visibleEntries[0].target.id);
          }
        },
        { rootMargin: '-25% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
      );
      elements.forEach(function (el) {
        obs.observe(el);
      });
    }

    // --- Open Invitation Cover Handler ---
    var coverEl = document.getElementById('cover');
    var coverOpenBtn = document.getElementById('cover-open-btn');

    function handleOpenInvitation() {
      if (isCoverExiting || isCoverOpen) return;
      isCoverExiting = true;

      AzureAudio.startFromUserGesture();
      if (coverEl) {
        coverEl.classList.add('azure-cover-layer-exit');
      }
      applyHeroOpened(false);

      var reducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      coverTimer = window.setTimeout(
        function () {
          isCoverOpen = true;
          isCoverExiting = false;
          if (coverEl) {
            coverEl.hidden = true;
            coverEl.setAttribute('aria-hidden', 'true');
          }
          document.body.style.overflow = '';

          [audioControlEl, bottomNavEl].forEach(function (el) {
            if (!el) return;
            el.classList.remove('pointer-events-none', 'translate-y-4', 'opacity-0');
            el.classList.add('pointer-events-auto', 'translate-y-0', 'opacity-100');
          });

          initBottomNavScrollSpy();
          AzureMotion.refreshReveals();
          coverTimer = null;
        },
        reducedMotion ? 180 : 1150
      );
    }

    if (coverOpenBtn) {
      coverOpenBtn.addEventListener('click', handleOpenInvitation);
    }

    // Initialize sections & reveal observer
    attachImageFallbacks(document);
    renderWeddingCalendarAndEvents();
    initCountdown();
    renderLoveStory();
    renderGallery();
    initRsvp();
    initGuestbook();
    initGift();
    AzureMotion.initReveals();

    window.addEventListener('beforeunload', function () {
      if (coverTimer) window.clearTimeout(coverTimer);
      parallaxCleanups.forEach(function (fn) {
        fn();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})(window);
