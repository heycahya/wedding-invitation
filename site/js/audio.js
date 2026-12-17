// Kontrol musik latar MP3 + fallback WebAudio synth ambient editorial
(function (global) {
  'use strict';

  var seedData = global.AZURE_SEED;

  var AMBIENT_CHORDS = [
    {
      pad: [130.81, 196, 246.94, 293.66],
      melody: [523.25, 659.25, 587.33, 493.88],
    },
    {
      pad: [123.47, 196, 246.94, 293.66],
      melody: [493.88, 587.33, 659.25, 587.33],
    },
    {
      pad: [110, 164.81, 196, 261.63],
      melody: [440, 523.25, 587.33, 523.25],
    },
    {
      pad: [87.31, 174.61, 220, 261.63],
      melody: [440, 392, 523.25, 493.88],
    },
  ];

  function AudioManager() {
    this.audioEl = null;
    this.audioCtx = null;
    this.masterGain = null;
    this.compressor = null;
    this.synthTimer = null;
    this.chordIndex = 0;
    this.isPlaying = false;
    this.mode = 'none';
    this.localMp3Verified = null;
    this.listeners = new Set();

    if (typeof window !== 'undefined' && seedData.config.audio.enabled) {
      this.probeLocalMp3();
    }
  }

  AudioManager.prototype.probeLocalMp3 = async function () {
    try {
      var res = await fetch(seedData.config.audio.src, { method: 'HEAD' });
      var contentType = res.headers.get('content-type') || '';
      this.localMp3Verified = Boolean(res.ok && contentType.toLowerCase().indexOf('audio/') === 0);
    } catch (_e) {
      this.localMp3Verified = false;
    }
  };

  AudioManager.prototype.getState = function () {
    return {
      isPlaying: this.isPlaying,
      mode: this.mode,
      title: seedData.config.audio.title,
    };
  };

  AudioManager.prototype.subscribe = function (listener) {
    var self = this;
    this.listeners.add(listener);
    listener(this.getState());
    return function () {
      self.listeners.delete(listener);
    };
  };

  AudioManager.prototype.notify = function () {
    var state = this.getState();
    this.listeners.forEach(function (fn) {
      fn(state);
    });
  };

  AudioManager.prototype.startFromUserGesture = function () {
    var self = this;
    if (!seedData.config.audio.enabled || !seedData.config.audio.autoPlayOnOpen) {
      return;
    }
    this.ensureAndUnlockAudioContextSync();

    if (this.localMp3Verified === true) {
      this.tryPlayHtmlAudioWithFallback();
      return;
    }

    if (seedData.config.audio.fallbackSynth) {
      this.startAmbientSynth();
    }

    if (this.localMp3Verified === null) {
      this.probeLocalMp3().then(function () {
        if (self.localMp3Verified && self.isPlaying) {
          self.stopAmbientSynth();
          self.tryPlayHtmlAudioWithFallback();
        }
      });
    }
  };

  AudioManager.prototype.ensureAndUnlockAudioContextSync = function () {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.audioCtx) {
        var AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          this.audioCtx = new AudioContextClass();
          var now = this.audioCtx.currentTime;
          this.masterGain = this.audioCtx.createGain();
          this.masterGain.gain.setValueAtTime(0.65, now);

          if (typeof this.audioCtx.createDynamicsCompressor === 'function') {
            this.compressor = this.audioCtx.createDynamicsCompressor();
            this.compressor.threshold.setValueAtTime(-14, now);
            this.compressor.knee.setValueAtTime(18, now);
            this.compressor.ratio.setValueAtTime(4, now);
            this.compressor.attack.setValueAtTime(0.015, now);
            this.compressor.release.setValueAtTime(0.25, now);
            this.masterGain.connect(this.compressor);
            this.compressor.connect(this.audioCtx.destination);
          } else {
            this.masterGain.connect(this.audioCtx.destination);
          }
        }
      }
      if (this.audioCtx) {
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume();
        }
        var silentBuffer = this.audioCtx.createBuffer(1, 1, 22050);
        var source = this.audioCtx.createBufferSource();
        source.buffer = silentBuffer;
        source.connect(this.audioCtx.destination);
        source.start(0);
      }
    } catch (_e) {
      // Abaikan jika WebAudio diblokir browser
    }
    return this.audioCtx;
  };

  AudioManager.prototype.tryPlayHtmlAudioWithFallback = function () {
    var self = this;
    try {
      if (!this.audioEl) {
        this.audioEl = new Audio(seedData.config.audio.src);
        this.audioEl.loop = seedData.config.audio.loop;
        this.audioEl.preload = 'auto';
        this.audioEl.volume = 0.75;
      }
      var playPromise = this.audioEl.play();
      this.mode = 'mp3';
      this.isPlaying = true;
      this.notify();

      if (playPromise !== undefined) {
        playPromise.catch(function () {
          self.localMp3Verified = false;
          if (seedData.config.audio.fallbackSynth) {
            self.startAmbientSynth();
          } else {
            self.isPlaying = false;
            self.notify();
          }
        });
      }
    } catch (_e) {
      if (seedData.config.audio.fallbackSynth) {
        this.startAmbientSynth();
      }
    }
  };

  AudioManager.prototype.startAmbientSynth = function () {
    var self = this;
    var ctx = this.ensureAndUnlockAudioContextSync();
    if (!ctx || !this.masterGain) {
      this.isPlaying = false;
      this.notify();
      return;
    }

    if (this.synthTimer !== null) {
      window.clearInterval(this.synthTimer);
      this.synthTimer = null;
    }

    var now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.01, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.75, now + 0.6);

    this.mode = 'synth';
    this.isPlaying = true;
    this.notify();

    this.triggerAmbientBar();
    this.synthTimer = window.setInterval(function () {
      if (self.isPlaying && self.mode === 'synth') {
        self.triggerAmbientBar();
      }
    }, 3600);
  };

  AudioManager.prototype.triggerAmbientBar = function () {
    var self = this;
    if (!this.audioCtx || !this.masterGain || !this.isPlaying) return;
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    var ctx = this.audioCtx;
    var now = ctx.currentTime;
    var chord = AMBIENT_CHORDS[this.chordIndex % AMBIENT_CHORDS.length];
    this.chordIndex += 1;

    var padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(950, now);
    padFilter.connect(this.masterGain);

    chord.pad.forEach(function (freq, idx) {
      var osc = ctx.createOscillator();
      var noteGain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      noteGain.gain.setValueAtTime(1e-3, now);
      noteGain.gain.linearRampToValueAtTime(0.11, now + 0.9);
      noteGain.gain.exponentialRampToValueAtTime(1e-3, now + 3.55);
      osc.connect(noteGain);
      noteGain.connect(padFilter);
      osc.start(now);
      osc.stop(now + 3.6);
    });

    chord.melody.forEach(function (freq, stepIdx) {
      var noteStart = now + stepIdx * 0.85;
      var osc = ctx.createOscillator();
      var bellGain = ctx.createGain();
      var bellFilter = ctx.createBiquadFilter();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteStart);
      bellFilter.type = 'lowpass';
      bellFilter.frequency.setValueAtTime(1600, noteStart);
      bellGain.gain.setValueAtTime(1e-4, noteStart);
      bellGain.gain.linearRampToValueAtTime(0.095, noteStart + 0.06);
      bellGain.gain.exponentialRampToValueAtTime(8e-4, noteStart + 1.45);
      osc.connect(bellFilter);
      bellFilter.connect(bellGain);
      bellGain.connect(self.masterGain);
      osc.start(noteStart);
      osc.stop(noteStart + 1.5);
    });
  };

  AudioManager.prototype.stopAmbientSynth = function () {
    if (this.synthTimer !== null) {
      window.clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    if (this.audioCtx && this.masterGain) {
      var now = this.audioCtx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(1e-4, now + 0.25);
    }
  };

  AudioManager.prototype.togglePlayPause = function () {
    this.ensureAndUnlockAudioContextSync();
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    this.play();
    return true;
  };

  AudioManager.prototype.play = function () {
    if (this.localMp3Verified === true) {
      this.tryPlayHtmlAudioWithFallback();
    } else if (seedData.config.audio.fallbackSynth) {
      this.startAmbientSynth();
    }
  };

  AudioManager.prototype.pause = function () {
    this.isPlaying = false;
    if (this.mode === 'mp3' && this.audioEl) {
      this.audioEl.pause();
    } else if (this.mode === 'synth') {
      this.stopAmbientSynth();
    }
    this.notify();
  };

  global.AzureAudio = new AudioManager();
})(window);
