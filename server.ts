import "dotenv/config";
import express from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { NICK_VOICE_MAP } from "./src/nickVoiceData.js";
import { HERO_SELECT_VOICE_MAP } from "./src/heroVoiceData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const VOICE_CACHE_DIR = path.resolve(__dirname, "cache", "voices");
fs.mkdirSync(VOICE_CACHE_DIR, { recursive: true });

// Audio TTS requires v1beta; single module-scope client
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Expressive human announcer lines escalating like Block Blast! / arcade classics
const ANNOUNCER_LINES: Record<number, { text: string; style: string; voice: string }> = {
  1: {
    text: "Good!",
    voice: "Puck",
    style: "Upbeat, warm, smiling mobile puzzle game announcer, crisp punchy energy, short and lively",
  },
  2: {
    text: "Great!",
    voice: "Puck",
    style: "Excited, joyful, energetic arcade game announcer, bright upward inflection, crisp delivery",
  },
  3: {
    text: "Amazing!",
    voice: "Puck",
    style: "Clear, neutral standard American English accent, crisp bright enthusiastic mobile game announcer, short punchy joyful delivery, no exaggerated accent or drawl",
  },
  4: {
    text: "Perfect!",
    voice: "Puck",
    style: "Euphoric, ecstatic, triumphant game announcer celebrating a flawless combo with big energy",
  },
  5: {
    text: "Unbelievable!",
    voice: "Fenrir",
    style: "Mind-blown, booming, stadium-hype arcade announcer shouting with raw awe and excitement",
  },
  6: {
    text: "Legendary!",
    voice: "Fenrir",
    style: "Epic, majestic, powerful heroic game announcer roaring an unforgettable victory callout",
  },
};

const HERO_VOICE_LINES: Record<string, { text: string; style: string; voice: string }> = {
  "helaine_1": {
    text: "Thank you for choosing me. Let us begin our journey!",
    voice: "Aoede",
    style: "Polite, kind, gentle, warm young fantasy heroine voice, clear neutral American English, soft sincere gratitude with uplifting cinematic warmth",
  },
  "helaine_2": {
    text: "It is an honor to stand with you. Shall we begin?",
    voice: "Aoede",
    style: "Graceful, gentle, kind and polite female fantasy mage voice, clear neutral American English, calm inspiring cinematic tone",
  },
  "ban_1": {
    text: "Great choice! I knew you'd pick me. Let's get started!",
    voice: "Fenrir",
    style: "Confident, excited, energetic heroic male game character voice, clear neutral American English, bold charismatic smile, dynamic cinematic punch",
  },
  "ban_2": {
    text: "Awesome! Together we're unstoppable. Let's go!",
    voice: "Fenrir",
    style: "Bold, enthusiastic, confident male adventure hero voice, clear neutral American English, exhilarating cinematic energy, punchy upbeat delivery",
  },
};

const memCache = new Map<string, Buffer>();
const inFlight = new Map<string, Promise<Buffer>>();

