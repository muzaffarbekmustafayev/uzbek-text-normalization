// Matn ichidagi miqdor va tartib sonlarni kengaytirish
// (Text-level cardinal & ordinal expansion)
//
// Bu modul gap darajasida ishlaydi va son bilan birikkan qo'shimchalarni
// (kelishik, ko'plik) tovush uyg'unligiga moslab ulaydi.

import { numberToWords, decimalToWords } from "./number.js";
import { ordinalToWords } from "./ordinal.js";
import { harmonizeSuffix } from "../morphology/harmony.js";

// Songa ulanishi mumkin bo'lgan qo'shimchalar (uzunroqlari oldin)
const SUFFIXES = ["gacha", "dagi", " dan", "ning", "dan", "lar", "ta", "da", "ga", "ni", "ga"];
const SUFFIX_ALT = "gacha|dagi|ning|dan|lar|ta|da|ga|ni";

/** Oxirgi so'zga qo'shimchani uyg'unlashtirib ulaydi. */
function attachSuffix(words: string, suffix: string): string {
  const parts = words.split(" ");
  const last = parts.pop()!;
  parts.push(harmonizeSuffix(last, suffix));
  return parts.join(" ");
}

/**
 * Tartib sonlarni kengaytiradi:
 *   5-bino   -> beshinchi bino
 *   3-sonli  -> uchinchi sonli
 *   20-asr   -> yigirmanchi asr
 *   5-da     -> beshinchida
 *   25-      -> yigirma beshinchi
 */
export function expandOrdinals(
  text: string,
  onChange?: (from: string, to: string) => void
): string {
  // 1) Son + tire + qo'shimcha (5-da, 100-ga) -> tartib son + qo'shimcha
  const ordSuffix = new RegExp(`\\b(\\d+)-(${SUFFIX_ALT})\\b`, "g");
  text = text.replace(ordSuffix, (m, num, suf) => {
    const ord = ordinalToWords(BigInt(num));
    const out = attachSuffix(ord, suf);
    onChange?.(m, out);
    return out;
  });

  // 2) Son + tire + "chi/inchi/nchi" (5-chi) -> shunchaki tartib son
  text = text.replace(/\b(\d+)-(?:inchi|nchi|chi)\b/g, (m, num) => {
    const out = ordinalToWords(BigInt(num));
    onChange?.(m, out);
    return out;
  });

  // 3) Son + tire + so'z (5-bino) -> tartib son + bo'shliq + so'z
  text = text.replace(/\b(\d+)-(\p{L}[\p{L}']*)/gu, (m, num, word) => {
    const ord = ordinalToWords(BigInt(num));
    const out = `${ord} ${word}`;
    onChange?.(m, out);
    return out;
  });

  // 4) Yolg'iz tire bilan tugagan son (5- ) -> tartib son
  text = text.replace(/\b(\d+)-(?!\d)/g, (m, num) => {
    const out = ordinalToWords(BigInt(num));
    onChange?.(m, out);
    return out;
  });

  return text;
}

/**
 * Qolgan miqdor sonlarni kengaytiradi (sanalar/vaqt/valyuta allaqachon
 * qayta ishlangan bo'lishi kerak). Guruh ajratgich (45 500) va kasr (3.14)
 * hamda qo'shimchalarni (150 dan -> bir yuz ellikdan) qo'llab-quvvatlaydi.
 */
export function expandCardinals(
  text: string,
  onChange?: (from: string, to: string) => void
): string {
  // 1) Kasr sonlar: 3,14 yoki 3.14 -> "uch butun o'n to'rt"
  text = text.replace(/\b(\d+)[.,](\d+)\b/g, (m, a, b) => {
    const out = decimalToWords(a, b);
    onChange?.(m, out);
    return out;
  });

  // 1.5) Manfiy son: oldida harf/raqam bo'lmagan "-5" -> "minus besh"
  text = text.replace(/(?<![\d\p{L}'])-(\d+)\b/gu, (m, num) => {
    const out = "minus " + numberToWords(BigInt(num));
    onChange?.(m, out);
    return out;
  });

  // 2) Guruhlangan son (45 500, 1 250 000) + ixtiyoriy qo'shimcha
  const grouped = new RegExp(`\\b(\\d{1,3}(?:\\s\\d{3})+)(?:\\s?(${SUFFIX_ALT}))?\\b`, "g");
  text = text.replace(grouped, (m, num, suf) => {
    let out = numberToWords(BigInt(num.replace(/\s/g, "")));
    if (suf) out = attachSuffix(out, suf);
    onChange?.(m, out);
    return out;
  });

  // 3) Oddiy son + ixtiyoriy qo'shimcha (12, 150 dan, 5 ta)
  const plain = new RegExp(`\\b(\\d+)(?:\\s?(${SUFFIX_ALT}))?\\b`, "g");
  text = text.replace(plain, (m, num, suf) => {
    let out = numberToWords(BigInt(num));
    if (suf) out = attachSuffix(out, suf);
    onChange?.(m, out);
    return out;
  });

  return text;
}
