export type NickHero = "helaine" | "ban";
export type NickLang = "tr" | "en" | "de" | "fr";

export interface NickVoiceSpec {
  hero: NickHero;
  lang: NickLang;
  idx: 1 | 2 | 3;
  bcp47: string;
  voice: string;
  text: string;
  style: string;
}

const HELAINE_STYLE_BY_LANG: Record<NickLang, string> = {
  tr: "Native fluent Istanbul Turkish speaker, gentle, warm, gracious, regal young fantasy mage heroine voice, cinematic AAA game studio recording, clear crisp diction, sincere inspiring emotion, smooth pacing, no foreign accent",
  en: "Clear neutral American English speaker, gentle, warm, gracious, regal young fantasy mage heroine voice, cinematic AAA game studio recording, clear crisp diction, sincere inspiring emotion, smooth pacing",
  de: "Native fluent High German speaker, gentle, warm, gracious, regal young fantasy mage heroine voice, cinematic AAA game studio recording, clear crisp diction, sincere inspiring emotion, smooth pacing, no foreign accent",
  fr: "Native fluent Parisian French speaker, gentle, warm, gracious, regal young fantasy mage heroine voice, cinematic AAA game studio recording, clear crisp diction, sincere inspiring emotion, smooth pacing, no foreign accent",
};

const BAN_STYLE_BY_LANG: Record<NickLang, string> = {
  tr: "Native fluent Istanbul Turkish speaker, bold, confident, heroic, energetic storm warrior male voice, cinematic AAA game studio recording, charismatic warm grit, punchy inspiring delivery, no foreign accent",
  en: "Clear neutral American English speaker, bold, confident, heroic, energetic storm warrior male voice, cinematic AAA game studio recording, charismatic warm grit, punchy inspiring delivery",
  de: "Native fluent High German speaker, bold, confident, heroic, energetic storm warrior male voice, cinematic AAA game studio recording, charismatic warm grit, punchy inspiring delivery, no foreign accent",
  fr: "Native fluent Parisian French speaker, bold, confident, heroic, energetic storm warrior male voice, cinematic AAA game studio recording, charismatic warm grit, punchy inspiring delivery, no foreign accent",
};

export const LANG_TO_BCP47: Record<NickLang, string> = {
  tr: "tr-TR",
  en: "en-US",
  de: "de-DE",
  fr: "fr-FR",
};

export const NICK_DIALOGUE_TEXTS: Record<NickHero, Record<NickLang, [string, string, string]>> = {
  helaine: {
    tr: [
      "Hadi savaşçı, bir isim belirleyelim ve yolculuğumuza başlayalım!",
      "Ruhunu yansıtan bir isim seç kahraman. Ejderhalar senin yanında yükselecek!",
      "Kaderimiz yazılmayı bekliyor. Bana adını söyle ve efsanemizi başlatalım!",
    ],
    en: [
      "Come, warrior! Let us choose a name and begin our journey!",
      "Choose a name worthy of your spirit. The dragons will rise with you!",
      "Our destiny awaits. Tell me your name, and let our legend begin!",
    ],
    de: [
      "Komm, Krieger! Lass uns einen Namen wählen und unsere Reise beginnen!",
      "Wähle einen Namen, der deinen Geist widerspiegelt. Die Drachen erheben sich mit dir!",
      "Unser Schicksal wartet. Nenne mir deinen Namen, und lass unsere Legende beginnen!",
    ],
    fr: [
      "Allons, guerrier ! Choisissons un nom et commençons notre aventure !",
      "Choisis un nom digne de ton esprit. Les dragons s'élèveront avec toi !",
      "Notre destin n'attend que nous. Dis-moi ton nom, et écrivons notre légende !",
    ],
  },
  ban: {
    tr: [
      "Hazır mısın savaşçı? Efsanevi bir isim seç ve fırtına başlasın!",
      "Haydi ortak, akıllara kazınacak bir ad belirle de arenayı sarsalım!",
      "Yıldırımlar çağırıyor! İsmini yaz, bu macerada kimse önümüzde duramaz!",
    ],
    en: [
      "Ready, warrior? Pick a legendary name and let the storm begin!",
      "Come on, partner! Forge an unforgettable name and let's shake the arena!",
      "The thunder is calling! Claim your name, nobody can stop us now!",
    ],
    de: [
      "Bereit, Krieger? Wähle einen legendären Namen und lass den Sturm beginnen!",
      "Los, Partner! Erschaffe einen unvergesslichen Namen und lass uns die Arena erschüttern!",
      "Der Donner ruft! Nimm dir deinen Namen, niemand kann uns aufhalten!",
    ],
    fr: [
      "Prêt, guerrier ? Choisis un nom légendaire et que la tempête commence !",
      "Allez, partenaire ! Forge un nom inoubliable et faisons trembler l'arène !",
      "Le tonnerre appelle ! Choisis ton nom, personne ne pourra nous arrêter !",
    ],
  },
};

export const ALL_NICK_VOICE_SPECS: NickVoiceSpec[] = [];
export const NICK_VOICE_MAP: Record<string, NickVoiceSpec> = {};

const HEROES: NickHero[] = ["helaine", "ban"];
const LANGS: NickLang[] = ["tr", "en", "de", "fr"];

for (const hero of HEROES) {
  for (const lang of LANGS) {
    const lines = NICK_DIALOGUE_TEXTS[hero][lang];
    lines.forEach((text, i) => {
      const idx = (i + 1) as 1 | 2 | 3;
      const spec: NickVoiceSpec = {
        hero,
        lang,
        idx,
        bcp47: LANG_TO_BCP47[lang],
        voice: hero === "helaine" ? "Aoede" : "Fenrir",
        text,
        style: hero === "helaine" ? HELAINE_STYLE_BY_LANG[lang] : BAN_STYLE_BY_LANG[lang],
      };
      ALL_NICK_VOICE_SPECS.push(spec);
      NICK_VOICE_MAP[`${hero}_${lang}_${idx}`] = spec;
    });
  }
}
