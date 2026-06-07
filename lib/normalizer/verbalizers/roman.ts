// Rim raqamlari -> so'z (Roman numeral verbalizer)
//
//   XXI asr  -> "yigirma birinchi asr"  (asr/avlod oldida tartib son)
//   II jahon urushi -> "ikkinchi jahon urushi"
//
// Rim raqamlari ko'pincha tartib son ma'nosida keladi, shuning uchun
// "asr", "bob", "qism", "jild", "jahon" kabi so'zlardan oldin tartib songa
// aylantiramiz.

import { ordinalToWords } from "./ordinal.js";

const ROMAN_MAP: Array<[string, number]> = [
  ["M", 1000],
  ["CM", 900],
  ["D", 500],
  ["CD", 400],
  ["C", 100],
  ["XC", 90],
  ["L", 50],
  ["XL", 40],
  ["X", 10],
  ["IX", 9],
  ["V", 5],
  ["IV", 4],
  ["I", 1],
];

/** Rim raqam stringini butun songa aylantiradi (yaroqsiz bo'lsa null). */
export function romanToInt(roman: string): number | null {
  const s = roman.toUpperCase();
  let i = 0;
  let value = 0;
  for (const [sym, val] of ROMAN_MAP) {
    while (s.startsWith(sym, i)) {
      value += val;
      i += sym.length;
    }
  }
  if (i !== s.length || value === 0) return null;
  return value;
}

// Tartib son ma'nosini bildiruvchi kontekst so'zlari
const ORDINAL_CONTEXT = /(asr|asrda|asrning|bob|qism|jild|jahon|guruh|kurs|sinf)/i;

export function expandRoman(
  text: string,
  onChange?: (from: string, to: string) => void
): string {
  // Kamida bitta rim harfidan iborat, so'z chegarasi bilan
  const re = /\b([MDCLXVI]{1,15})\b(\s+\p{L}+)?/gu;
  return text.replace(re, (m, roman, tail = "") => {
    const val = romanToInt(roman);
    if (val === null) return m;
    // Aniqlikni saqlash uchun: rim raqamini faqat tartib son ma'nosini
    // bildiruvchi kontekst so'zi (asr, jahon, bob, ...) bilan kelganda
    // aylantiramiz. Aks holda (LCD, AJ kabi so'zlarni buzmaslik uchun) tegmaymiz.
    if (!ORDINAL_CONTEXT.test(tail)) return m;
    const words = ordinalToWords(val);
    const out = words + tail;
    onChange?.(roman, words);
    return out;
  });
}
