// Son -> so'z (Cardinal number verbalizer)
//
// O'zbek sanoq tizimi muntazam (10 lik). Algoritm: sonni 3 xonali guruhlarga
// ajratamiz, har bir guruhni "yuz / o'n / birlik" tarzida o'qiymiz va razryad
// (ming, million, ...) qo'shamiz.

const UNITS = [
  "nol",
  "bir",
  "ikki",
  "uch",
  "to'rt",
  "besh",
  "olti",
  "yetti",
  "sakkiz",
  "to'qqiz",
];

const TENS = [
  "",
  "o'n",
  "yigirma",
  "o'ttiz",
  "qirq",
  "ellik",
  "oltmish",
  "yetmish",
  "sakson",
  "to'qson",
];

// Razryadlar: index 1 -> ming, 2 -> million, ...
const SCALES = ["", "ming", "million", "milliard", "trillion", "kvadrillion"];

/** 0..999 oralig'idagi sonni so'zga aylantiradi (bo'sh string 0 uchun guruhda). */
function tripletToWords(n: number): string {
  const parts: string[] = [];
  const hundreds = Math.floor(n / 100);
  const rem = n % 100;
  const tens = Math.floor(rem / 10);
  const units = rem % 10;

  if (hundreds > 0) {
    // "bir yuz" emas, shunchaki "yuz"; 2 yuz -> "ikki yuz"
    if (hundreds === 1) parts.push("yuz");
    else parts.push(UNITS[hundreds], "yuz");
  }
  if (tens > 0) parts.push(TENS[tens]);
  if (units > 0) parts.push(UNITS[units]);

  return parts.join(" ");
}

/**
 * Manfiy bo'lmagan butun sonni o'zbekcha so'zga aylantiradi.
 * Misol: 45500 -> "qirq besh ming besh yuz"
 */
export function numberToWords(value: number | bigint): string {
  let n = typeof value === "bigint" ? value : BigInt(Math.trunc(value));

  if (n === 0n) return "nol";

  let negative = false;
  if (n < 0n) {
    negative = true;
    n = -n;
  }

  // 3 xonali guruhlarga ajratish (kichik razryaddan boshlab)
  const groups: number[] = [];
  while (n > 0n) {
    groups.push(Number(n % 1000n));
    n = n / 1000n;
  }

  const words: string[] = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i];
    if (g === 0) continue;

    // Minglik guruhi 1 bo'lsa: ANIQ 1000 uchun "ming" (bir-siz),
    // lekin tarkibida boshqa razryadlar bo'lsa "bir ming"
    // (masalan 1991 -> "bir ming to'qqiz yuz to'qson bir").
    if (i === 1 && g === 1) {
      const onlyThisGroup = groups.every((gg, idx) => idx === 1 || gg === 0);
      if (onlyThisGroup) words.push("ming");
      else words.push("bir", "ming");
    } else {
      words.push(tripletToWords(g));
      if (i > 0) words.push(SCALES[i]);
    }
  }

  const result = words.join(" ").replace(/\s+/g, " ").trim();
  return negative ? "minus " + result : result;
}

/**
 * Kasr sonni o'qiydi: 3.14 -> "uch butun o'n to'rt"
 * (vergul/nuqta -> "butun"; o'zbek matnlarida ko'pincha "butun" deyiladi)
 */
export function decimalToWords(intPart: string, fracPart: string): string {
  const intWords = numberToWords(BigInt(intPart || "0"));
  // Kasr qismi raqamma-raqam emas, son sifatida o'qiladi
  const fracWords = numberToWords(BigInt(fracPart));
  return `${intWords} butun ${fracWords}`;
}
