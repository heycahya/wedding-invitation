// Utilitas tanggal, kalender, URL tamu, dan Google Calendar untuk Undangan Azure Modern
(function (global) {
  'use strict';

  var INDONESIAN_DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var INDONESIAN_DAYS_SHORT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  var INDONESIAN_MONTHS = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  var INDONESIAN_MONTHS_SHORT = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agu',
    'Sep',
    'Okt',
    'Nov',
    'Des',
  ];
  var WEEKDAY_MAP = {
    sunday: 0,
    monday: 1,
    tuesday: 2,
    wednesday: 3,
    thursday: 4,
    friday: 5,
    saturday: 6,
  };

  function createDateParts(year, month, day) {
    var utcDate = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
    return {
      year: utcDate.getUTCFullYear(),
      month: utcDate.getUTCMonth() + 1,
      day: utcDate.getUTCDate(),
      weekdayIndex: utcDate.getUTCDay(),
    };
  }

  function getTodayInTimezone(timezone, now) {
    var current = now || new Date();
    try {
      var formatter = new Intl.DateTimeFormat('en-CA', {
        timeZone: timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
      var formatted = formatter.format(current);
      var parts = formatted.split('-').map(Number);
      if (parts[0] && parts[1] && parts[2]) {
        return createDateParts(parts[0], parts[1], parts[2]);
      }
    } catch (_e) {
      // Abaikan jika browser tidak mendukung TZ lookup Intl
    }
    return createDateParts(current.getFullYear(), current.getMonth() + 1, current.getDate());
  }

  function addDaysToDateParts(parts, daysToAdd) {
    var utcDate = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + daysToAdd, 12, 0, 0));
    return {
      year: utcDate.getUTCFullYear(),
      month: utcDate.getUTCMonth() + 1,
      day: utcDate.getUTCDate(),
      weekdayIndex: utcDate.getUTCDay(),
    };
  }

  function getDateDisplayParts(parts) {
    return {
      dayName: INDONESIAN_DAYS[parts.weekdayIndex],
      dayShort: INDONESIAN_DAYS_SHORT[parts.weekdayIndex],
      dayNumber: String(parts.day).padStart(2, '0'),
      monthName: INDONESIAN_MONTHS[parts.month - 1],
      monthShort: INDONESIAN_MONTHS_SHORT[parts.month - 1],
      year: parts.year,
    };
  }

  function buildWeddingMonthCalendar(parts) {
    var firstOfMonth = createDateParts(parts.year, parts.month, 1);
    var daysInMonth = new Date(Date.UTC(parts.year, parts.month, 0, 12, 0, 0)).getUTCDate();
    return {
      year: parts.year,
      month: parts.month,
      monthName: INDONESIAN_MONTHS[parts.month - 1],
      weekdayHeaders: INDONESIAN_DAYS_SHORT.slice(),
      leadingEmptyDays: firstOfMonth.weekdayIndex,
      daysInMonth: daysInMonth,
      weddingDay: parts.day,
    };
  }

  function formatLongIndonesianDate(parts) {
    var dayName = INDONESIAN_DAYS[parts.weekdayIndex];
    var monthName = INDONESIAN_MONTHS[parts.month - 1];
    return dayName + ', ' + parts.day + ' ' + monthName + ' ' + parts.year;
  }

  function formatShortDotDate(parts) {
    var dd = String(parts.day).padStart(2, '0');
    var mm = String(parts.month).padStart(2, '0');
    return dd + ' . ' + mm + ' . ' + parts.year;
  }

  function formatShortTextDate(parts) {
    var dd = String(parts.day).padStart(2, '0');
    var mmm = INDONESIAN_MONTHS_SHORT[parts.month - 1];
    return dd + ' ' + mmm + ' ' + parts.year;
  }

  function toTimezoneTimestamp(parts, timeStr, timezone) {
    var split = timeStr.split(':');
    var hh = Number(split[0]) || 0;
    var mm = Number(split[1]) || 0;
    var offsetHours = 7;
    if (timezone === 'Asia/Makassar' || timezone === 'Asia/Singapore') {
      offsetHours = 8;
    } else if (timezone === 'Asia/Jayapura') {
      offsetHours = 9;
    }
    return Date.UTC(parts.year, parts.month - 1, parts.day, hh - offsetHours, mm, 0, 0);
  }

  function toCalendarLocalString(parts, timeStr) {
    var split = timeStr.split(':');
    var yyyy = String(parts.year);
    var mm = String(parts.month).padStart(2, '0');
    var dd = String(parts.day).padStart(2, '0');
    var h = String(Number(split[0]) || 0).padStart(2, '0');
    var m = String(Number(split[1]) || 0).padStart(2, '0');
    return yyyy + mm + dd + 'T' + h + m + '00';
  }

  function addHoursToTimeStr(timeStr, hoursToAdd) {
    var split = timeStr.split(':');
    var hh = Math.min(23, (Number(split[0]) || 0) + hoursToAdd);
    var mm = Number(split[1]) || 0;
    return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  }

  function formatEventTimeRange(startTime, endTime, timezoneLabel) {
    var startDot = startTime.replace(':', '.');
    if (endTime && endTime.trim().length > 0) {
      var endDot = endTime.replace(':', '.');
      return startDot + ' - ' + endDot + ' ' + timezoneLabel;
    }
    return startDot + ' ' + timezoneLabel + ' - Selesai';
  }

  function computeDerivedSchedule(seed, now) {
    var schedule = seed.schedule;
    var events = seed.events;
    var countdown = seed.countdown;
    var weddingDateParts;

    if (schedule.mode === 'fixed' && schedule.fixedDate) {
      var f = schedule.fixedDate.split('-').map(Number);
      weddingDateParts = createDateParts(f[0], f[1], f[2]);
    } else {
      var todayParts = getTodayInTimezone(schedule.timezone, now || new Date());
      var baseFutureParts = addDaysToDateParts(todayParts, schedule.minDaysAhead);
      var targetWeekday =
        typeof WEEKDAY_MAP[schedule.weekday] === 'number' ? WEEKDAY_MAP[schedule.weekday] : 6;
      var daysUntilTargetWeekday = (targetWeekday - baseFutureParts.weekdayIndex + 7) % 7;
      weddingDateParts = addDaysToDateParts(baseFutureParts, daysUntilTargetWeekday);
    }

    var rsvpDeadlineDateParts = addDaysToDateParts(
      weddingDateParts,
      -Math.abs(schedule.rsvpDeadlineDaysBefore)
    );

    var derivedEvents = events.items.map(function (item) {
      var eventDateParts = addDaysToDateParts(weddingDateParts, item.dayOffset || 0);
      var startTimestamp = toTimezoneTimestamp(eventDateParts, item.startTime, schedule.timezone);
      var effectiveEndTimeForDay =
        item.endTime && item.endTime.trim() ? item.endTime : '23:59';
      var endTimestamp = toTimezoneTimestamp(
        eventDateParts,
        effectiveEndTimeForDay,
        schedule.timezone
      );
      var calendarEndTime =
        item.endTime && item.endTime.trim()
          ? item.endTime
          : addHoursToTimeStr(item.startTime, 2);

      return Object.assign({}, item, {
        dateParts: eventDateParts,
        displayParts: getDateDisplayParts(eventDateParts),
        longDate: formatLongIndonesianDate(eventDateParts),
        shortDateText: formatShortTextDate(eventDateParts),
        dayAndMonthShort:
          String(eventDateParts.day).padStart(2, '0') +
          ' ' +
          INDONESIAN_MONTHS_SHORT[eventDateParts.month - 1],
        formattedTimeRange: formatEventTimeRange(
          item.startTime,
          item.endTime,
          schedule.timezoneLabel
        ),
        startTimestamp: startTimestamp,
        endTimestamp: endTimestamp,
        calendarStartLocal: toCalendarLocalString(eventDateParts, item.startTime),
        calendarEndLocal: toCalendarLocalString(eventDateParts, calendarEndTime),
      });
    });

    var targetEvent =
      derivedEvents.find(function (ev) {
        return ev.id === countdown.targetEventId;
      }) || derivedEvents[0];

    var countdownTargetStartMs = targetEvent
      ? targetEvent.startTimestamp
      : toTimezoneTimestamp(weddingDateParts, '08:00', schedule.timezone);

    var lastEventEndMs =
      derivedEvents.length > 0
        ? Math.max.apply(
            null,
            derivedEvents.map(function (ev) {
              return ev.endTimestamp;
            })
          )
        : toTimezoneTimestamp(weddingDateParts, '23:59', schedule.timezone);

    return {
      weddingDateParts: weddingDateParts,
      weddingDisplayParts: getDateDisplayParts(weddingDateParts),
      weddingCalendarMonth: buildWeddingMonthCalendar(weddingDateParts),
      weddingYear: weddingDateParts.year,
      longDate: formatLongIndonesianDate(weddingDateParts),
      shortDateDot: formatShortDotDate(weddingDateParts),
      shortDateText: formatShortTextDate(weddingDateParts),
      rsvpDeadlineDateParts: rsvpDeadlineDateParts,
      rsvpDeadlineLong: formatLongIndonesianDate(rsvpDeadlineDateParts),
      events: derivedEvents,
      countdownTargetStartMs: countdownTargetStartMs,
      lastEventEndMs: lastEventEndMs,
      timezone: schedule.timezone,
      timezoneLabel: schedule.timezoneLabel,
    };
  }

  function calculateCountdownState(derivedSchedule, nowMs) {
    var currentMs = typeof nowMs === 'number' ? nowMs : Date.now();
    if (currentMs < derivedSchedule.countdownTargetStartMs) {
      var diffSec = Math.max(
        0,
        Math.floor((derivedSchedule.countdownTargetStartMs - currentMs) / 1000)
      );
      return {
        status: 'before',
        days: Math.floor(diffSec / 86400),
        hours: Math.floor((diffSec % 86400) / 3600),
        minutes: Math.floor((diffSec % 3600) / 60),
        seconds: diffSec % 60,
      };
    }
    if (currentMs <= derivedSchedule.lastEventEndMs) {
      return { status: 'during', days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return { status: 'after', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  function getLoveStoryMomentYear(weddingYear, yearsBeforeWedding) {
    return weddingYear - yearsBeforeWedding;
  }

  function computeSeedMessageTimestamp(daysAgo, timeStr, timezone, now) {
    var todayParts = getTodayInTimezone(timezone, now || new Date());
    var msgDateParts = addDaysToDateParts(todayParts, -Math.max(0, daysAgo));
    return toTimezoneTimestamp(msgDateParts, timeStr, timezone);
  }

  function formatRelativeIndonesianTime(timestampMs, nowMs) {
    var currentMs = typeof nowMs === 'number' ? nowMs : Date.now();
    var diffMs = Math.max(0, currentMs - timestampMs);
    var diffMinutes = Math.floor(diffMs / 60000);
    if (diffMinutes < 1) return 'Baru saja';
    if (diffMinutes < 60) return diffMinutes + ' menit yang lalu';
    var diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return diffHours + ' jam yang lalu';
    var diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return '1 hari yang lalu';
    return diffDays + ' hari yang lalu';
  }

  function sanitizeGuestName(input, maxLength) {
    var withoutControlChars = String(input || '')
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, ' ')
      .replace(/<[^>]*>/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!withoutControlChars) {
      return { cleanName: '', wasTruncated: false };
    }
    if (withoutControlChars.length > maxLength) {
      return {
        cleanName: withoutControlChars.slice(0, maxLength).trim(),
        wasTruncated: true,
      };
    }
    return { cleanName: withoutControlChars, wasTruncated: false };
  }

  function parseGuestFromUrl(paramName, defaultLabel, maxLength, searchString) {
    var search =
      typeof searchString === 'string'
        ? searchString
        : typeof window !== 'undefined'
          ? window.location.search
          : '';
    try {
      var params = new URLSearchParams(search);
      var raw = params.get(paramName);
      if (!raw) {
        return {
          rawParam: null,
          displayName: defaultLabel,
          hasCustomGuest: false,
          wasTruncated: false,
        };
      }
      var sanitized = sanitizeGuestName(raw, maxLength);
      if (!sanitized.cleanName) {
        return {
          rawParam: raw,
          displayName: defaultLabel,
          hasCustomGuest: false,
          wasTruncated: false,
        };
      }
      return {
        rawParam: raw,
        displayName: sanitized.cleanName,
        hasCustomGuest: true,
        wasTruncated: sanitized.wasTruncated,
      };
    } catch (_e) {
      return {
        rawParam: null,
        displayName: defaultLabel,
        hasCustomGuest: false,
        wasTruncated: false,
      };
    }
  }

  function buildGoogleCalendarUrl(event, coupleShortNames, timezone) {
    var title =
      event.name + ' \u2014 Pernikahan ' + coupleShortNames[0] + ' & ' + coupleShortNames[1];
    var dates = event.calendarStartLocal + '/' + event.calendarEndLocal;
    var location = event.venueName + ', ' + event.address;
    var detailsParts = [
      'Undangan Pernikahan ' + coupleShortNames[0] + ' & ' + coupleShortNames[1],
      'Acara: ' + event.name + ' (' + event.formattedTimeRange + ')',
      'Lokasi: ' + event.venueName + ' \u2014 ' + event.address,
    ];
    if (event.note) {
      detailsParts.push('Catatan: ' + event.note);
    }
    var params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: dates,
      details: detailsParts.join('\n'),
      location: location,
      ctz: timezone,
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
  }

  global.AzureDate = {
    addDaysToDateParts: addDaysToDateParts,
    buildWeddingMonthCalendar: buildWeddingMonthCalendar,
    calculateCountdownState: calculateCountdownState,
    computeDerivedSchedule: computeDerivedSchedule,
    computeSeedMessageTimestamp: computeSeedMessageTimestamp,
    createDateParts: createDateParts,
    formatEventTimeRange: formatEventTimeRange,
    formatLongIndonesianDate: formatLongIndonesianDate,
    formatRelativeIndonesianTime: formatRelativeIndonesianTime,
    formatShortDotDate: formatShortDotDate,
    formatShortTextDate: formatShortTextDate,
    getDateDisplayParts: getDateDisplayParts,
    getLoveStoryMomentYear: getLoveStoryMomentYear,
    getTodayInTimezone: getTodayInTimezone,
    toTimezoneTimestamp: toTimezoneTimestamp,
    sanitizeGuestName: sanitizeGuestName,
    parseGuestFromUrl: parseGuestFromUrl,
    buildGoogleCalendarUrl: buildGoogleCalendarUrl,
  };
})(window);
