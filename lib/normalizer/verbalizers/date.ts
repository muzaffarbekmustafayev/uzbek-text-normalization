// Sana -> so'z (Date verbalizer)
//
// Qo'llab-quvvatlanadigan formatlar:
//   DD.MM.YYYY   06.06.2026
//   DD/MM/YYYY   06/06/2026
//   DD-MM-YYYY   06-06-2026
//   YYYY-yil / YYYY yil   2026-yil
//
// Kun -> tartib son, oy -> nom, yil -> miqdor son + "yil"
//   06.06.2026 -> "oltinchi iyun ikki ming yigirma oltinchi yil"

import { numberToWords } from "./number.js";
import { ordinalToWords } from "./ordinal.js";

const MONTHS = [
  "",
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentabr",
  "oktabr",
  "noyabr",
  "dekabr",
];

/** To'liq sana (kun.oy.yil) ni o'qiydi. Yil tartib son sifatida o'qiladi. */
export function fullDateToWords(day: number, month: number, year: number): string {
  const dayWords = ordinalToWords(day);
  const monthWords = MONTHS[month] ?? numberToWords(month);
  // O'zbek tilida yil tartib son shaklida: "2026-yil" -> "... yigirma oltinchi yil"
  const yearWords = ordinalToWords(year);
  return `${dayWords} ${monthWords} ${yearWords} yil`;
}

/** Faqat yil (YYYY-yil) ni o'qiydi: 2026 -> "ikki ming yigirma oltinchi yil" */
export function yearToWords(year: number): string {
  // "2026-yil" ko'pincha tartib son sifatida o'qiladi
  return `${ordinalToWords(year)} yil`;
}

/**
 * Matndagi sanalarni topib o'qiydigan regex-asoslangan almashtirgich.
 * Bitta token emas, gap darajasida ishlaydi (sana ko'p qismdan iborat).
 */
export function expandDates(
  text: string,
  onChange?: (from: string, to: string) => void
): string {
  // DD.MM.YYYY / DD/MM/YYYY / DD-MM-YYYY
  // Ortidan kelishi mumkin bo'lgan "yil" so'zini ham yutamiz (takror bo'lmasligi uchun:
  // sana o'qilishi allaqachon "... yil" bilan tugaydi).
  const dmy = /\b(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})\b(\s+yil\w*)?/g;
  text = text.replace(dmy, (m, d, mo, y) => {
    const day = parseInt(d, 10);
    const month = parseInt(mo, 10);
    const year = parseInt(y, 10);
    if (day < 1 || day > 31 || month < 1 || month > 12) return m;
    const out = fullDateToWords(day, month, year);
    onChange?.(m, out);
    return out;
  });

  // YYYY-yil / YYYY yil
  const yearOnly = /\b(\d{4})[-\s]?yil(?:i|ning|da|dan|ga)?\b/gi;
  text = text.replace(yearOnly, (m, y) => {
    const out = yearToWords(parseInt(y, 10));
    onChange?.(m, out);
    return out;
  });

  return text;
}