async function synthesizeAndCacheWav(
  cacheKey: string,
  fileName: string,
  spec: { text: string; style: string; voice: string; language?: string; model?: string }
): Promise<Buffer> {
  const cached = memCache.get(cacheKey);
  if (cached) return cached;

  const filePath = path.join(VOICE_CACHE_DIR, fileName);
  if (fs.existsSync(filePath)) {
    const buf = fs.readFileSync(filePath);
    if (buf.length > 44) {
      memCache.set(cacheKey, buf);
      return buf;
    }
  }

  const pending = inFlight.get(cacheKey);
  if (pending) return pending;

  const job = (async () => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not configured on the server");
      }
      const interaction = await audioAi.interactions.create({
        model: spec.model || "gemini-3.8-flash-tts",
        input: [
          {
            type: "text",
            text: spec.text,
            annotations: [
              {
                type: "speech_metadata",
                style: spec.style,
              },
            ],
          },
        ],
        response_format: { type: "audio" },
        generation_config: {
          speech_config: [
            {
              language: spec.language || "en-US",
              voice: spec.voice,
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        throw new Error("TTS response did not include audio data");
      }

      const wavBuf = Buffer.from(audio.data, "base64");
      memCache.set(cacheKey, wavBuf);
      try {
        fs.writeFileSync(filePath, wavBuf);
      } catch (writeErr) {
        console.warn("Could not persist voice cache file:", writeErr);
      }
      return wavBuf;
    } finally {
      inFlight.delete(cacheKey);
    }
  })();

  inFlight.set(cacheKey, job);
  return job;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "32kb" }));

  app.get("/api/server-time", (_req, res) => {
    const nowMs = Date.now();
    const formattedHHmm = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Istanbul",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(nowMs));
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({
      nowMs,
      timezone: "Europe/Istanbul",
      utcOffset: "UTC+3",
      formattedHHmm,
    });
  });

  app.get("/api/voice/:rank", async (req, res) => {
    const rank = Number.parseInt(req.params.rank, 10);
    if (!Number.isInteger(rank) || !ANNOUNCER_LINES[rank]) {
      res.status(400).json({ error: "Invalid combo rank (expected 1..6)" });
      return;
    }
    try {
      const wav = await synthesizeAndCacheWav(`combo_${rank}`, `combo_${rank}.wav`, ANNOUNCER_LINES[rank]);
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.status(200).send(wav);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to generate announcer audio";
      console.error(`/api/voice/${rank} error:`, message);
      res.status(502).json({ error: message });
    }
  });

  app.get("/api/hero-voice/:hero/:idx", async (req, res) => {
    const hero = String(req.params.hero || "").toLowerCase();
    const idx = Number.parseInt(req.params.idx, 10);
    const key = `${hero}_${idx}`;
    const spec = HERO_VOICE_LINES[key];
    if (!spec) {
      res.status(400).json({ error: "Invalid hero voice key" });
      return;
    }
    try {
      const wav = await synthesizeAndCacheWav(`hero_${key}`, `hero_${key}.wav`, spec);
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.status(200).send(wav);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to generate hero voice audio";
      console.error(`/api/hero-voice/${hero}/${idx} error:`, message);
      res.status(502).json({ error: message });
    }
  });

  app.get("/api/hero-select-voice/:hero/:lang/:idx", async (req, res) => {
    const hero = String(req.params.hero || "").toLowerCase();
    const lang = String(req.params.lang || "").toLowerCase();
    const idx = Number.parseInt(req.params.idx, 10);
    const key = `${hero}_${lang}_${idx}`;
    const spec = HERO_SELECT_VOICE_MAP[key];
    if (!spec) {
      res.status(400).json({ error: "Invalid hero-select voice key" });
      return;
    }
    const bundledMp3 = path.resolve(__dirname, "public", "assets", "audio", "hero", `hero_${key}.mp3`);
    if (fs.existsSync(bundledMp3)) {
      res.setHeader("Content-Type", "audio/mpeg");
      res.setHeader("Cache-Control", "public, max-age=604800");
      res.status(200).sendFile(bundledMp3);
      return;
    }
    const bundledPath = path.resolve(__dirname, "public", "assets", "audio", "hero", `hero_${key}.wav`);
    if (fs.existsSync(bundledPath)) {
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=604800");
      res.status(200).sendFile(bundledPath);
      return;
    }
    try {
      const wav = await synthesizeAndCacheWav(`hero_sel_${key}_v2`, `hero_${key}_v2.wav`, {
        text: spec.ttsText || spec.text,
        style: spec.style,
        voice: spec.voice,
        language: spec.bcp47,
        model: "gemini-3.8-flash-tts",
      });
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.status(200).send(wav);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to generate hero-select voice audio";
      console.error(`/api/hero-select-voice/${hero}/${lang}/${idx} error:`, message);
      res.status(502).json({ error: message });
    }
  });

  app.get("/api/nick-voice/:hero/:lang/:idx", async (req, res) => {
    const hero = String(req.params.hero || "").toLowerCase();
    const lang = String(req.params.lang || "").toLowerCase();
    const idx = Number.parseInt(req.params.idx, 10);
    const key = `${hero}_${lang}_${idx}`;
    const spec = NICK_VOICE_MAP[key];
    if (!spec) {
      res.status(400).json({ error: "Invalid nick voice key" });
      return;
    }
    const bundledMp3 = path.resolve(__dirname, "public", "assets", "audio", "nick", `nick_${key}.mp3`);
    if (fs.existsSync(bundledMp3)) {
      res.setHeader("Content-Type", "audio/mpeg");
      res.setHeader("Cache-Control", "public, max-age=604800");
      res.status(200).sendFile(bundledMp3);
      return;
    }
    const bundledPath = path.resolve(__dirname, "public", "assets", "audio", "nick", `nick_${key}.wav`);
    if (fs.existsSync(bundledPath)) {
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=604800");
      res.status(200).sendFile(bundledPath);
      return;
    }
    try {
      const wav = await synthesizeAndCacheWav(`nick_${key}`, `nick_${key}.wav`, {
        text: spec.text,
        style: spec.style,
        voice: spec.voice,
        language: spec.bcp47,
        model: "gemini-3.8-flash-lite-tts",
      });
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.status(200).send(wav);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to generate nickname voice audio";
      console.error(`/api/nick-voice/${hero}/${lang}/${idx} error:`, message);
      res.status(502).json({ error: message });
    }
  });

  app.get("/api/air-reserved-voice/:lang", async (req, res) => {
    const lang = String(req.params.lang || "en").toLowerCase();
    const lines: Record<string, { bcp47: string; text: string; style: string }> = {
      tr: {
        bcp47: "tr-TR",
        text: "Yoldaşlarının ismi ruhlarına kazındı, onları alamazsın!",
        style: "Native fluent Istanbul Turkish speaker, deep majestic ancient sky dragon male voice, playful cheeky amused theatrical scolding tone, cinematic AAA game studio recording, rich resonant booming baritone, crisp clear diction, no foreign accent",
      },
      en: {
        bcp47: "en-US",
        text: "Your companions names are etched into their souls. You cannot take them!",
        style: "Clear neutral American English speaker, deep majestic ancient sky dragon male voice, playful cheeky amused theatrical scolding tone, cinematic AAA game studio recording, rich resonant booming baritone, crisp clear diction",
      },
      de: {
        bcp47: "de-DE",
        text: "Die Namen deiner Gefährten sind in ihre Seelen eingebrannt. Du kannst sie nicht nehmen!",
        style: "Native fluent High German speaker, deep majestic ancient sky dragon male voice, playful cheeky amused theatrical scolding tone, cinematic AAA game studio recording, rich resonant booming baritone, crisp clear diction, no foreign accent",
      },
      fr: {
        bcp47: "fr-FR",
        text: "Les noms de tes compagnons sont gravés dans leurs âmes. Tu ne peux pas les prendre !",
        style: "Native fluent Parisian French speaker, deep majestic ancient sky dragon male voice, playful cheeky amused theatrical scolding tone, cinematic AAA game studio recording, rich resonant booming baritone, crisp clear diction, no foreign accent",
      },
    };
    const spec = lines[lang];
    if (!spec) {
      res.status(400).json({ error: "Invalid language code" });
      return;
    }
    const bundledMp3 = path.resolve(__dirname, "public", "assets", "audio", "nick", `air_reserved_${lang}.mp3`);
    if (fs.existsSync(bundledMp3)) {
      res.setHeader("Content-Type", "audio/mpeg");
      res.setHeader("Cache-Control", "public, max-age=604800");
      res.status(200).sendFile(bundledMp3);
      return;
    }
    const bundledPath = path.resolve(__dirname, "public", "assets", "audio", "nick", `air_reserved_${lang}.wav`);
    if (fs.existsSync(bundledPath)) {
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=604800");
      res.status(200).sendFile(bundledPath);
      return;
    }
    try {
      const wav = await synthesizeAndCacheWav(`air_reserved_${lang}`, `air_reserved_${lang}.wav`, {
        text: spec.text,
        style: spec.style,
        voice: "Charon",
        language: spec.bcp47,
        model: "gemini-3.8-flash-lite-tts",
      });
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.status(200).send(wav);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to generate Air Dragon reserved voice";
      console.error(`/api/air-reserved-voice/${lang} error:`, message);
      res.status(502).json({ error: message });
    }
  });

  const ALLOWED_HEROES = new Set(["helaine", "ban"]);
  const ALLOWED_ELEMENTS = new Set(["Water", "Earth", "Fire", "Lightning", "Air"]);
  const LANG_NAMES: Record<string, string> = {
    tr: "Türkçe (Turkish)",
    en: "English",
    de: "Deutsch (German)",
    fr: "Français (French)",
  };

  interface TacticalDragonInput {
    id?: unknown;
    name?: unknown;
    element?: unknown;
    level?: unknown;
    hp?: unknown;
    atk?: unknown;
    def?: unknown;
    spd?: unknown;
  }

  function sanitizeStat(val: unknown, fallback = 0): number {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(0, Math.min(1000000, Math.round(n)));
  }

  function sanitizeLabel(val: unknown, maxLen: number, fallback: string): string {
    const s = String(val ?? "").replace(/[^\p{L}\p{N}\s'_-]/gu, "").trim();
    return s ? s.slice(0, maxLen) : fallback;
  }

  function sanitizeDragonList(raw: unknown): Array<{
    name: string;
    element: string;
    level: number;
    hp: number;
    atk: number;
    def: number;
    spd: number;
  }> {
    if (!Array.isArray(raw)) return [];
    return raw.slice(0, 4).map((item) => {
      const d = (item && typeof item === "object" ? item : {}) as TacticalDragonInput;
      const rawElem = sanitizeLabel(d.element, 20, "Unknown");
      const element = ALLOWED_ELEMENTS.has(rawElem) ? rawElem : "Unknown";
      return {
        name: sanitizeLabel(d.name, 32, `${element} Dragon`),
        element,
        level: Math.max(1, Math.min(100, sanitizeStat(d.level, 1))),
        hp: sanitizeStat(d.hp, 0),
        atk: sanitizeStat(d.atk, 0),
        def: sanitizeStat(d.def, 0),
        spd: sanitizeStat(d.spd, 0),
      };
    });
  }

  function sanitizeHeroInput(raw: unknown): {
    id: string;
    level: number;
    hp: number;
    atk: number;
    def: number;
    spd: number;
    synergyActive: boolean;
  } {
    const h = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
    const rawId = String(h.id ?? "helaine").toLowerCase();
    return {
      id: ALLOWED_HEROES.has(rawId) ? rawId : "helaine",
      level: Math.max(1, Math.min(100, sanitizeStat(h.level, 1))),
      hp: sanitizeStat(h.hp, 0),
      atk: sanitizeStat(h.atk, 0),
      def: sanitizeStat(h.def, 0),
      spd: sanitizeStat(h.spd, 0),
      synergyActive: Boolean(h.synergyActive),
    };
  }

  app.post("/api/tactical-analysis", async (req, res) => {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: "OPENROUTER_API_KEY is not configured. Please add it in Settings > Secrets.",
      });
      return;
    }

    const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;
    const rawLang = String(body.language || "en").toLowerCase().slice(0, 2);
    const langCode = LANG_NAMES[rawLang] ? rawLang : "en";
    const langLabel = LANG_NAMES[langCode];

    const playerHero = sanitizeHeroInput(body.playerHero);
    const enemyHero = sanitizeHeroInput(body.enemyHero);
    const playerDragons = sanitizeDragonList(body.playerDragons);
    const enemyDragons = sanitizeDragonList(body.enemyDragons);
    const enemyName = sanitizeLabel(body.enemyName, 28, "Opponent");

    if (playerDragons.length === 0 || enemyDragons.length === 0) {
      res.status(400).json({ error: "Both playerDragons and enemyDragons are required." });
      return;
    }

    const systemPrompt =
      `Sen 4v4 ejderha arenasının uzman taktik koçusun. Oyuncunun ve rakibin muhafız sinerjilerini ` +
      `(Helaine: Su/Toprak savunma +7% HP, Ban: Yıldırım/Ateş saldırı +12% ATK), ejderha element üstünlüklerini ` +
      `(Yıldırım > Su > Ateş > Hava > Toprak > Yıldırım; üstün %18 fazla, zayıf %12 az hasar vurur; insanlar nötrdür) ve SPD/ATK/DEF statlarını karşılaştır. ` +
      `Oyuncuya savaşı kazanması için dizilim veya hedef önceliği konusunda en fazla 3 cümlelik net bir taktik ver. ` +
      `Markdown başlık veya madde işareti kullanma. Yanıtını kesinlikle kullanıcının belirttiği şu dilde yaz: ${langLabel}.`;

    const matchupPayload = {
      player: {
        guardian: playerHero.id === "ban" ? "Ban" : "Helaine",
        synergyActive: playerHero.synergyActive,
        guardianStats: {
          lv: playerHero.level,
          hp: playerHero.hp,
          atk: playerHero.atk,
          def: playerHero.def,
          spd: playerHero.spd,
        },
        dragons: playerDragons,
      },
      enemy: {
        name: enemyName,
        guardian: enemyHero.id === "ban" ? "Ban" : "Helaine",
        synergyActive: enemyHero.synergyActive,
        guardianStats: {
          lv: enemyHero.level,
          hp: enemyHero.hp,
          atk: enemyHero.atk,
          def: enemyHero.def,
          spd: enemyHero.spd,
        },
        dragons: enemyDragons,
      },
    };

    try {
      const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "X-Title": "8x8 Dragons Arena Tactical Coach",
          ...(process.env.APP_URL ? { "HTTP-Referer": process.env.APP_URL } : {}),
        },
        body: JSON.stringify({
          model: "deepseek/deepseek-v4.1-flash-1214",
          max_tokens: 300,
          temperature: 0.45,
          reasoning: { effort: "none" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: JSON.stringify(matchupPayload) },
          ],
        }),
        signal: AbortSignal.timeout(15000),
      });

      if (!upstream.ok) {
        const errText = await upstream.text().catch(() => "");
        console.error("/api/tactical-analysis OpenRouter HTTP", upstream.status, errText.slice(0, 240));
        res.status(502).json({ error: "AI tactical service temporarily unavailable." });
        return;
      }

      const data = (await upstream.json()) as {
        choices?: Array<{
          finish_reason?: string;
          message?: { content?: unknown; reasoning?: unknown };
        }>;
        usage?: unknown;
      };
      const firstChoice = data?.choices?.[0];
      const rawContent = String(firstChoice?.message?.content ?? "");
      const cleaned = rawContent
        .replace(/<think>[\s\S]*?<\/think>/gi, "")
        .replace(/```[\s\S]*?```/g, "")
        .trim();

      if (!cleaned) {
        console.error(
          "/api/tactical-analysis empty content:",
          JSON.stringify({
            finish_reason: firstChoice?.finish_reason,
            hasReasoning: Boolean(firstChoice?.message?.reasoning),
            usage: data?.usage,
          })
        );
        res.status(502).json({ error: "AI returned an empty tactical recommendation." });
        return;
      }

      res.status(200).json({ analysis: cleaned.slice(0, 900) });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unexpected tactical analysis error";
      console.error("/api/tactical-analysis error:", msg);
      res.status(502).json({ error: "Failed to generate tactical analysis." });
    }
  });

  // --- Authoritative Weekly Leaderboard Validation & Reward Metadata ---
  const LEADERBOARD_SIGN_KEY =
    process.env.LEADERBOARD_HMAC_SECRET || crypto.randomBytes(32).toString("hex");
  const firebaseCfgPath = path.resolve(__dirname, "firebase-applet-config.json");
  let firebaseWebApiKey = "";
  try {
    const parsedCfg = JSON.parse(fs.readFileSync(firebaseCfgPath, "utf8")) as { apiKey?: string };
    firebaseWebApiKey = typeof parsedCfg.apiKey === "string" ? parsedCfg.apiKey : "";
  } catch {
    firebaseWebApiKey = "";
  }

  const getUtcIsoWeekId = (date = new Date()): string => {
    const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
    return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
  };

  const getUtcWeekResetRemainingMs = (date = new Date()): number => {
    const utcDay = date.getUTCDay() || 7;
    const daysUntilNextMon = 8 - utcDay;
    const nextMon = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + daysUntilNextMon, 0, 0, 0, 0);
    return Math.max(0, nextMon - date.getTime());
  };

  const getUtcPreviousWeekId = (date = new Date()): string => {
    const prev = new Date(date.getTime() - 7 * 86400000);
    return getUtcIsoWeekId(prev);
  };

  // Both Block Record and Arena share the same unified weekly reward tiers as requested
  const UNIFIED_WEEKLY_REWARDS = {
    1: { heart_elixir: 5, summon: 10, costume_shards: 3 },
    2: { heart_elixir: 3, summon: 5, costume_shards: 2 },
    3: { heart_elixir: 2, summon: 3, costume_shards: 1 },
    "4-10": { heart_elixir: 1, summon: 2, costume_shards: 0 },
  };

  const submitRateMap = new Map<string, number>();

  const verifyFirebaseIdToken = async (idToken: string): Promise<{ uid: string; email: string } | null> => {
    if (!idToken || idToken.length < 40 || idToken.length > 4096 || !firebaseWebApiKey) return null;
    try {
      const resp = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseWebApiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken }),
        }
      );
      if (!resp.ok) return null;
      const payload = (await resp.json()) as { users?: Array<{ localId?: string; email?: string }> };
      const u = payload.users?.[0];
      if (!u?.localId || !/^[a-zA-Z0-9_-]{1,128}$/.test(u.localId)) return null;
      return { uid: u.localId, email: typeof u.email === "string" ? u.email : "" };
    } catch {
      return null;
    }
  };

  app.get("/api/leaderboard/meta", (_req, res) => {
    const now = new Date();
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({
      nowMs: now.getTime(),
      weekId: getUtcIsoWeekId(now),
      previousWeekId: getUtcPreviousWeekId(now),
      resetInMs: getUtcWeekResetRemainingMs(now),
      rewards: {
        block_record: UNIFIED_WEEKLY_REWARDS,
        arena_score: UNIFIED_WEEKLY_REWARDS,
      },
    });
  });

  app.post("/api/leaderboard/submit", async (req, res) => {
    const authHeader = String(req.headers.authorization || "");
    const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!bearer) {
      res.status(401).json({ ok: false, error: "Authentication required." });
      return;
    }
    const verifiedUser = await verifyFirebaseIdToken(bearer);
    if (!verifiedUser) {
      res.status(401).json({ ok: false, error: "Invalid authentication token." });
      return;
    }

    const body = (req.body && typeof req.body === "object") ? (req.body as Record<string, unknown>) : {};
    const mode = body.mode === "arena_score" ? "arena_score" : body.mode === "block_record" ? "block_record" : "";
    if (!mode) {
      res.status(400).json({ ok: false, error: "Invalid leaderboard mode." });
      return;
    }

    const rawScore = Number(body.score);
    const maxScore = mode === "block_record" ? 50_000_000 : 500_000;
    if (!Number.isFinite(rawScore) || rawScore < 0 || rawScore > maxScore) {
      res.status(400).json({ ok: false, error: "Score outside valid bounds." });
      return;
    }
    const score = Math.floor(rawScore);

    // Rate-limit rapid repeated submissions per UID & mode (minimum 2.5s window)
    const nowMs = Date.now();
    const rateKey = `${verifiedUser.uid}:${mode}`;
    const lastMs = submitRateMap.get(rateKey) || 0;
    if (nowMs - lastMs < 2500) {
      res.status(429).json({ ok: false, error: "Please wait before submitting again." });
      return;
    }
    submitRateMap.set(rateKey, nowMs);
    if (submitRateMap.size > 5000) {
      const oldest = submitRateMap.keys().next().value;
      if (oldest) submitRateMap.delete(oldest);
    }

    const rawUsername = String(body.username || "").trim().replace(/[^A-Za-z0-9_-]/g, "").slice(0, 20);
    const username = rawUsername.length >= 2 ? rawUsername : "PLAYER";
    const rawAvatarId = String(body.avatarId || "helaine").trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32);
    const avatarId = rawAvatarId || "helaine";

    const weekId = getUtcIsoWeekId(new Date(nowMs));
    const resetInMs = getUtcWeekResetRemainingMs(new Date(nowMs));
    const signPayload = `${verifiedUser.uid}|${weekId}|${mode}|${score}|${nowMs}`;
    const signature = crypto
      .createHmac("sha256", LEADERBOARD_SIGN_KEY)
      .update(signPayload)
      .digest("hex");

    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({
      ok: true,
      uid: verifiedUser.uid,
      weekId,
      mode,
      score,
      username,
      avatarId,
      updatedAtMs: nowMs,
      resetInMs,
      signature,
    });
  });

  app.use("/assets", (_req, res, next) => {
    res.setHeader("Cache-Control", "public, max-age=3600");
    next();
  });

  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
