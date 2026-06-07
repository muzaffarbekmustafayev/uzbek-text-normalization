// Normalizatsiya quvuri (Pipeline orchestrator)
//
// Modullarni TO'G'RI TARTIBDA ishga tushiradi. Tartib muhim:
// murakkab tuzilmalar (sana, vaqt, valyuta) oddiy sonlardan OLDIN
// qayta ishlanishi kerak, aks holda ularning raqamlari noto'g'ri
// "yalang' son" sifatida o'qiladi.

import type { Change, NormalizationResult, NormalizerOptions } from "./types.js";
import { normalizeOrthography } from "./orthography.js";
import { expandDates } from "./verbalizers/date.js";
import { expandTimes } from "./verbalizers/time.js";
import { expandCurrency } from "./verbalizers/currency.js";
import { expandPercent, expandSymbols } from "./verbalizers/symbol.js";
import { expandRoman } from "./verbalizers/roman.js";
import { expandAbbreviations } from "./verbalizers/abbrev.js";
import { expandOrdinals, expandCardinals } from "./verbalizers/numberText.js";

const DEFAULTS: Required<NormalizerOptions> = {
  fixOrthography: true,
  timePrefixSoat: false,
  trackChanges: true,
};

/**
 * Matnni TTS uchun normallashtiradi.
 * @returns natija matni va qilingan o'zgarishlar ro'yxati
 */
export function normalize(
  input: string,
  options: NormalizerOptions = {}
): NormalizationResult {
  const opts = { ...DEFAULTS, ...options };
  const changes: Change[] = [];

  // O'zgarish yozuvchi yordamchilar (kategoriya bilan)
  const track =
    (category: Change["category"]) => (from: string, to: string) => {
      if (opts.trackChanges) changes.push({ from, to, category });
    };

  let text = input;

  // 0) Imlo / Unicode normalizatsiyasi
  if (opts.fixOrthography) {
    const before = text;
    text = normalizeOrthography(text);
    if (opts.trackChanges && before !== text) {
      changes.push({ from: "imlo", to: "standartlashtirildi", category: "PLAIN" });
    }
  }

  // 1) Sana (DD.MM.YYYY, YYYY-yil) — raqamlardan oldin
  text = expandDates(text, track("DATE"));

  // 2) Vaqt (HH:MM)
  text = expandTimes(text, { prefixSoat: opts.timePrefixSoat }, track("TIME"));

  // 3) Valyuta ($, so'm, USD)
  text = expandCurrency(text, track("CURRENCY"));

  // 4) Foiz (%)
  text = expandPercent(text, track("PERCENT"));

  // 5) Rim raqamlari (XXI asr) — kontekst bilan
  text = expandRoman(text, track("ROMAN"));

  // 6) Qisqartmalar (vil., MChJ, km)
  text = expandAbbreviations(text, track("ABBREV"));

  // 7) Tartib sonlar (5-bino, 3-sonli)
  text = expandOrdinals(text, track("ORDINAL"));

  // 8) Qolgan miqdor sonlar (12, 45 500, 150 dan)
  text = expandCardinals(text, track("CARDINAL"));

  // 9) Matematik simvollar (+ = №) — sonlardan keyin
  text = expandSymbols(text, track("SYMBOL"));

  // 10) Yakuniy bo'shliq tozalash
  text = text.replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").trim();

  return {
    originalText: input,
    normalizedText: text,
    changes,
  };
}
