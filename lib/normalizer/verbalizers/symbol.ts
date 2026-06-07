// Simvol va foiz -> so'z (Symbol & percent verbalizer)
//
//   25%   -> "yigirma besh foiz"
//   +     -> "plyus",  =  -> "teng",  №  -> "raqam",  &  -> "va"
//   2+3=5 -> "ikki plyus uch teng besh"

import { numberToWords } from "./number.js";
import { harmonizeSuffix } from "../morphology/harmony.js";

const SYMBOLS: Record<string, string> = {
  "+": "plyus",
  "=": "teng",
  "№": "raqam",
  "&": "va",
  "×": "marta",
  "÷": "bo'linadi",
};

export function expandPercent(
  text: string,
  onChange?: (from: string, to: string) => void
): string {
  // 25% / 25 % + ixtiyoriy kelishik qo'shimchasi (100% ga -> yuz foizga).
  // Qo'shimcha bo'lmasa, %dan keyingi bo'shliq yutilmasligi kerak.
  const re = /(\d[\d\s,]*)\s?%(?:\s?(da|ga|dan|ni|gacha|dagi|ning|lar)(?![\p{L}]))?/gu;
  return text.replace(re, (m, num, suffix) => {
    const n = numberToWords(BigInt(num.replace(/[\s,]/g, "")));
    let out = `${n} foiz`;
    if (suffix) out = `${n} ${harmonizeSuffix("foiz", suffix)}`;
    onChange?.(m, out);
    return out;
  });
}

export function expandSymbols(
  text: string,
  onChange?: (from: string, to: string) => void
): string {
  // Matematik ifoda ichidagi simvollar (raqamlar bilan o'ralgan)
  for (const [sym, word] of Object.entries(SYMBOLS)) {
    const escaped = sym.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`\\s?${escaped}\\s?`, "g");
    text = text.replace(re, (m) => {
      onChange?.(sym, word);
      return ` ${word} `;
    });
  }
  return text.replace(/\s+/g, " ").trim();
}
