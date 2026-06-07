// Vaqt -> so'z (Time verbalizer)
//
// HH:MM  ->  soat o'qilishi
//   14:30 -> "o'n to'rt o'ttiz"
//   09:00 -> "to'qqiz nol nol"
//   18:00 da -> "o'n sakkiz nol nolda"  (kelishik qo'shimchasi saqlanadi)

import { numberToWords } from "./number.js";
import { harmonizeSuffix } from "../morphology/harmony.js";

/** Daqiqani o'qiydi: 30 -> "o'ttiz", 05 -> "nol besh", 00 -> "nol nol" */
function minutesToWords(mm: number, raw: string): string {
  if (mm === 0) return "nol nol";
  if (mm < 10) return "nol " + numberToWords(mm);
  return numberToWords(mm);
}

/** HH:MM ni o'qiydi. prefixSoat=true bo'lsa oldiga "soat" qo'shadi. */
export function timeToWords(
  hh: number,
  mm: number,
  prefixSoat = false
): string {
  const hours = numberToWords(hh);
  const minutes = mm === 0 ? "nol nol" : minutesToWords(mm, String(mm));
  const body = `${hours} ${minutes}`;
  return prefixSoat ? `soat ${body}` : body;
}

/**
 * Matndagi HH:MM larni topib o'qiydi. Ortidan kelgan kelishik qo'shimchasi
 * (da/ga/dan/ni) oxirgi so'zga uyg'unlashtirib qo'shiladi.
 */
export function expandTimes(
  text: string,
  opts: { prefixSoat?: boolean } = {},
  onChange?: (from: string, to: string) => void
): string {
  // HH:MM ixtiyoriy qo'shimcha bilan: "14:30 da", "09:00da"
  const re = /\b([01]?\d|2[0-3]):([0-5]\d)\s?(da|ga|dan|gacha|ni|dagi)?\b/g;
  return text.replace(re, (m, h, mi, suffix) => {
    const hh = parseInt(h, 10);
    const mm = parseInt(mi, 10);
    let out = timeToWords(hh, mm, opts.prefixSoat);
    if (suffix) {
      // qo'shimchani oxirgi so'zga uyg'unlashtirib qo'shamiz
      const words = out.split(" ");
      const last = words.pop()!;
      words.push(harmonizeSuffix(last, suffix));
      out = words.join(" ");
    }
    onChange?.(m, out);
    return out;
  });
}
