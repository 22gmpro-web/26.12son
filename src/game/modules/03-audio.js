      // =========================================================================
      // 2. WEB AUDIO API PROCEDURAL SOUND ENGINE
      // =========================================================================
      function haptic(pattern) {
        try {
          if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
          if (typeof sound !== 'undefined' && sound && sound.bgPaused) return;
          if (state.vibrationEnabled && navigator && typeof navigator.vibrate === 'function') {
            navigator.vibrate(pattern);
          }
        } catch (_) {}
      }

      class SoundEngine {
        constructor() {
          this.ctx = null;
          this.master = null;
          this.muted = false;
          this.musicMuted = false;
          this.musicTimer = null;
          this.musicStep = 0;
          this.lastOrbPing = 0;
          this.lastWindPop = 0;
          this.noiseBuffers = null;
          this.voiceBuffers = {};
          this.voiceLoading = {};
          this.heroVoiceBuffers = {};
          this.heroVoicePromises = {};
          this.nickVoiceBuffers = {};
          this.nickVoicePromises = {};
          this.voiceToken = 0;
          this.activeVoiceSrc = null;
          this.activeDragonVoiceSrc = null;
          this.activeDragonVoiceEndAt = 0;
          this.activeVoiceNodes = null;
          this.activeNickHtmlAudio = null;
          this.lastVoicePlayedAt = 0;
          this.lastVoiceRank = 0;
          this.lastLegendVoiceAt = 0;
          this.bgPaused = false;
          this._sfxCooldowns = {};
          this._activeSfxCount = 0;
          this.maxConcurrentSfx = 18;
          this._goldTickNode = null;
        }

        _canPlaySfx(tag, cooldownMs = 0) {
          if (this.muted || this.bgPaused || !this.ctx || this.ctx.state !== 'running') return false;
          if (this._activeSfxCount >= this.maxConcurrentSfx) return false;
          if (cooldownMs > 0) {
            const nowMs = performance.now();
            const prev = this._sfxCooldowns[tag] || 0;
            if (nowMs - prev < cooldownMs) return false;
            this._sfxCooldowns[tag] = nowMs;
          }
          return true;
        }

        setBackgroundPaused(paused) {
          const next = Boolean(paused);
          if (this.bgPaused === next) return;
          this.bgPaused = next;
          if (next) {
            try { this._haltActiveVoiceOnly(); } catch (_) {}
            try { this.stopGoldTick(); } catch (_) {}
            try {
              if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate(0);
            } catch (_) {}
            if (this.musicTimer) {
              clearInterval(this.musicTimer);
              this.musicTimer = null;
            }
            if (this.ctx && this.ctx.state === 'running') {
              this.ctx.suspend().catch(() => {});
            }
          } else {
            if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
            if (this.ctx && this.ctx.state === 'suspended') {
              this.ctx.resume().catch(() => {});
            }
            if (this.ctx && !this.musicMuted) {
              this.startAmbientMusic();
            }
          }
        }

        unlock() {
          if (this.bgPaused || (typeof document !== 'undefined' && document.visibilityState === 'hidden')) return;
          if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            this.ctx = new AudioCtx();

            // Master limiter/compressor keeps hits crisp and punchy without clipping
            const comp = this.ctx.createDynamicsCompressor();
            comp.threshold.setValueAtTime(-16, this.ctx.currentTime);
            comp.knee.setValueAtTime(18, this.ctx.currentTime);
            comp.ratio.setValueAtTime(4, this.ctx.currentTime);
            comp.attack.setValueAtTime(0.004, this.ctx.currentTime);
            comp.release.setValueAtTime(0.14, this.ctx.currentTime);

            const masterGain = this.ctx.createGain();
            masterGain.gain.setValueAtTime(0.92, this.ctx.currentTime);
            comp.connect(masterGain);
            masterGain.connect(this.ctx.destination);
            this.master = comp;
            this._initNoiseBuffers();
            this._initReverb();
          }
          if (this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
          this.startAmbientMusic();
          // Only preload in-game combo/dragon WAVs during gameplay so menus never stall the HTTP pool
          if (typeof state !== 'undefined' && state.screen === 'PLAYING') {
            this.preloadVoices();
          } else {
            this.preloadHeroVoicesOnly();
          }
        }

        _isValidWavBuffer(arr) {
          if (!arr || arr.byteLength <= 44) return false;
          const b = new Uint8Array(arr, 0, 4);
          // Accept WAV ('RIFF'), MP3 with ID3 tag ('ID3'), or raw MPEG audio frame sync (0xFF 0xE0+)
          const isWav = b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46;
          const isId3 = b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33;
          const isMpeg = b[0] === 0xff && (b[1] & 0xe0) === 0xe0;
          return isWav || isId3 || isMpeg;
        }

        _fetchWavArrayBuffer(url, timeoutMs = 6000) {
          const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
          return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
            .then((res) => {
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              return res.arrayBuffer();
            })
            .then((arr) => {
              if (!this._isValidWavBuffer(arr)) {
                throw new Error('Invalid WAV header');
              }
              return arr;
            })
            .finally(() => {
              if (timer) clearTimeout(timer);
            });
        }

        _loadAudioWithFallback(primaryUrl, fallbackUrl) {
          return this._fetchWavArrayBuffer(primaryUrl).catch(() => {
            if (!fallbackUrl) throw new Error('Audio load failed');
            return this._fetchWavArrayBuffer(fallbackUrl);
          });
        }

        _decodeVoiceCached(storeBuffers, storePromises, key, primaryUrl, fallbackUrl) {
          if (!this.ctx) return Promise.reject(new Error('No AudioContext'));
          if (storeBuffers[key]) return Promise.resolve(storeBuffers[key]);
          if (storePromises[key]) return storePromises[key];
          const job = this._loadAudioWithFallback(primaryUrl, fallbackUrl)
            .then((arr) => this.ctx.decodeAudioData(arr))
            .then((buf) => {
              if (!buf) throw new Error('Decode returned empty buffer');
              storeBuffers[key] = buf;
              return buf;
            })
            .finally(() => {
              delete storePromises[key];
            });
          storePromises[key] = job;
          return job;
        }

        _ensureCtxRunning(timeoutMs = 240) {
          this.unlock();
          if (!this.ctx) return Promise.resolve(false);
          if (this.ctx.state === 'running') return Promise.resolve(true);
          return new Promise((resolve) => {
            let done = false;
            const finish = (ok) => {
              if (done) return;
              done = true;
              clearTimeout(timer);
              resolve(Boolean(ok));
            };
            const timer = setTimeout(() => finish(this.ctx && this.ctx.state === 'running'), timeoutMs);
            try {
              const p = this.ctx.resume();
              if (p && typeof p.then === 'function') {
                p.then(() => finish(this.ctx && this.ctx.state === 'running')).catch(() => finish(false));
              } else {
                finish(this.ctx && this.ctx.state === 'running');
              }
            } catch (_) {
              finish(false);
            }
          });
        }

        preloadHeroVoicesOnly() {
          if (!this.ctx) return;
          if (!this.heroVoiceBuffers) this.heroVoiceBuffers = {};
          if (!this.heroVoicePromises) this.heroVoicePromises = {};
          const l = (typeof state !== 'undefined' && (state.lang === 'tr' || state.lang === 'de' || state.lang === 'fr')) ? state.lang : 'en';
          for (const h of ['helaine', 'ban']) {
            for (const idx of [1, 2, 3]) {
              const key = `${h}_${l}_${idx}`;
              if (this.heroVoiceBuffers[key] || this.heroVoicePromises[key]) continue;
              this._decodeVoiceCached(
                this.heroVoiceBuffers,
                this.heroVoicePromises,
                key,
                `./assets/audio/hero/hero_${key}.mp3?v=3`,
                `/api/hero-select-voice/${h}/${l}/${idx}?v=2`
              ).catch(() => {});
            }
          }
        }

        preloadVoices() {
          if (!this.ctx) return;
          for (let rank = 1; rank <= 6; rank++) {
            if (this.voiceBuffers[rank] || this.voiceLoading[rank]) continue;
            this.voiceLoading[rank] = true;
            this._loadAudioWithFallback(`./assets/audio/combo_${rank}.mp3?v=3`, `/api/voice/${rank}`)
              .then((arr) => this.ctx.decodeAudioData(arr))
              .then((buf) => {
                this.voiceBuffers[rank] = buf;
              })
              .catch((err) => {
                console.warn(`Voice preload skipped for rank ${rank}:`, err && err.message ? err.message : err);
              })
              .finally(() => {
                delete this.voiceLoading[rank];
              });
          }
          // Preload Helaine & Ban cinematic voice lines (deduplicated)
          this.preloadHeroVoicesOnly();
          // Preload stage-specific dragon attack voices for the active language (HD studio mastered MP3s)
          this.preloadDragonVoices();
        }

        _getDragonVoiceLang() {
          const l = (typeof state !== 'undefined' && state.lang) ? state.lang : 'en';
          return (l === 'tr' || l === 'de' || l === 'fr') ? l : 'en';
        }

        _resolveDragonVoicePath(key, langCode) {
          const all15 = { air_0:1, air_1:1, air_2:1, fire_0:1, fire_1:1, fire_2:1, lightning_0:1, lightning_1:1, lightning_2:1, water_0:1, water_1:1, water_2:1, earth_0:1, earth_1:1, earth_2:1 };
          const avail = {
            tr: all15,
            en: all15,
            de: all15,
            fr: all15
          };
          const l = (langCode === 'tr' || langCode === 'de' || langCode === 'fr') ? langCode : 'en';
          const useLang = (avail[l] && avail[l][key]) ? l : (avail.en[key] ? 'en' : 'tr');
          return { cacheKey: `${useLang}_${key}`, url: `./assets/audio/dragons/${useLang}/${key}.mp3?v=10` };
        }

        preloadDragonVoices(langCode) {
          if (!this.ctx) return;
          if (!this.dragonVoiceBuffers) this.dragonVoiceBuffers = {};
          if (!this.dragonVoiceLoading) this.dragonVoiceLoading = {};
          const l = langCode || this._getDragonVoiceLang();
          for (const prefix of ['water', 'earth', 'fire', 'lightning', 'air']) {
            for (const st of [0, 1, 2]) {
              const key = `${prefix}_${st}`;
              const { cacheKey, url } = this._resolveDragonVoicePath(key, l);
              if (this.dragonVoiceBuffers[cacheKey] || this.dragonVoiceLoading[cacheKey]) continue;
              this.dragonVoiceLoading[cacheKey] = true;
              fetch(url)
                .then((res) => (res.ok ? res.arrayBuffer() : null))
                .then((arr) => (arr ? this.ctx.decodeAudioData(arr) : null))
                .then((buf) => {
                  if (buf) this.dragonVoiceBuffers[cacheKey] = buf;
                })
                .catch(() => {})
                .finally(() => {
                  delete this.dragonVoiceLoading[cacheKey];
                });
            }
          }
        }

        preloadCoreAudioWithProgress(onOneDone) {
          const tick = () => { try { if (typeof onOneDone === 'function') onOneDone(); } catch (_) {} };
          const tasks = [];
          const hasCtx = Boolean(this.ctx && typeof this.ctx.decodeAudioData === 'function');
          if (!this.dragonVoiceBuffers) this.dragonVoiceBuffers = {};
          if (!this.dragonVoiceLoading) this.dragonVoiceLoading = {};
          const activeLang = this._getDragonVoiceLang();

          // 6 Combo voice WAVs
          for (let rank = 1; rank <= 6; rank++) {
            if (this.voiceBuffers[rank]) {
              tick();
              continue;
            }
            const p = this._loadAudioWithFallback(`./assets/audio/combo_${rank}.mp3?v=3`, `/api/voice/${rank}`)
              .then((arr) => (hasCtx && arr ? this.ctx.decodeAudioData(arr) : null))
              .then((buf) => { if (buf) this.voiceBuffers[rank] = buf; })
              .catch(() => {})
              .finally(() => {
                delete this.voiceLoading[rank];
                tick();
              });
            this.voiceLoading[rank] = true;
            tasks.push(p);
          }

          // 15 Dragon attack voiceovers (5 elements x 3 evolution stages, localized HD studio MP3s)
          for (const prefix of ['water', 'earth', 'fire', 'lightning', 'air']) {
            for (const st of [0, 1, 2]) {
              const key = `${prefix}_${st}`;
              const { cacheKey, url } = this._resolveDragonVoicePath(key, activeLang);
              if (this.dragonVoiceBuffers[cacheKey]) {
                tick();
                continue;
              }
              this.dragonVoiceLoading[cacheKey] = true;
              const p = fetch(url)
                .then((res) => (res.ok ? res.arrayBuffer() : null))
                .then((arr) => (hasCtx && arr ? this.ctx.decodeAudioData(arr) : null))
                .then((buf) => { if (buf) this.dragonVoiceBuffers[cacheKey] = buf; })
                .catch(() => {})
                .finally(() => {
                  delete this.dragonVoiceLoading[cacheKey];
                  tick();
                });
              tasks.push(p);
            }
          }

          // Also kick off hero cinematic voice lines
          try { this.preloadHeroVoicesOnly(); } catch (_) {}
          return Promise.all(tasks);
        }

        playDragonAttackVoice(petId, stage = 0) {
          if (this.muted || this.bgPaused) return;
          this.unlock();
          if (!this.ctx) return;
          const meta = DRAGON_FLY_META[petId];
          if (!meta) return;
          const st = Math.max(0, Math.min(2, stage | 0));
          const key = `${meta.prefix}_${st}`;
          const { cacheKey, url } = this._resolveDragonVoicePath(key, this._getDragonVoiceLang());
          if (!this.dragonVoiceBuffers) this.dragonVoiceBuffers = {};

          const playBuf = (buf) => {
            try {
              if (this.activeVoiceSrc) {
                try { this.activeVoiceSrc.stop(); } catch (_) {}
                this.activeVoiceSrc = null;
              }
              if (this.activeDragonVoiceSrc) {
                try { this.activeDragonVoiceSrc.stop(); } catch (_) {}
                this.activeDragonVoiceSrc = null;
              }
              const src = this.ctx.createBufferSource();
              src.buffer = buf;
              const isAir = petId === 'air_dragon';
              // Uniform balanced studio loudness across ALL 5 dragons & ALL 3 stages!
              const gain = this.ctx.createGain();
              gain.gain.setValueAtTime(1.18, this.ctx.currentTime);
              src.connect(gain);
              gain.connect(this._out());

              // Subtle ethereal air echo without boosting overall loudness above other dragons
              if (isAir) {
                const echo = this.ctx.createDelay(0.25);
                echo.delayTime.setValueAtTime(st === 2 ? 0.13 : 0.09, this.ctx.currentTime);
                const echoGain = this.ctx.createGain();
                echoGain.gain.setValueAtTime(st === 2 ? 0.18 : 0.14, this.ctx.currentTime);
                const echoFilter = this.ctx.createBiquadFilter();
                echoFilter.type = 'bandpass';
                echoFilter.frequency.setValueAtTime(1150, this.ctx.currentTime);
                echoFilter.Q.setValueAtTime(0.8, this.ctx.currentTime);
                gain.connect(echo);
                echo.connect(echoFilter);
                echoFilter.connect(echoGain);
                echoGain.connect(this._out());
                if (this.reverb) echoGain.connect(this.reverb);
              }

              if (this.reverb) {
                const send = this.ctx.createGain();
                send.gain.setValueAtTime(st === 2 ? 0.24 : st === 1 ? 0.18 : 0.14, this.ctx.currentTime);
                gain.connect(send);
                send.connect(this.reverb);
              }
              this.activeDragonVoiceSrc = src;
              this.activeDragonVoiceEndAt = performance.now() + ((buf.duration || 2.5) * 1000) + 120;
              src.onended = () => {
                if (this.activeDragonVoiceSrc === src) {
                  this.activeDragonVoiceSrc = null;
                  this.activeDragonVoiceEndAt = 0;
                }
              };
              src.start(0);
            } catch (_) {}
          };

          if (this.dragonVoiceBuffers[cacheKey]) {
            playBuf(this.dragonVoiceBuffers[cacheKey]);
          } else {
            fetch(url)
              .then((res) => (res.ok ? res.arrayBuffer() : null))
              .then((arr) => (arr ? this.ctx.decodeAudioData(arr) : null))
              .then((buf) => {
                if (buf) {
                  this.dragonVoiceBuffers[cacheKey] = buf;
                  playBuf(buf);
                }
              })
              .catch(() => {});
          }
        }

        playHeroVoice(heroId, idx, langCode) {
          if (this.muted || this.bgPaused) return;
          if (typeof state !== 'undefined' && (state.screen === 'NICKNAME' || state.screen === 'AUTH')) return;
          if (!this.heroVoiceBuffers) this.heroVoiceBuffers = {};
          if (!this.heroVoicePromises) this.heroVoicePromises = {};
          this.stopNickVoice();
          const token = this.voiceToken;
          const h = heroId === 'ban' ? 'ban' : 'helaine';
          const rawLang = langCode || (typeof state !== 'undefined' ? state.lang : 'en');
          const l = (rawLang === 'tr' || rawLang === 'de' || rawLang === 'fr') ? rawLang : 'en';
          const i = (idx >= 1 && idx <= 3) ? idx : 1;
          const key = `${h}_${l}_${i}`;
          const primaryUrl = `./assets/audio/hero/hero_${key}.mp3?v=3`;
          const fallbackUrl = `/api/hero-select-voice/${h}/${l}/${i}?v=2`;
          const isAllowed = () => (
            token === this.voiceToken &&
            !(typeof state !== 'undefined' && (state.screen === 'NICKNAME' || state.screen === 'AUTH'))
          );

          const playHtmlFallback = () => {
            if (!isAllowed()) return;
            try {
              this._haltActiveVoiceOnly();
              const audio = new Audio(primaryUrl);
              audio.volume = 0.96;
              this.activeNickHtmlAudio = audio;
              audio.onended = () => { if (this.activeNickHtmlAudio === audio) this.activeNickHtmlAudio = null; };
              audio.onerror = () => { if (this.activeNickHtmlAudio === audio) this.activeNickHtmlAudio = null; };
              const p = audio.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            } catch (_) {}
          };

          const playBuf = (buf) => {
            if (!isAllowed()) return;
            try {
              this._haltActiveVoiceOnly();
              const src = this.ctx.createBufferSource();
              src.buffer = buf;
              const eq = this.ctx.createBiquadFilter();
              eq.type = 'highshelf';
              eq.frequency.setValueAtTime(3800, this.ctx.currentTime);
              eq.gain.setValueAtTime(0.8, this.ctx.currentTime);
              const warmth = this.ctx.createBiquadFilter();
              warmth.type = 'lowshelf';
              warmth.frequency.setValueAtTime(180, this.ctx.currentTime);
              warmth.gain.setValueAtTime(0.6, this.ctx.currentTime);
              const gain = this.ctx.createGain();
              gain.gain.setValueAtTime(1.12, this.ctx.currentTime);
              const send = this.reverb ? this.ctx.createGain() : null;
              src.connect(warmth);
              warmth.connect(eq);
              eq.connect(gain);
              gain.connect(this._out());
              if (send && this.reverb) {
                send.gain.setValueAtTime(0.14, this.ctx.currentTime);
                gain.connect(send);
                send.connect(this.reverb);
              }
              this.activeVoiceSrc = src;
              this.activeVoiceNodes = send ? [warmth, eq, gain, send] : [warmth, eq, gain];
              src.onended = () => {
                if (this.activeVoiceSrc === src) {
                  this.activeVoiceSrc = null;
                  this.activeVoiceNodes = null;
                }
              };
              src.start(0);
            } catch (_) {
              playHtmlFallback();
            }
          };

          this._ensureCtxRunning(240).then((ready) => {
            if (!isAllowed()) return;
            if (!ready || !this.ctx || this.ctx.state !== 'running') {
              playHtmlFallback();
              return;
            }
            if (this.heroVoiceBuffers[key]) {
              playBuf(this.heroVoiceBuffers[key]);
              return;
            }
            this._decodeVoiceCached(
              this.heroVoiceBuffers,
              this.heroVoicePromises,
              key,
              primaryUrl,
              fallbackUrl
            )
              .then((buf) => playBuf(buf))
              .catch(() => playHtmlFallback());
          });
        }

        preloadHeroSelectVoices(langCode) {
          if (!this.ctx) return;
          if (!this.heroVoiceBuffers) this.heroVoiceBuffers = {};
          if (!this.heroVoicePromises) this.heroVoicePromises = {};
          const l = (langCode === 'tr' || langCode === 'de' || langCode === 'fr') ? langCode : 'en';
          const jobs = [];
          for (const h of ['helaine', 'ban']) {
            for (const idx of [1, 2, 3]) {
              const key = `${h}_${l}_${idx}`;
              if (this.heroVoiceBuffers[key]) continue;
              if (this.heroVoicePromises[key]) { jobs.push(this.heroVoicePromises[key]); continue; }
              const p = this._decodeVoiceCached(
                this.heroVoiceBuffers,
                this.heroVoicePromises,
                key,
                `./assets/audio/hero/hero_${key}.mp3?v=3`,
                `/api/hero-select-voice/${h}/${l}/${idx}?v=2`
              ).catch(() => {});
              jobs.push(p);
            }
          }
          return Promise.allSettled(jobs);
        }

        preloadNickVoices(heroId, langCode) {
          if (!this.ctx) return;
          if (!this.nickVoiceBuffers) this.nickVoiceBuffers = {};
          if (!this.nickVoicePromises) this.nickVoicePromises = {};
          const h = heroId === 'ban' ? 'ban' : 'helaine';
          const l = (langCode === 'tr' || langCode === 'de' || langCode === 'fr') ? langCode : 'en';
          for (const idx of [1, 2, 3]) {
            const key = `${h}_${l}_${idx}`;
            if (this.nickVoiceBuffers[key] || this.nickVoicePromises[key]) continue;
            this._decodeVoiceCached(
              this.nickVoiceBuffers,
              this.nickVoicePromises,
              key,
              `./assets/audio/nick/nick_${key}.mp3?v=3`,
              `/api/nick-voice/${h}/${l}/${idx}`
            ).catch(() => {});
          }
          const airKey = `air_reserved_${l}`;
          if (!this.nickVoiceBuffers[airKey] && !this.nickVoicePromises[airKey]) {
            this._decodeVoiceCached(
              this.nickVoiceBuffers,
              this.nickVoicePromises,
              airKey,
              `./assets/audio/nick/${airKey}.mp3?v=3`,
              `/api/air-reserved-voice/${l}`
            ).catch(() => {});
          }
        }

        _haltActiveVoiceOnly() {
          if (this.activeVoiceSrc) {
            const s = this.activeVoiceSrc;
            this.activeVoiceSrc = null;
            try { s.onended = null; s.stop(); } catch (_) {}
            try { s.disconnect(); } catch (_) {}
          }
          if (this.activeDragonVoiceSrc) {
            const d = this.activeDragonVoiceSrc;
            this.activeDragonVoiceSrc = null;
            this.activeDragonVoiceEndAt = 0;
            try { d.onended = null; d.stop(); } catch (_) {}
            try { d.disconnect(); } catch (_) {}
          }
          if (this.activeVoiceNodes) {
            const nodes = this.activeVoiceNodes;
            this.activeVoiceNodes = null;
            for (let k = 0; k < nodes.length; k++) {
              try { nodes[k].disconnect(); } catch (_) {}
            }
          }
          if (this.activeNickHtmlAudio) {
            const a = this.activeNickHtmlAudio;
            this.activeNickHtmlAudio = null;
            try { a.onplay = null; a.onended = null; a.onerror = null; a.pause(); a.currentTime = 0; } catch (_) {}
          }
          if (typeof dom !== 'undefined' && dom.nickReplayBtn) {
            dom.nickReplayBtn.classList.remove('speaking');
          }
        }

        stopNickVoice() {
          this.voiceToken = (this.voiceToken || 0) + 1;
          this._haltActiveVoiceOnly();
        }

        playNickVoice(heroId, langCode, idx, onBlocked) {
          this.stopNickVoice();
          if (this.muted || this.bgPaused) return;
          const token = this.voiceToken;
          if (!this.nickVoiceBuffers) this.nickVoiceBuffers = {};
          if (!this.nickVoicePromises) this.nickVoicePromises = {};
          const h = heroId === 'ban' ? 'ban' : 'helaine';
          const l = (langCode === 'tr' || langCode === 'de' || langCode === 'fr') ? langCode : 'en';
          const i = (idx >= 1 && idx <= 3) ? idx : 1;
          const key = `${h}_${l}_${i}`;
          const isAllowed = () => (
            token === this.voiceToken &&
            !(typeof state !== 'undefined' && state.screen !== 'NICKNAME')
          );
          const setSpeaking = (active) => {
            if (typeof dom !== 'undefined' && dom.nickReplayBtn) {
              dom.nickReplayBtn.classList.toggle('speaking', Boolean(active));
            }
          };
          const playHtmlFallback = () => {
            if (!isAllowed()) return;
            try {
              this._haltActiveVoiceOnly();
              const audio = new Audio(`./assets/audio/nick/nick_${key}.mp3?v=3`);
              audio.volume = 0.96;
              this.activeNickHtmlAudio = audio;
              audio.onplay = () => {
                if (this.activeNickHtmlAudio === audio) setSpeaking(true);
              };
              audio.onended = () => {
                if (this.activeNickHtmlAudio === audio) {
                  this.activeNickHtmlAudio = null;
                  setSpeaking(false);
                }
              };
              audio.onerror = () => {
                if (this.activeNickHtmlAudio === audio) {
                  this.activeNickHtmlAudio = null;
                  setSpeaking(false);
                }
              };
              const p = audio.play();
              if (p && typeof p.catch === 'function') {
                p.catch(() => {
                  if (this.activeNickHtmlAudio === audio) {
                    this.activeNickHtmlAudio = null;
                    setSpeaking(false);
                  }
                  if (isAllowed() && typeof onBlocked === 'function') onBlocked();
                });
              }
            } catch (_) {
              setSpeaking(false);
              if (isAllowed() && typeof onBlocked === 'function') onBlocked();
            }
          };
          const playBuf = (buf) => {
            if (!isAllowed()) return;
            try {
              this._haltActiveVoiceOnly();
              const src = this.ctx.createBufferSource();
              src.buffer = buf;
              const eq = this.ctx.createBiquadFilter();
              eq.type = 'highshelf';
              eq.frequency.setValueAtTime(3000, this.ctx.currentTime);
              eq.gain.setValueAtTime(2.6, this.ctx.currentTime);
              const gain = this.ctx.createGain();
              gain.gain.setValueAtTime(1.22, this.ctx.currentTime);
              const send = this.reverb ? this.ctx.createGain() : null;
              src.connect(eq);
              eq.connect(gain);
              gain.connect(this._out());
              if (send && this.reverb) {
                send.gain.setValueAtTime(0.22, this.ctx.currentTime);
                gain.connect(send);
                send.connect(this.reverb);
              }
              this.activeVoiceSrc = src;
              this.activeVoiceNodes = send ? [eq, gain, send] : [eq, gain];
              setSpeaking(true);
              src.onended = () => {
                if (this.activeVoiceSrc === src) {
                  this.activeVoiceSrc = null;
                  this.activeVoiceNodes = null;
                  setSpeaking(false);
                }
              };
              src.start(0);
            } catch (_) {
              playHtmlFallback();
            }
          };

          this._ensureCtxRunning(240).then((ready) => {
            if (!isAllowed()) return;
            if (!ready || !this.ctx || this.ctx.state !== 'running') {
              playHtmlFallback();
              return;
            }
            if (this.nickVoiceBuffers[key]) {
              playBuf(this.nickVoiceBuffers[key]);
              return;
            }
            this._decodeVoiceCached(
              this.nickVoiceBuffers,
              this.nickVoicePromises,
              key,
              `./assets/audio/nick/nick_${key}.mp3?v=3`,
              `/api/nick-voice/${h}/${l}/${i}`
            )
              .then((buf) => playBuf(buf))
              .catch(() => playHtmlFallback());
          });
        }

        playAirReservedVoice(langCode) {
          this.stopNickVoice();
          if (this.muted || this.bgPaused) return;
          const token = this.voiceToken;
          if (!this.nickVoiceBuffers) this.nickVoiceBuffers = {};
          if (!this.nickVoicePromises) this.nickVoicePromises = {};
          const l = (langCode === 'tr' || langCode === 'de' || langCode === 'fr') ? langCode : 'en';
          const airKey = `air_reserved_${l}`;

          const playHtmlFallback = () => {
            if (token !== this.voiceToken) return;
            try {
              this._haltActiveVoiceOnly();
              const audio = new Audio(`./assets/audio/nick/${airKey}.mp3?v=3`);
              audio.volume = 1.0;
              this.activeNickHtmlAudio = audio;
              audio.onended = () => { if (this.activeNickHtmlAudio === audio) this.activeNickHtmlAudio = null; };
              audio.onerror = () => { if (this.activeNickHtmlAudio === audio) this.activeNickHtmlAudio = null; };
              const p = audio.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            } catch (_) {}
          };

          const playBufEcho = (buf) => {
            if (token !== this.voiceToken) return;
            try {
              this._haltActiveVoiceOnly();
              const src = this.ctx.createBufferSource();
              src.buffer = buf;
              // Exact mythic sky-sovereign Air Dragon warmth + slap-delay echo + lush cavern reverb
              const eq = this.ctx.createBiquadFilter();
              eq.type = 'lowshelf';
              eq.frequency.setValueAtTime(190, this.ctx.currentTime);
              eq.gain.setValueAtTime(4.2, this.ctx.currentTime);
              const gain = this.ctx.createGain();
              gain.gain.setValueAtTime(1.42, this.ctx.currentTime);
              src.connect(eq);
              eq.connect(gain);
              gain.connect(this._out());

              const echo = this.ctx.createDelay(0.3);
              echo.delayTime.setValueAtTime(0.14, this.ctx.currentTime);
              const echoGain = this.ctx.createGain();
              echoGain.gain.setValueAtTime(0.32, this.ctx.currentTime);
              const echoFilter = this.ctx.createBiquadFilter();
              echoFilter.type = 'bandpass';
              echoFilter.frequency.setValueAtTime(1100, this.ctx.currentTime);
              echoFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);
              gain.connect(echo);
              echo.connect(echoFilter);
              echoFilter.connect(echoGain);
              echoGain.connect(this._out());
              if (this.reverb) echoGain.connect(this.reverb);

              const tracked = [eq, gain, echo, echoFilter, echoGain];
              if (this.reverb) {
                const send = this.ctx.createGain();
                send.gain.setValueAtTime(0.52, this.ctx.currentTime);
                gain.connect(send);
                send.connect(this.reverb);
                tracked.push(send);
              }
              this.activeVoiceSrc = src;
              this.activeVoiceNodes = tracked;
              src.onended = () => {
                if (this.activeVoiceSrc === src) {
                  this.activeVoiceSrc = null;
                  this.activeVoiceNodes = null;
                }
              };
              src.start(0);
            } catch (_) {
              playHtmlFallback();
            }
          };

          this._ensureCtxRunning(240).then((ready) => {
            if (token !== this.voiceToken) return;
            if (!ready || !this.ctx || this.ctx.state !== 'running') {
              playHtmlFallback();
              return;
            }
            if (this.nickVoiceBuffers[airKey]) {
              playBufEcho(this.nickVoiceBuffers[airKey]);
              return;
            }
            this._decodeVoiceCached(
              this.nickVoiceBuffers,
              this.nickVoicePromises,
              airKey,
              `./assets/audio/nick/${airKey}.mp3?v=3`,
              `/api/air-reserved-voice/${l}`
            )
              .then((buf) => playBufEcho(buf))
              .catch(() => playHtmlFallback());
          });
        }

        playVoiceRank(rank, combo = 0, force = false) {
          if (this.muted || this.bgPaused || !this.ctx) return false;
          const buf = this.voiceBuffers[rank];
          if (!buf) {
            this.preloadVoices();
            return false;
          }
          const nowMs = performance.now();
          // Never interrupt or talk over an active dragon attack voiceover (e.g., Legendary combo triggered by a dragon)
          if (this.activeDragonVoiceSrc && nowMs < (this.activeDragonVoiceEndAt || 0)) {
            return false;
          }
          const isLegend = rank >= 6;
          const isMilestoneCombo = combo >= 10 && combo % 5 === 0;
          if (!force && !isMilestoneCombo) {
            // Prevent interrupting voice mid-word during rapid consecutive clears
            if (nowMs - this.lastVoicePlayedAt < 3200 && rank <= this.lastVoiceRank) return false;
            // Anti-spam cooldown for repeated LEGENDARY! callouts (25s unless milestone x10/x15/x20...)
            if (isLegend && this.lastLegendVoiceAt > 0 && nowMs - this.lastLegendVoiceAt < 25000) return false;
            // Avoid repeating the exact same lower rank back-to-back within 14s
            if (!isLegend && rank === this.lastVoiceRank && nowMs - this.lastVoicePlayedAt < 14000) return false;
          }
          try {
            if (this.activeVoiceSrc) {
              try { this.activeVoiceSrc.stop(); } catch (_) {}
              this.activeVoiceSrc = null;
            }
            this.lastVoicePlayedAt = nowMs;
            this.lastVoiceRank = rank;
            if (isLegend) this.lastLegendVoiceAt = nowMs;
            const src = this.ctx.createBufferSource();
            src.buffer = buf;

            // Slight dynamic clarity boost so announcer cuts cleanly over fireworks & music
            const eq = this.ctx.createBiquadFilter();
            eq.type = 'highshelf';
            eq.frequency.setValueAtTime(2800, this.ctx.currentTime);
            eq.gain.setValueAtTime(3.2, this.ctx.currentTime);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(1.12, this.ctx.currentTime);

            src.connect(eq);
            eq.connect(gain);
            gain.connect(this._out());

            // Touch of heroic cavern reverb for high-tier callouts (PERFECT / UNBELIEVABLE / LEGENDARY)
            if (rank >= 3 && this.reverb) {
              const send = this.ctx.createGain();
              send.gain.setValueAtTime(rank >= 5 ? 0.36 : 0.22, this.ctx.currentTime);
              gain.connect(send);
              send.connect(this.reverb);
            }

            this.activeVoiceSrc = src;
            src.onended = () => {
              if (this.activeVoiceSrc === src) this.activeVoiceSrc = null;
            };
            src.start(0);
            return true;
          } catch (_) {
            return false;
          }
        }

        _initReverb() {
          // Synthetic stereo stone-cavern impulse response for cinematic spatial depth
          const sr = this.ctx.sampleRate;
          const dur = 1.15;
          const len = Math.floor(sr * dur);
          const ir = this.ctx.createBuffer(2, len, sr);
          for (let ch = 0; ch < 2; ch++) {
            const data = ir.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < len; i++) {
              const t = i / len;
              const env = Math.pow(1 - t, 2.8);
              // Gentle low-pass smoothing removes metallic grain
              const white = (Math.random() * 2 - 1) * env;
              lp = lp * 0.58 + white * 0.42;
              data[i] = lp * (i < 420 ? i / 420 : 1);
            }
          }
          const conv = this.ctx.createConvolver();
          conv.buffer = ir;
          const wet = this.ctx.createGain();
          wet.gain.setValueAtTime(0.32, this.ctx.currentTime);
          conv.connect(wet);
          wet.connect(this.master);
          this.reverb = conv;
        }

        startAmbientMusic() {
          if (this.musicTimer || !this.ctx) return;
          // Gentle dark-fantasy crystalline harp notes (D minor pentatonic)
          const notes = [146.83, 174.61, 220.0, 261.63, 293.66, 329.63, 349.23, 440.0];
          const motif = [0, 2, 4, 2, 3, 5, 4, 1, 2, 6, 4, 3];
          this.musicTimer = setInterval(() => {
            if (this.bgPaused || this.musicMuted || !this.ctx || this.ctx.state !== 'running') return;
            const n = notes[motif[this.musicStep % motif.length]];
            this.musicStep += 1;
            const t = this.ctx.currentTime;
            // Warm soft pad/harp note
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(n, t);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(0.022, t + 0.12);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
            osc.connect(g);
            g.connect(this._out());
            osc.start(t);
            osc.stop(t + 2.2);
            // Soft harmonic fifth shimmer on every 3rd beat
            if (this.musicStep % 3 === 0) {
              const osc2 = this.ctx.createOscillator();
              const g2 = this.ctx.createGain();
              osc2.type = 'triangle';
              osc2.frequency.setValueAtTime(n * 1.5, t + 0.08);
              g2.gain.setValueAtTime(0.0001, t + 0.08);
              g2.gain.linearRampToValueAtTime(0.01, t + 0.18);
              g2.gain.exponentialRampToValueAtTime(0.0001, t + 1.55);
              osc2.connect(g2);
              g2.connect(this._out());
              osc2.start(t + 0.08);
              osc2.stop(t + 1.6);
            }
          }, 1450);
        }

        _initNoiseBuffers() {
          const sr = this.ctx.sampleRate;
          const len = Math.floor(sr * 1.6);

          // White noise (crisp transients, sparks, eggshell crack)
          const white = this.ctx.createBuffer(1, len, sr);
          const wd = white.getChannelData(0);
          for (let i = 0; i < len; i++) wd[i] = Math.random() * 2 - 1;

          // Pink noise (natural silky water, wind, fire)
          const pink = this.ctx.createBuffer(1, len, sr);
          const pd = pink.getChannelData(0);
          let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
          for (let i = 0; i < len; i++) {
            const w = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + w * 0.0555179;
            b1 = 0.99332 * b1 + w * 0.0750759;
            b2 = 0.96900 * b2 + w * 0.1538520;
            b3 = 0.86650 * b3 + w * 0.3104856;
            b4 = 0.55000 * b4 + w * 0.5329522;
            b5 = -0.7616 * b5 - w * 0.0168980;
            pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
            b6 = w * 0.115926;
          }

          // Brown noise (clean deep thunder & stone rumble)
          const brown = this.ctx.createBuffer(1, len, sr);
          const bd = brown.getChannelData(0);
          let lastOut = 0;
          for (let i = 0; i < len; i++) {
            const w = Math.random() * 2 - 1;
            bd[i] = (lastOut + 0.02 * w) / 1.02;
            lastOut = bd[i];
            bd[i] *= 3.2;
          }

          this.noiseBuffers = { white, pink, brown };
        }

        _out() {
          return this.master || this.ctx.destination;
        }

        tone(type, freqStart, freqEnd, dur, vol, delay = 0) {
          if (this.muted || this.bgPaused || !this.ctx || this._activeSfxCount >= this.maxConcurrentSfx) return;
          const t = this.ctx.currentTime + delay;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(Math.max(24, freqStart), t);
          if (freqEnd !== freqStart) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(24, freqEnd), t + dur);
          }
          const safeVol = Math.min(0.42, Math.max(0.0002, vol));
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(safeVol, t + Math.min(0.008, dur * 0.2));
          gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          osc.connect(gain);
          gain.connect(this._out());
          this._activeSfxCount += 1;
          osc.onended = () => {
            this._activeSfxCount = Math.max(0, this._activeSfxCount - 1);
            try { osc.disconnect(); gain.disconnect(); } catch (_) {}
          };
          osc.start(t);
          osc.stop(t + dur + 0.02);
        }

        // Filtered noise burst with optional mid-sweep + cavern reverb send (kind: 'white' | 'pink' | 'brown')
        noise(dur, vol, filterType, startFreq, endFreq, delay = 0, q = 1.0, kind = 'pink', peakFrac = 0.14, wet = 0) {
          if (this.muted || this.bgPaused || !this.ctx || !this.noiseBuffers || this._activeSfxCount >= this.maxConcurrentSfx) return;
          const buf = this.noiseBuffers[kind] || this.noiseBuffers.pink;
          const src = this.ctx.createBufferSource();
          src.buffer = buf;

          const filt = this.ctx.createBiquadFilter();
          filt.type = filterType;
          const t = this.ctx.currentTime + delay;
          filt.frequency.setValueAtTime(Math.max(40, startFreq), t);
          if (endFreq !== startFreq) {
            filt.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t + dur);
          }
          filt.Q.setValueAtTime(q, t);

          const gain = this.ctx.createGain();
          const safeVol = Math.min(0.32, Math.max(0.0002, vol));
          const atk = Math.max(0.004, Math.min(0.09, dur * peakFrac));
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(safeVol, t + atk);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

          src.connect(filt);
          filt.connect(gain);
          gain.connect(this._out());
          if (wet > 0 && this.reverb) {
            const send = this.ctx.createGain();
            send.gain.setValueAtTime(wet, t);
            gain.connect(send);
            send.connect(this.reverb);
          }
          this._activeSfxCount += 1;
          src.onended = () => {
            this._activeSfxCount = Math.max(0, this._activeSfxCount - 1);
            try { src.disconnect(); filt.disconnect(); gain.disconnect(); } catch (_) {}
          };
          const maxOffset = Math.max(0, buf.duration - dur - 0.02);
          src.start(t, Math.random() * maxOffset, dur + 0.02);
        }

        // LFO-modulated breath/roar texture (realistic dragon chest/throat air, zero harsh sawtooth)
        dragonBreath(dur, vol, fStart, fEnd, lfoHz = 11, delay = 0, wet = 0.5) {
          if (this.muted || this.bgPaused || !this.ctx || !this.noiseBuffers) return;
          const t = this.ctx.currentTime + delay;
          const src = this.ctx.createBufferSource();
          src.buffer = this.noiseBuffers.brown;
          const filt = this.ctx.createBiquadFilter();
          filt.type = 'bandpass';
          filt.frequency.setValueAtTime(Math.max(80, fStart), t);
          filt.frequency.exponentialRampToValueAtTime(Math.max(60, fEnd), t + dur);
          filt.Q.setValueAtTime(1.6, t);

          const lfo = this.ctx.createOscillator();
          const lfoGain = this.ctx.createGain();
          lfo.type = 'sine';
          lfo.frequency.setValueAtTime(lfoHz, t);
          lfoGain.gain.setValueAtTime(vol * 0.4, t);
          lfo.connect(lfoGain);

          const gain = this.ctx.createGain();
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(vol, t + Math.min(0.07, dur * 0.22));
          gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          lfoGain.connect(gain.gain);

          src.connect(filt);
          filt.connect(gain);
          gain.connect(this._out());
          if (wet > 0 && this.reverb) {
            const send = this.ctx.createGain();
            send.gain.setValueAtTime(wet, t);
            gain.connect(send);
            send.connect(this.reverb);
          }
          src.start(t, Math.random() * 0.5, dur + 0.04);
          lfo.start(t);
          lfo.stop(t + dur + 0.04);
        }

        playPickup() {
          if (!this._canPlaySfx('pickup', 45)) return;
          this.tone('sine', 520, 880, 0.06, 0.075);
          this.noise(0.025, 0.036, 'highpass', 3200, 5000, 0, 0.8, 'white', 0.15);
        }

        playPageFlip() {
          if (!this._canPlaySfx('pageFlip', 120)) return;
          // Soft parchment lift + mid-sweep rustle + delicate paper settle
          this.noise(0.075, 0.05, 'bandpass', 1400, 2900, 0, 1.35, 'pink', 0.12);
          this.noise(0.115, 0.062, 'bandpass', 2400, 1300, 0.042, 1.6, 'white', 0.16);
          this.noise(0.045, 0.028, 'highpass', 3400, 2600, 0.135, 1.0, 'white', 0.08);
        }

        playRotate() {
          if (!this._canPlaySfx('rotate', 60)) return;
          this.tone('triangle', 620, 930, 0.07, 0.085, 0);
          this.tone('sine', 930, 1240, 0.08, 0.055, 0.035);
          this.noise(0.02, 0.028, 'highpass', 3800, 5600, 0, 0.8, 'white', 0.12);
        }

        playInvalid() {
          if (!this._canPlaySfx('invalid', 140)) return;
          this.tone('sine', 190, 140, 0.065, 0.07, 0);
          this.tone('sine', 155, 115, 0.08, 0.06, 0.06);
        }

        playCoin() {
          if (!this._canPlaySfx('coin', 90)) return;
          this.tone('sine', 1046.5, 1046.5, 0.11, 0.06, 0);
          this.tone('sine', 1567.98, 1567.98, 0.18, 0.055, 0.045);
        }

        playCoinSoft() {
          if (!this._canPlaySfx('coinSoft', 120)) return;
          this.tone('sine', 1174.66, 1174.66, 0.09, 0.028, 0);
          this.tone('sine', 1760.0, 1760.0, 0.14, 0.024, 0.045);
        }

        stopGoldTick() {
          if (!this._goldTickNode) return;
          const prev = this._goldTickNode;
          this._goldTickNode = null;
          try {
            prev.osc.onended = null;
            prev.osc.stop();
          } catch (_) {}
          try { prev.osc.disconnect(); } catch (_) {}
          try { prev.gain.disconnect(); } catch (_) {}
          if (prev.counted) {
            this._activeSfxCount = Math.max(0, this._activeSfxCount - 1);
            prev.counted = false;
          }
        }

        playGoldTick(ratio = 0) {
          if (!this._canPlaySfx('goldTick', 82)) return;
          // Ensure strictly one gold tick voice at a time (no overlap)
          this.stopGoldTick();
          const now = this.ctx.currentTime;
          const r = Math.max(0, Math.min(1, Number(ratio) || 0));
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          const baseFreq = 1220 + r * 290;
          osc.frequency.setValueAtTime(baseFreq, now);
          osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.18, now + 0.042);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.024, now + 0.006);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.058);

          const out = this._out();
          if (!out) return;
          try {
            osc.connect(gain);
            gain.connect(out);
            this._activeSfxCount += 1;
            const rec = { osc, gain, counted: true };
            this._goldTickNode = rec;
            osc.onended = () => {
              if (this._goldTickNode === rec) this._goldTickNode = null;
              try { osc.disconnect(); } catch (_) {}
              try { gain.disconnect(); } catch (_) {}
              if (rec.counted) {
                this._activeSfxCount = Math.max(0, this._activeSfxCount - 1);
                rec.counted = false;
              }
            };
            osc.start(now);
            osc.stop(now + 0.064);
          } catch (_) {
            try { osc.disconnect(); } catch (__) {}
            try { gain.disconnect(); } catch (__) {}
            if (this._goldTickNode) this.stopGoldTick();
          }
        }

        playPlace() {
          if (!this._canPlaySfx('place', 50)) return;
          const st = (typeof activeBlockStyle === 'string') ? activeBlockStyle : 'gem';
          if (st === 'jelly') {
            // Soft pillowy wet jelly squish / bouncy boop
            this.tone('sine', 195, 290, 0.085, 0.16, 0);
            this.tone('sine', 290, 150, 0.075, 0.11, 0.03);
            this.noise(0.035, 0.04, 'lowpass', 620, 280, 0, 0.8, 'pink', 0.06);
          } else if (st === 'royal') {
            // Weighty luxury gold-framed tile settle
            this.tone('sine', 150, 62, 0.095, 0.24, 0);
            this.tone('triangle', 680, 640, 0.055, 0.045, 0.005);
            this.noise(0.028, 0.08, 'bandpass', 1800, 950, 0, 1.8, 'white', 0.08);
          } else if (st === 'arcane') {
            // Tight armored magnetic lock click
            this.tone('sine', 135, 42, 0.09, 0.26, 0);
            this.noise(0.024, 0.14, 'highpass', 2400, 1100, 0, 1.2, 'white', 0.06);
            this.tone('triangle', 420, 240, 0.045, 0.06, 0.01);
          } else if (st === 'element') {
            // Grounded elemental stone/obsidian thud + crisp ice crystal tap
            this.tone('sine', 120, 38, 0.105, 0.28, 0);
            this.tone('triangle', 980, 620, 0.055, 0.045, 0.004);
            this.noise(0.036, 0.11, 'bandpass', 1500, 720, 0, 1.3, 'pink', 0.08);
          } else if (st === 'pure') {
            // Ultra-clean luxury machined ceramic/obsidian tactile click + pure sub thud
            this.tone('sine', 152, 48, 0.092, 0.25, 0);
            this.tone('triangle', 840, 720, 0.042, 0.038, 0);
            this.noise(0.022, 0.065, 'bandpass', 1650, 900, 0, 1.5, 'pink', 0.05);
          } else if (st === 'soft') {
            // Plush velvety satin pillow tap
            this.tone('sine', 180, 74, 0.088, 0.2, 0);
            this.tone('sine', 420, 310, 0.06, 0.04, 0.008);
            this.noise(0.032, 0.038, 'lowpass', 720, 320, 0, 0.9, 'pink', 0.06);
          } else if (st === 'classic') {
            // Heroic classic dragon-gem lock: jewel glint + firm stone seat
            this.tone('sine', 158, 52, 0.095, 0.26, 0);
            this.tone('sine', 1180, 1480, 0.058, 0.042, 0);
            this.noise(0.026, 0.085, 'highpass', 2300, 1200, 0, 1.4, 'white', 0.07);
          } else {
            // Crisp gemstone tap & settle
            this.tone('sine', 165, 58, 0.088, 0.24, 0);
            this.tone('sine', 1320, 1180, 0.055, 0.032, 0);
            this.noise(0.028, 0.09, 'highpass', 2600, 1400, 0, 1.5, 'white', 0.08);
          }
        }

        playLineClear(combo, lineCount) {
          if (!this._canPlaySfx('lineClear', 55)) return;
          const st = (typeof activeBlockStyle === 'string') ? activeBlockStyle : 'gem';
          const cVal = Math.max(1, Number(combo) || 1);
          const semitones = Math.min(12, (cVal - 1) * 2);
          const comboGain = 1 + Math.min(0.24, (cVal - 1) * 0.035);
          const root = 523.25 * Math.pow(2, semitones / 12);
          const intervals = lineCount > 1 ? [0, 4, 7, 11, 12] : [0, 4, 7, 12];
          const cg = (v) => Math.min(0.32, v * comboGain);

          if (st === 'jelly') {
            // Soft, round, juicy gelatin / bubble pop sequence (zero harsh high hiss!)
            const bubbleBase = 240 * Math.pow(2, Math.min(9, (combo - 1) * 1.5) / 12);
            const popCount = Math.min(6, 3 + lineCount);
            for (let i = 0; i < popCount; i++) {
              const d = i * 0.046;
              const f0 = bubbleBase * (1 + i * 0.16);
              // Classic soft liquid bloop upward pitch bend
              this.tone('sine', f0 * 0.72, f0 * 1.62, 0.115, 0.135, d);
              // Warm muted harmonic cushion
              this.tone('sine', f0 * 1.05, f0 * 1.38, 0.09, 0.045, d + 0.012);
            }
            // Gentle plush low-end bounce (pillow thump)
            this.tone('sine', 128, 68, 0.16, 0.17, 0);
            // Soft velvety water-film pop instead of crisp glass hiss
            this.noise(0.09, 0.048, 'bandpass', 580, 1150, 0.01, 1.4, 'pink', 0.16);
            return;
          }

          if (st === 'royal') {
            // Luxurious museum-grade brushed gold & royal jade bell resonance
            const royalRoot = 392.0 * Math.pow(2, semitones / 12);
            const chord = lineCount > 1 ? [0, 7, 12, 16, 19] : [0, 7, 12, 16];
            chord.forEach((semi, idx) => {
              const f = royalRoot * Math.pow(2, semi / 12);
              this.chime(f, 0.62, 0.082, idx * 0.042, 0.68);
              this.tone('triangle', f * 3, f * 2.98, 0.16, 0.018, idx * 0.042);
            });
            // Weighty golden gong/sub body
            this.tone('sine', 118, 44, 0.28, 0.26, 0);
            this.noise(0.18, 0.06, 'bandpass', 2400, 4200, 0.02, 1.8, 'pink', 0.14);
            return;
          }

          if (st === 'arcane') {
            // Deep armored plasma core discharge + crackling electric arcs
            // Tight heavy shockwave sub drop
            this.tone('sine', 168, 36, 0.26, 0.34, 0);
            // Electric arc crackle burst
            this.noise(0.04, 0.24, 'highpass', 3200, 1800, 0, 0.9, 'white', 0.04);
            this.noise(0.13, 0.16, 'bandpass', 2100, 620, 0.018, 1.4, 'white', 0.08);
            const arcCount = Math.min(5, 2 + lineCount);
            for (let i = 0; i < arcCount; i++) {
              const d = 0.025 + i * 0.036;
              this.noise(0.028, 0.14, 'highpass', 3600 + i * 420, 2200, d, 1.1, 'white', 0.04);
            }
            // Resonant sci-fi power chord sweep
            const arcRoot = 329.63 * Math.pow(2, semitones / 12);
            intervals.forEach((semi, idx) => {
              const f = arcRoot * Math.pow(2, semi / 12);
              this.tone('triangle', f * 0.94, f * 1.02, 0.22, 0.072, idx * 0.026);
              this.tone('sine', f * 2, f * 1.98, 0.18, 0.036, idx * 0.026);
            });
            return;
          }

          if (st === 'element') {
            // Cinematic Elemental Relic shatter: volcanic obsidian sub, frost shimmer, stone crack & charged spark
            this.tone('sine', 142, 34, 0.28, 0.32, 0);
            this.noise(0.065, 0.18, 'lowpass', 920, 260, 0, 1.0, 'pink', 0.12);
            this.noise(0.16, 0.09, 'highpass', 3200, 5600, 0.015, 0.9, 'pink', 0.16);
            const elemRoot = 440.0 * Math.pow(2, semitones / 12);
            intervals.forEach((semi, idx) => {
              const f = elemRoot * Math.pow(2, semi / 12);
              this.chime(f, 0.44, 0.068, idx * 0.032, 0.6);
              this.tone('triangle', f * 1.5, f * 1.48, 0.18, 0.028, idx * 0.032);
            });
            // Tiny glacier/crystal shards
            for (let i = 0; i < 3; i++) {
              const cf = 1950 + i * 740 + Math.random() * 240;
              this.tone('sine', cf, cf * 0.92, 0.1, 0.028, 0.015 + i * 0.028);
            }
            return;
          }

          if (st === 'pure') {
            // Minimalist epic harmonic swell: warm glass bell triad + clean deep bass impact
            this.tone('sine', 124, 42, 0.26, 0.28, 0);
            const pureRoot = 440.0 * Math.pow(2, semitones / 12);
            const pureChord = lineCount > 1 ? [0, 7, 12, 16, 19] : [0, 7, 12, 16];
            pureChord.forEach((semi, idx) => {
              const f = pureRoot * Math.pow(2, semi / 12);
              this.chime(f, 0.52, 0.072, idx * 0.03, 0.58);
              this.tone('sine', f * 2, f * 2.002, 0.22, 0.022, idx * 0.03);
            });
            this.noise(0.11, 0.04, 'bandpass', 2600, 4200, 0, 1.4, 'pink', 0.14);
            return;
          }

          if (st === 'soft') {
            // Warm velvety cushion-pop chime (smooth, cozy, gentle high end)
            this.tone('sine', 132, 58, 0.2, 0.22, 0);
            const softRoot = 392.0 * Math.pow(2, semitones / 12);
            const softChord = lineCount > 1 ? [0, 4, 7, 11, 12] : [0, 4, 7, 12];
            softChord.forEach((semi, idx) => {
              const f = softRoot * Math.pow(2, semi / 12);
              this.tone('sine', f * 0.92, f * 1.0, 0.28, 0.085, idx * 0.038);
              this.tone('triangle', f * 2, f * 1.98, 0.14, 0.016, idx * 0.038);
            });
            this.noise(0.11, 0.038, 'lowpass', 1100, 480, 0, 1.1, 'pink', 0.16);
            return;
          }

          if (st === 'classic') {
            // Heroic original dragon-crest crystal fanfare + sparkling elemental shimmer
            this.tone('sine', 138, 46, 0.24, 0.26, 0);
            const clsRoot = 523.25 * Math.pow(2, semitones / 12);
            const clsChord = lineCount > 1 ? [0, 4, 7, 12, 16] : [0, 4, 7, 12];
            clsChord.forEach((semi, idx) => {
              const f = clsRoot * Math.pow(2, semi / 12);
              this.chime(f, 0.48, 0.076, idx * 0.032, 0.62);
              this.tone('triangle', f * 2, f * 2.01, 0.16, 0.026, idx * 0.032);
            });
            for (let i = 0; i < 4; i++) {
              const cf = 2200 + i * 560 + Math.random() * 200;
              this.tone('sine', cf, cf * 1.04, 0.11, 0.024, 0.01 + i * 0.024);
            }
            this.noise(0.13, 0.065, 'highpass', 3200, 6200, 0, 1.0, 'pink', 0.12);
            return;
          }

          // Default 'gem': Crisp crystalline diamond shatter & sparkling high chime
          intervals.forEach((semi, idx) => {
            const f = root * Math.pow(2, semi / 12);
            this.chime(f, 0.36, cg(0.072), idx * 0.028, 0.56);
            this.tone('sine', f * 3, f * 3.01, 0.12, cg(0.026), idx * 0.028);
          });
          // Delicate crystal facet clinks
          for (let i = 0; i < 3; i++) {
            const cf = 2400 + i * 680 + Math.random() * 280;
            this.tone('sine', cf, cf * 0.97, 0.095, cg(0.026), i * 0.022);
          }
          this.tone('sine', 152, 52, 0.14, cg(0.18), 0);
          this.noise(0.14, cg(0.075), 'highpass', 3600, 6800, 0, 0.85, 'pink', 0.12);
        }

        playOrbHit(combo) {
          if (!this._canPlaySfx('orbHit', 90)) return;
          this.lastOrbPing = this.ctx.currentTime;
          const scale = [784, 880, 1046.5, 1174.66, 1318.5, 1567.98];
          const f = scale[Math.floor(Math.random() * scale.length)] * (1 + Math.min(0.16, (combo - 1) * 0.025));
          this.tone('sine', f, f * 1.08, 0.085, 0.028);
        }

        playClearChime(combo) {
          if (!this._canPlaySfx('clearChime', 65)) return;
          const pent = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
          const f = pent[Math.min(pent.length - 1, Math.max(0, (combo || 1) - 1))];
          this.tone('sine', 160, 66, 0.11, 0.14);
          this.chime(f, 0.28, 0.095, 0.0, 0.42);
          this.chime(f * 1.25, 0.30, 0.065, 0.045, 0.45);
        }

        playCrack(step) {
          // Crisp eggshell snap — short white noise tick + light ceramic click
          const base = 1600 + step * 380;
          this.noise(0.055, 0.18, 'bandpass', base, base * 0.55, 0, 1.8, 'white', 0.06);
          this.tone('triangle', 520 + step * 130, 260, 0.045, 0.075);
        }

        playHatch() {
          const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
          chord.forEach((f, i) => {
            this.tone('sine', f, f, 0.48, 0.085, i * 0.04);
          });
          this.noise(0.22, 0.16, 'highpass', 2400, 5600, 0, 0.7, 'pink', 0.08);
          this.tone('sine', 165, 52, 0.22, 0.24);
        }

        playPetSkill() {
          this.noise(0.18, 0.15, 'bandpass', 700, 2600, 0, 1.8, 'pink', 0.18);
          this.tone('sine', 880, 1320, 0.16, 0.075, 0.02);
        }

        playPetChirp() {
          this.tone('sine', 660, 960, 0.065, 0.065, 0);
          this.tone('sine', 960, 1180, 0.075, 0.055, 0.05);
        }

        playBomb() {
          // Tight cinematic punch — clean sub drop + crisp filtered pop (no sawtooth buzz)
          this.tone('sine', 135, 38, 0.26, 0.34, 0);
          this.noise(0.24, 0.32, 'lowpass', 2200, 240, 0, 0.7, 'pink', 0.04);
          this.noise(0.06, 0.22, 'highpass', 1800, 600, 0, 0.8, 'white', 0.05);
        }

        playRefill() {
          [493.88, 659.25, 783.99].forEach((f, i) => this.tone('sine', f, f, 0.11, 0.048, i * 0.032));
        }

        playGameOver() {
          [392, 349.23, 311.13, 261.63].forEach((f, i) => this.tone('sine', f, f * 0.98, 0.38, 0.08, i * 0.095));
        }

        playDragonWhoosh(stage = 0) {
          const p = 1 - stage * 0.14;
          const v = 1 + stage * 0.22;
          const dur = 0.28 + stage * 0.1;
          this.noise(dur, 0.26 * v, 'lowpass', 580 * p, 140 * p, 0, 0.75, 'brown', 0.28, 0.45 + stage * 0.15);
          this.noise(dur + 0.04, 0.2 * v, 'bandpass', 260 * p, 1350 * p, 0.02, 1.35, 'pink', 0.34, 0.5 + stage * 0.14);
          this.dragonBreath(dur + 0.05, 0.16 * v, 420 * p, 190 * p, 14 - stage * 2, 0.01, 0.45 + stage * 0.18);
          if (stage >= 2) this.tone('sine', 96, 36, 0.42, 0.24, 0);
        }

        playTsunami(stage = 0) {
          const p = 1 - stage * 0.12;
          const v = 1 + stage * 0.22;
          const dur = 0.68 + stage * 0.22;
          this.tone('sine', 112 * p, 40 * p, 0.36 + stage * 0.14, 0.24 * v, 0);
          this.noise(dur, 0.34 * v, 'lowpass', 2900, 240, 0, 0.65, 'brown', 0.16, 0.65 + stage * 0.12);
          this.noise(dur * 0.85, 0.26 * v, 'bandpass', 1750 * p, 420, 0.05, 1.05, 'pink', 0.2, 0.6 + stage * 0.12);
          this.noise(0.34 + stage * 0.1, 0.18 * v, 'highpass', 3400, 5600, 0.02, 0.75, 'white', 0.1, 0.45);
          if (stage >= 1) {
            this.noise(0.36 + stage * 0.12, 0.22 * v, 'bandpass', 1300 * p, 340, 0.22, 1.2, 'pink', 0.16, 0.65);
          }
          if (stage >= 2) {
            this.tone('sine', 82, 28, 0.6, 0.3, 0.16);
            this.noise(0.5, 0.24, 'lowpass', 1100, 120, 0.34, 0.7, 'brown', 0.2, 0.85);
          }
        }

        playTornado(stage = 0) {
          const p = 1 - stage * 0.13;
          const v = 1 + stage * 0.22;
          const dur = 0.62 + stage * 0.24;
          this.noise(dur, 0.28 * v, 'bandpass', 320 * p, 1950 * p, 0, 2.4, 'pink', 0.3, 0.65 + stage * 0.12);
          this.noise(dur * 0.9, 0.24 * v, 'bandpass', 1650 * p, 340 * p, 0.18, 2.2, 'pink', 0.26, 0.65 + stage * 0.12);
          this.dragonBreath(dur * 0.9, 0.18 * v, 620 * p, 1080 * p, 9 - stage, 0.05, 0.65);
          if (stage >= 2) {
            this.tone('sine', 120, 44, 0.55, 0.28, 0.05);
          }
        }

        playWindPop() {
          if (this.muted || this.bgPaused || !this.ctx) return;
          const now = this.ctx.currentTime;
          if (now - this.lastWindPop < 0.065) return;
          this.lastWindPop = now;
          this.noise(0.085, 0.15, 'bandpass', 1350, 2900, 0, 2.5, 'pink', 0.14, 0.35);
          this.tone('sine', 540 + Math.random() * 140, 960 + Math.random() * 160, 0.065, 0.036);
        }

        playEarthquake(stage = 0) {
          const p = 1 - stage * 0.14;
          const v = 1 + stage * 0.22;
          const dur = 0.42 + stage * 0.16;
          this.noise(dur, 0.36 * v, 'lowpass', 320 * p, 82, 0, 0.75, 'brown', 0.22, 0.55 + stage * 0.15);
          this.dragonBreath(dur, 0.22 * v, 190 * p, 85, 7, 0.02, 0.5 + stage * 0.15);
          this.tone('sine', 88 * p, 34, dur * 0.8, 0.28 * v, 0);
        }

        playEarthImpact(stage = 0) {
          const p = 1 - stage * 0.12;
          const v = 1 + stage * 0.24;
          this.tone('sine', 124 * p, 28, 0.36 + stage * 0.16, 0.42 * v, 0);
          this.noise(0.42 + stage * 0.16, 0.4 * v, 'lowpass', 1500, 120, 0, 0.65, 'brown', 0.04, 0.72 + stage * 0.14);
          this.noise(0.11 + stage * 0.04, 0.32 * v, 'bandpass', 2400 * p, 720, 0, 1.4, 'white', 0.04, 0.48);
          const count = 4 + stage * 3;
          for (let i = 0; i < count; i++) {
            const d = 0.08 + i * 0.055;
            const f = 1400 + (i % 3) * 620 + Math.random() * 400;
            this.noise(0.045, Math.max(0.06, 0.14 - i * 0.014), 'bandpass', f, f * 0.55, d, 2.1, 'white', 0.08, 0.4);
          }
        }

        playFireBreath(stage = 0) {
          const p = 1 - stage * 0.12;
          const v = 1 + stage * 0.22;
          const dur = 0.34 + stage * 0.14;
          this.tone('sine', 108 * p, 38, dur * 0.7, 0.24 * v, 0);
          this.noise(dur, 0.38 * v, 'lowpass', 880 * p, 180, 0, 0.68, 'brown', 0.07, 0.58 + stage * 0.14);
          this.noise(dur + 0.08, 0.36 * v, 'bandpass', 2100 * p, 440, 0, 0.75, 'pink', 0.09, 0.62 + stage * 0.12);
          this.dragonBreath(dur + 0.04, 0.22 * v, 520 * p, 200, 15 - stage * 2, 0.01, 0.5 + stage * 0.16);
          const sparks = 5 + stage * 3;
          for (let i = 0; i < sparks; i++) {
            const d = 0.03 + i * 0.05;
            const f = 3200 + Math.random() * 2400;
            this.noise(0.022, 0.1 + Math.random() * 0.06, 'highpass', f, f * 0.6, d, 1.2, 'white', 0.06, 0.3);
          }
        }

        playThunderStrike(stage = 0) {
          const p = 1 - stage * 0.12;
          const v = 1 + stage * 0.22;
          this.noise(0.028 + stage * 0.01, 0.44 * v, 'highpass', 3400, 1400, 0, 0.6, 'white', 0.02, 0.35);
          this.noise(0.11 + stage * 0.03, 0.34 * v, 'bandpass', 1900 * p, 460, 0.015, 1.0, 'white', 0.04, 0.55);
          this.tone('sine', 136 * p, 30, 0.34 + stage * 0.16, 0.36 * v, 0.01);
          this.noise(0.68 + stage * 0.2, 0.42 * v, 'lowpass', 1150, 82, 0.04, 0.6, 'brown', 0.07, 0.82);
          this.noise(0.55 + stage * 0.24, 0.24 * v, 'lowpass', 680, 68, 0.26, 0.7, 'brown', 0.16, 0.88);
        }

        playZap(stage = 0) {
          const p = 1 - stage * 0.1;
          this.noise(0.018, 0.3 + stage * 0.06, 'highpass', 4200, 2000, 0, 0.7, 'white', 0.02, 0.28);
          this.noise(0.075, 0.22 + stage * 0.05, 'bandpass', 2400 * p, 900 * p, 0.01, 1.4, 'white', 0.05, 0.4);
          this.tone('sine', 148 * p, 44, 0.1, 0.16 + stage * 0.04, 0);
        }

        playIceCrack(broke) {
          // Crisp glassy crystalline frost snap
          this.noise(broke ? 0.09 : 0.055, broke ? 0.2 : 0.13, 'highpass', broke ? 3600 : 2800, 6200, 0, 1.2, 'white', 0.05);
          this.tone('sine', broke ? 1975 : 1480, broke ? 2637 : 1244, 0.095, broke ? 0.075 : 0.05);
        }

        playLevelWin() {
          const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
          notes.forEach((f, i) => {
            this.tone('sine', f, f, 0.42, 0.09, i * 0.065);
            this.tone('triangle', f * 2, f * 2, 0.22, 0.024, i * 0.065);
          });
          this.noise(0.24, 0.12, 'highpass', 2800, 6200, 0.04, 0.7, 'pink', 0.12);
        }

        playRevive() {
          this.tone('sine', 260, 780, 0.32, 0.18, 0);
          this.noise(0.32, 0.18, 'bandpass', 600, 2800, 0, 1.1, 'pink', 0.2);
          [523.25, 783.99, 1046.5].forEach((f, i) => this.tone('sine', f, f, 0.35, 0.08, 0.08 + i * 0.05));
        }

        playAchievement() {
          [659.25, 880, 1318.5].forEach((f, i) => this.tone('sine', f, f, 0.26, 0.075, i * 0.06));
        }

        // Gentle cinematic reward audio: Dragon Food Feast
        playFoodReward() {
          if (this.muted || this.bgPaused || !this.ctx) return;
          // Warm ceramic/stone bowl settle + cozy sizzle shimmer
          this.tone('sine', 240, 118, 0.14, 0.11, 0);
          this.noise(0.32, 0.045, 'bandpass', 1750, 2600, 0.04, 1.3, 'pink', 0.12);
          this.noise(0.24, 0.032, 'bandpass', 2400, 1800, 0.22, 1.5, 'pink', 0.1);
          [392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
            this.chime(f, 0.42, 0.055, 0.05 + i * 0.075, 0.45);
          });
        }

        // Gentle cinematic reward audio: Astral Elixir Flask
        playElixirReward() {
          if (this.muted || this.bgPaused || !this.ctx) return;
          // Soft crystalline ring + gentle ascending liquid bubble shimmer
          this.chime(1046.5, 0.55, 0.052, 0, 0.65);
          [520, 680, 860, 1080].forEach((b, i) => {
            this.tone('sine', b, b * 1.48, 0.11, 0.032, 0.06 + i * 0.07);
          });
          [659.25, 880.0, 1174.66, 1567.98].forEach((f, i) => {
            this.chime(f, 0.58, 0.05, 0.12 + i * 0.085, 0.68);
          });
        }

        // Gentle cinematic reward audio: Dragon Egg Scratching & Hatching (Summon)
        playEggHatchReveal() {
          if (this.muted || this.bgPaused || !this.ctx) return;
          // Soft internal dragon-claw taps & gentle shell scratches (low volume, pleasant)
          [0.08, 0.19, 0.34, 0.49, 0.61].forEach((d, i) => {
            const freq = 1150 + i * 185;
            this.noise(0.055, 0.042, 'bandpass', freq, freq * 1.25, d, 2.2, 'pink', 0.18);
          });
          // Two delicate shell fissures opening
          this.noise(0.07, 0.052, 'highpass', 2200, 3600, 0.72, 1.4, 'white', 0.22);
          this.tone('sine', 310, 180, 0.09, 0.04, 0.72);
          this.noise(0.11, 0.062, 'bandpass', 1800, 3900, 0.96, 1.1, 'white', 0.28);
          this.tone('sine', 420, 660, 0.16, 0.036, 0.98);
          // Warm triumphant fantasy chord as the eggs hatch
          [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((f, i) => {
            this.chime(f, 0.78, 0.052, 1.04 + i * 0.065, 0.68);
          });
        }

        // Helper for warm reverb-drenched musical chimes (Royal Match / Candy Crush sparkle)
        chime(freq, dur, vol, delay = 0, wet = 0.55) {
          if (this.muted || this.bgPaused || !this.ctx || this._activeSfxCount >= this.maxConcurrentSfx) return;
          const t = this.ctx.currentTime + delay;
          // Fundamental warm bell
          const osc1 = this.ctx.createOscillator();
          const osc2 = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          const g2 = this.ctx.createGain();
          osc1.type = 'sine';
          osc2.type = 'triangle';
          osc1.frequency.setValueAtTime(freq, t);
          osc2.frequency.setValueAtTime(freq * 2, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(vol, t + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          g2.gain.setValueAtTime(0.0001, t);
          g2.gain.linearRampToValueAtTime(vol * 0.26, t + 0.008);
          g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.55);

          osc1.connect(g);
          osc2.connect(g2);
          g2.connect(g);
          g.connect(this._out());
          if (wet > 0 && this.reverb) {
            const send = this.ctx.createGain();
            send.gain.setValueAtTime(wet, t);
            g.connect(send);
            send.connect(this.reverb);
          }
          this._activeSfxCount += 1;
          osc1.onended = () => {
            this._activeSfxCount = Math.max(0, this._activeSfxCount - 1);
            try { osc1.disconnect(); osc2.disconnect(); g.disconnect(); g2.disconnect(); } catch (_) {}
          };
          osc1.start(t);
          osc2.start(t);
          osc1.stop(t + dur + 0.03);
          osc2.stop(t + dur * 0.6 + 0.03);
        }

        // Lush golden-burst whoosh + crystalline chord bloom for cinematic intro exit
        playCinematicBurst() {
          if (this.muted || this.bgPaused || !this.ctx) return;
          // Deep resonant sub drop
          this.tone('sine', 150, 42, 0.58, 0.34);
          // Airy ascending golden shimmer sweep
          this.noise(0.62, 0.16, 'bandpass', 620, 4600, 0.0, 1.1, 'pink', 0.08, 0.58);
          this.noise(0.75, 0.09, 'highpass', 2800, 7200, 0.12, 0.7, 'pink', 0.16, 0.68);
          // Warm heroic fifth + sparkling upper harmonic swell
          [293.66, 440.0, 587.33, 880.0, 1174.66].forEach((f, i) => {
            this.chime(f, 1.05 - i * 0.06, 0.095 - i * 0.01, i * 0.038, 0.76);
          });
        }

        // Escalating soulful musical hype stings + REAL studio human announcer voice!
        playComboSting(rank, combo = 0, forceVoice = false) {
          if (this.muted || this.bgPaused || !this.ctx) return;
          const hasVoice = this.playVoiceRank(rank, combo, forceVoice);
          const musicScale = hasVoice ? 0.56 : 0.72; // duck music sting gently so announcer & streak stay pleasant!
          if (rank === 1) {
            // GOOD! — crisp upbeat major-third pop + warm sparkle
            this.tone('sine', 165, 62, 0.14, 0.2 * musicScale);
            this.chime(587.33, 0.28, 0.11 * musicScale, 0.0, 0.45);
            this.chime(739.99, 0.34, 0.12 * musicScale, 0.055, 0.5);
            this.noise(0.14, 0.06 * musicScale, 'highpass', 3600, 6200, 0.02, 0.8, 'pink', 0.18, 0.35);
          } else if (rank === 2) {
            // GREAT! — bright ascending major triad fanfare
            this.tone('sine', 175, 58, 0.16, 0.24 * musicScale);
            this.noise(0.16, 0.09 * musicScale, 'bandpass', 1400, 3800, 0, 1.5, 'pink', 0.25, 0.45);
            [587.33, 739.99, 880.0].forEach((f, i) => {
              this.chime(f, 0.38, 0.11 * musicScale, i * 0.052, 0.55);
            });
            this.chime(1174.66, 0.44, 0.08 * musicScale, 0.16, 0.6);
          } else if (rank === 3) {
            // AMAZING! — radiant 4-note shimmering swell + warm chord bloom
            this.tone('sine', 185, 52, 0.2, 0.28 * musicScale);
            this.noise(0.24, 0.11 * musicScale, 'bandpass', 1100, 4400, 0, 1.4, 'pink', 0.28, 0.55);
            [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
              this.chime(f, 0.48, 0.11 * musicScale, i * 0.048, 0.65);
            });
            this.chime(1318.5, 0.55, 0.09 * musicScale, 0.19, 0.7);
          } else if (rank === 4) {
            // PERFECT! — euphoric golden bell burst + sub punch + sparkling tail
            this.tone('sine', 195, 48, 0.24, 0.32 * musicScale);
            this.noise(0.28, 0.14 * musicScale, 'highpass', 2400, 6200, 0, 0.7, 'pink', 0.14, 0.62);
            const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98];
            notes.forEach((f, i) => {
              this.chime(f, 0.56, 0.115 * musicScale, i * 0.042, 0.72);
            });
            // Warm sustained pad fifth underneath
            this.chime(293.66, 0.75, 0.085 * musicScale, 0.04, 0.7);
            this.chime(440.0, 0.72, 0.075 * musicScale, 0.06, 0.7);
          } else if (rank === 5) {
            // UNBELIEVABLE! — heroic cascading harp/bell sweep across 1.5 octaves
            this.tone('sine', 200, 44, 0.28, 0.36 * musicScale, 0);
            this.tone('sine', 165, 48, 0.22, 0.22 * musicScale, 0.14);
            this.noise(0.38, 0.16 * musicScale, 'bandpass', 900, 5200, 0, 1.1, 'pink', 0.26, 0.7);
            const sweep = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98];
            sweep.forEach((f, i) => {
              this.chime(f, 0.65, 0.11 * musicScale, i * 0.036, 0.78);
            });
            this.chime(261.63, 0.85, 0.09 * musicScale, 0.02, 0.75);
          } else {
            // LEGENDARY! — full triumphant victory fanfare + cavern shimmer wash
            this.tone('sine', 190, 38, 0.34, 0.4 * musicScale, 0);
            this.tone('sine', 150, 42, 0.28, 0.26 * musicScale, 0.16);
            this.noise(0.45, 0.2 * musicScale, 'highpass', 2200, 6800, 0, 0.65, 'pink', 0.18, 0.8);
            const fanfare = [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0];
            fanfare.forEach((f, i) => {
              this.chime(f, 0.88, 0.12 * musicScale, i * 0.038, 0.88);
            });
            // Regal bass chord bloom
            this.chime(293.66, 1.05, 0.11 * musicScale, 0.0, 0.82);
            this.chime(440.0, 1.02, 0.095 * musicScale, 0.04, 0.82);
            this.chime(2349.32, 0.9, 0.065 * musicScale, 0.24, 0.9);
          }
        }
      }

      const sound = new SoundEngine();

      const _syncAudioBgState = () => {
        const hidden = (typeof document !== 'undefined' && document.visibilityState === 'hidden');
        sound.setBackgroundPaused(hidden);
      };
      document.addEventListener('visibilitychange', _syncAudioBgState);
      window.addEventListener('pagehide', () => sound.setBackgroundPaused(true));
      window.addEventListener('freeze', () => sound.setBackgroundPaused(true));
      window.addEventListener('blur', () => {
        if (document.visibilityState === 'hidden' || !document.hasFocus()) {
          sound.setBackgroundPaused(true);
        }
      });
      window.addEventListener('pageshow', () => {
        if (document.visibilityState !== 'hidden') sound.setBackgroundPaused(false);
      });
      window.addEventListener('focus', () => {
        if (document.visibilityState !== 'hidden') sound.setBackgroundPaused(false);
      });
      document.addEventListener('resume', () => {
        if (document.visibilityState !== 'hidden') sound.setBackgroundPaused(false);
      });

