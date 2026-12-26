export type HeroVoiceId = "helaine" | "ban";
export type HeroVoiceLang = "tr" | "en" | "de" | "fr";

export interface HeroSelectVoiceSpec {
  hero: HeroVoiceId;
  lang: HeroVoiceLang;
  idx: 1 | 2 | 3;
  bcp47: string;
  voice: string;
  text: string;
  ttsText?: string;
  style: string;
}

const HELAINE_CORE =
  "Same consistent voice actress identity across every line: young adult female fantasy water-and-earth mage heroine, warm silky bright mezzo-soprano timbre with subtle royal elegance, constant microphone distance, constant pitch center and vocal tract resonance, dry close-mic AAA game studio condenser recording, crisp diction";

const BAN_CORE =
  "Same consistent voice actor identity across every line: young adult male fantasy storm-and-fire warrior hero, warm resonant energetic baritone-tenor timbre with a confident slight grin, constant microphone distance, constant pitch center and vocal chest resonance, do not whisper or drop to a muffled tone, dry close-mic AAA game studio condenser recording, crisp diction";

const LANG_ACCENT: Record<HeroVoiceLang, string> = {
  tr: "Native fluent Istanbul Turkish speaker, zero foreign accent on Turkish words",
  en: "Clear neutral American English speaker",
  de: "Native fluent High German speaker, no foreign accent",
  fr: "Native fluent Parisian French speaker, no foreign accent",
};

const HELAINE_MOODS: [string, string, string] = [
  "Excited, joyful, warm encouraging smile, crisp upbeat heroic energy",
  "Playfully teasing and lightly mocking Ban in the first sentence with a confident smirk, then commanding and proud in the second sentence on ruling water and earth. Pronounce Ban naturally as a single character name (never spelled letter by letter)",
  "Calm, deeply confident, regal and resolute authority with warm inspiring sincerity",
];

const BAN_MOODS: [string, string, string] = [
  "Excited, pumped up, eager for arena combat, bright heroic energy",
  "Playfully mocking, cheeky smirk, cocky yet friendly rivalry toward Helaine, confident delivery. Pronounce Helaine strictly the English way (/həˈleɪn/, two syllables 'Heh-LAYN', rhyming with 'rain', with a slight natural Turkish accent on that word only; NEVER 'Helene' or 'Helayni')",
  "Confident, proud, warm and hopeful — keep the exact same clear speaking volume, mic distance, and vocal brightness as lines 1 and 2, adding a genuine dreamer's smile at the end",
];

export const HERO_LANG_TO_BCP47: Record<HeroVoiceLang, string> = {
  tr: "tr-TR",
  en: "en-US",
  de: "de-DE",
  fr: "fr-FR",
};

export const HERO_SELECT_DIALOGUES: Record<HeroVoiceId, Record<HeroVoiceLang, [string, string, string]>> = {
  helaine: {
    tr: [
      "Beni seçmen ilk doğru kararın! Devam et şampiyon!",
      "Boşver bu BAN'ı! Suya ve toprağa hükmedelim!",
      "Zaferi hak ediyorsun! Senin seçimin, benim iradem.",
    ],
    en: [
      "Choosing me was your first right move! Keep going, champion!",
      "Forget about BAN! Let us rule water and earth together!",
      "You deserve victory! Your choice, my will.",
    ],
    de: [
      "Mich zu wählen war deine erste richtige Entscheidung! Weiter so, Champion!",
      "Vergiss BAN! Lass uns über Wasser und Erde herrschen!",
      "Du verdienst den Sieg! Deine Wahl, mein Wille.",
    ],
    fr: [
      "Me choisir était ta première bonne décision ! Continue comme ça, champion !",
      "Oublie BAN ! Régnons ensemble sur l'eau et la terre !",
      "Tu mérites la victoire ! Ton choix, ma volonté.",
    ],
  },
  ban: {
    tr: [
      "Arenada savaşmak için can atıyorum!",
      "Hadi ama HELAINE, ben daha güçlüyüm!",
      "En büyük hayalim kral olmak, belki bir gün gerçekleşir.",
    ],
    en: [
      "I can't wait to fight in the arena!",
      "Come on, HELAINE, I'm clearly stronger!",
      "My biggest dream is to become king, maybe one day it'll come true.",
    ],
    de: [
      "Ich kann es kaum erwarten, in der Arena zu kämpfen!",
      "Komm schon, HELAINE, ich bin eindeutig stärker!",
      "Mein größter Traum ist es, König zu werden, vielleicht wird er eines Tages wahr.",
    ],
    fr: [
      "J'ai hâte de combattre dans l'arène !",
      "Allez, HELAINE, je suis clairement plus fort !",
      "Mon plus grand rêve est de devenir roi, peut-être qu'un jour il se réalisera.",
    ],
  },
};

// Phonetic TTS overrides so proper names are spoken naturally while UI text keeps stylized capitalization
const HERO_SELECT_TTS_OVERRIDES: Partial<Record<string, string>> = {
  helaine_tr_2: "Boşver bu Ban'ı! Suya ve toprağa hükmedelim!",
  ban_tr_2: "Hadi ama Heleyn, ben daha güçlüyüm!",
};

export const ALL_HERO_VOICE_SPECS: HeroSelectVoiceSpec[] = [];
export const HERO_SELECT_VOICE_MAP: Record<string, HeroSelectVoiceSpec> = {};

const HEROES: HeroVoiceId[] = ["helaine", "ban"];
const LANGS: HeroVoiceLang[] = ["tr", "en", "de", "fr"];

for (const hero of HEROES) {
  for (const lang of LANGS) {
    const lines = HERO_SELECT_DIALOGUES[hero][lang];
    lines.forEach((text, i) => {
      const idx = (i + 1) as 1 | 2 | 3;
      const key = `${hero}_${lang}_${idx}`;
      const core = hero === "helaine" ? HELAINE_CORE : BAN_CORE;
      const mood = hero === "helaine" ? HELAINE_MOODS[i] : BAN_MOODS[i];
      const spec: HeroSelectVoiceSpec = {
        hero,
        lang,
        idx,
        bcp47: HERO_LANG_TO_BCP47[lang],
        voice: hero === "helaine" ? "Aoede" : "Fenrir",
        text,
        ttsText: HERO_SELECT_TTS_OVERRIDES[key],
        style: `${LANG_ACCENT[lang]}. ${core}. Emotion: ${mood}.`,
      };
      ALL_HERO_VOICE_SPECS.push(spec);
      HERO_SELECT_VOICE_MAP[key] = spec;
    });
  }
}
