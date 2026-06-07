// Qisqartmalarni kengaytirish (Abbreviation expander)

import { ABBREVIATIONS, abbreviationKeysByLength } from "../data/abbreviations.js";

/** Regex uchun maxsus belgilarni ekranlash. */
function esc(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function expandAbbreviations(
  text: string,
  onChange?: (from: string, to: string) => void
): string {
  for (const key of abbreviationKeysByLength()) {
    const expansion = ABBREVIATIONS[key];
    if (expansion === key) continue; // o'zgarmasa o'tkazib yuboramiz

    // Akronimlar (MChJ, AJ) — katta-kichik harfga aniq, so'z chegarasi bilan.
    // Nuqtali qisqartmalar (vil.) — katta-kichik harfga sezgir emas.
    const isAcronym = /^[A-ZА-Я]/.test(key) && !key.includes(".");
    const flags = isAcronym ? "g" : "gi";

    // So'z chegarasi: oldidan harf/raqam YOKI apostrof bo'lmasin.
    // Apostrofni qo'shish "so'm" ichidagi "m." ni qisqartma deb noto'g'ri
    // kengaytirishning oldini oladi.
    const pattern = new RegExp(`(?<![\\p{L}\\p{N}'])${esc(key)}`, flags + "u");

    text = text.replace(pattern, (m) => {
      onChange?.(m, expansion);
      return expansion;
    });
  }
  return text;
}
