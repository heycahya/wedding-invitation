// Penyimpanan lokal RSVP & Ucapan dengan fallback memori in-memory
(function (global) {
  'use strict';

  var seedData = global.AZURE_SEED;
  var AzureDate = global.AzureDate;

  function StorageAdapter() {
    this.memoryFallback = new Map();
    this.listeners = new Set();
    this.namespace = seedData.meta.seedId;
  }

  Object.defineProperty(StorageAdapter.prototype, 'rsvpKey', {
    get: function () {
      return this.namespace + ':rsvp_entries';
    },
  });

  Object.defineProperty(StorageAdapter.prototype, 'userGuestbookKey', {
    get: function () {
      return this.namespace + ':guestbook_user_entries';
    },
  });

  StorageAdapter.prototype.readRaw = function (key) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        var val = window.localStorage.getItem(key);
        if (val !== null) return val;
      }
    } catch (_e) {
      // Abaikan jika localStorage diblokir mode private
    }
    return this.memoryFallback.has(key) ? this.memoryFallback.get(key) : null;
  };

  StorageAdapter.prototype.writeRaw = function (key, value) {
    this.memoryFallback.set(key, value);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch (_e) {
      // Fallback aman tetap di memoryFallback
    }
  };

  StorageAdapter.prototype.subscribe = function (listener) {
    var self = this;
    this.listeners.add(listener);
    return function () {
      self.listeners.delete(listener);
    };
  };

  StorageAdapter.prototype.notify = function () {
    this.listeners.forEach(function (fn) {
      fn();
    });
  };

  StorageAdapter.prototype.getSeedGuestbookEntries = function () {
    var now = new Date();
    var entries = seedData.guestbook.messages.map(function (msg) {
      return {
        id: msg.id,
        name: msg.name,
        message: msg.message,
        createdAt: AzureDate.computeSeedMessageTimestamp(
          msg.daysAgo,
          msg.time,
          seedData.schedule.timezone,
          now
        ),
        isFromUser: false,
      };
    });
    return entries.sort(function (a, b) {
      return b.createdAt - a.createdAt;
    });
  };

  StorageAdapter.prototype.getUserGuestbookEntries = function () {
    var raw = this.readRaw(this.userGuestbookKey);
    if (!raw) return [];
    try {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.sort(function (a, b) {
          return b.createdAt - a.createdAt;
        });
      }
    } catch (_e) {
      // Abaikan JSON rusak
    }
    return [];
  };

  StorageAdapter.prototype.getAllGuestbookEntries = function () {
    return this.getUserGuestbookEntries().concat(this.getSeedGuestbookEntries());
  };

  StorageAdapter.prototype.addGuestbookEntry = function (nameInput, messageInput) {
    var cleanName = AzureDate.sanitizeGuestName(
      nameInput,
      seedData.config.guestNameMaxLength
    ).cleanName;
    var cleanMessage = String(messageInput || '')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .replace(/<[^>]*>/g, '')
      .trim()
      .slice(0, seedData.guestbook.maxMessageLength);

    var newEntry = {
      id: 'gb-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      name: cleanName || 'Tamu Undangan',
      message: cleanMessage,
      createdAt: Date.now(),
      isFromUser: true,
    };

    var existing = this.getUserGuestbookEntries();
    this.writeRaw(this.userGuestbookKey, JSON.stringify([newEntry].concat(existing)));
    this.notify();
    return newEntry;
  };

  StorageAdapter.prototype.getRsvpSubmissions = function () {
    var raw = this.readRaw(this.rsvpKey);
    if (!raw) return [];
    try {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    } catch (_e) {
      // Abaikan JSON rusak
    }
    return [];
  };

  StorageAdapter.prototype.saveRsvpSubmission = function (input) {
    var cleanName = AzureDate.sanitizeGuestName(
      input.name,
      seedData.config.guestNameMaxLength
    ).cleanName;
    var cleanMessage = String(input.message || '')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .replace(/<[^>]*>/g, '')
      .trim()
      .slice(0, seedData.guestbook.maxMessageLength);

    var finalGuests =
      input.attendance === 'no'
        ? 0
        : Math.min(seedData.rsvp.maxGuests, Math.max(1, Number(input.guests) || 1));

    var submission = {
      id: 'rsvp-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      name: cleanName,
      attendance: input.attendance,
      guests: finalGuests,
      message: cleanMessage,
      createdAt: Date.now(),
    };

    var existing = this.getRsvpSubmissions();
    this.writeRaw(this.rsvpKey, JSON.stringify([submission].concat(existing)));

    if (cleanMessage.length > 0) {
      this.addGuestbookEntry(cleanName, cleanMessage);
    } else {
      this.notify();
    }
    return submission;
  };

  global.AzureStorage = new StorageAdapter();
})(window);
