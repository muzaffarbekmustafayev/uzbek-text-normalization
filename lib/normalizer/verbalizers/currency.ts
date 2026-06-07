// Valyuta -> so'z (Currency verbalizer)
//
//   100$      -> "yuz dollar"
//   $100      -> "yuz dollar"
//   50 €      -> "ellik yevro"
//   5000 so'm -> "besh ming so'm"   (raqamni so'zga, so'm o'zgarmas)
//   1500 UZS  -> "bir ming besh yuz so'm"

import { numberToWords } from "./number.js";
import { harmonizeSuffix } from "../morphology/harmony.js";

// Valyuta nomiga ulanishi mumkin bo'lgan kelishik qo'shimchalari
const CUR_SUFFIX = "gacha|dagi|dan|ning|lar|da|ga|ni";

/** Valyuta nomiga kelishik qo'shimchasini uyg'unlashtirib ulaydi. */
function withCurrencySuffix(name: string, suffix?: string): string {
  return suffix ? harmonizeSuffix(name, suffix) : name;
}

/** Valyuta belgisi/kodi -> o'zbekcha nomi */
const CURRENCY: Record<string, string> = {
  $: "dollar",
  "€": "yevro",
  "£": "funt sterling",
  "₽": "rubl",
  "¥": "yen",
  usd: "dollar",
  eur: "yevro",
  gbp: "funt sterling",
  rub: "rubl",
  uzs: "so'm",
  "so'm": "so'm",
  som: "so'm",
};

/** Raqam ichidagi guruh ajratgichlarni (bo'shliq, vergul) olib tashlaydi. */
function cleanNumber(raw: string): string {
  return raw.replace(/[\s,]/g, "");
}

export function expandCurrency(
  text: string,
  onChange?: (from: string, to: string) => void
): string {
  // 1) Belgi sondan OLDIN: $100, €50 (+ ixtiyoriy qo'shimcha)
  // Raqam guruhi DIGIT bilan tugashi shart — aks holda ortidagi bo'shliq
  // ham yutilib, keyingi so'z bilan qo'shilib ketadi ($1000 yetarli -> ...).
  const symbolBefore = new RegExp(`([$€£₽¥])\\s?(\\d(?:[\\d\\s,]*\\d)?)(?:\\s?(${CUR_SUFFIX})(?![\\p{L}]))?`, "gu");
  text = text.replace(symbolBefore, (m, sym, num, suffix) => {
    const n = numberToWords(BigInt(cleanNumber(num)));
    const out = `${n} ${withCurrencySuffix(CURRENCY[sym], suffix)}`;
    onChange?.(m, out);
    return out;
  });

  // 2) Belgi sondan KEYIN: 100$, 50 € (+ ixtiyoriy qo'shimcha)
  const symbolAfter = new RegExp(`(\\d(?:[\\d\\s,]*\\d)?)\\s?([$€£₽¥])(?:\\s?(${CUR_SUFFIX})(?![\\p{L}]))?`, "gu");
  text = text.replace(symbolAfter, (m, num, sym, suffix) => {
    const n = numberToWords(BigInt(cleanNumber(num)));
    const out = `${n} ${withCurrencySuffix(CURRENCY[sym], suffix)}`;
    onChange?.(m, out);
    return out;
  });

  // 3) Son + valyuta kodi/so'zi: 5000 so'm, 1500 UZS, 20 USD (+ ixtiyoriy qo'shimcha)
  const withCode = new RegExp(`(\\d(?:[\\d\\s,]*\\d)?)\\s?(so'm|som|UZS|USD|EUR|GBP|RUB|uzs|usd|eur|gbp|rub)(?:(${CUR_SUFFIX})(?![\\p{L}]))?\\b`, "gu");
  text = text.replace(withCode, (m, num, code, suffix) => {
    const name = CURRENCY[code.toLowerCase()] ?? code;
    const n = numberToWords(BigInt(cleanNumber(num)));
    const out = `${n} ${withCurrencySuffix(name, suffix)}`;
    onChange?.(m, out);
    return out;
  });

  return text;
}
