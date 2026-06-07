// Tartib son -> so'z (Ordinal number verbalizer)
//
// O'zbek tilida tartib son -inchi / -nchi qo'shimchasi bilan yasaladi:
//   - oxirgi tovush undosh bo'lsa  -> "-inchi"  (besh -> beshinchi)
//   - oxirgi tovush unli bo'lsa    -> "-nchi"   (olti -> oltinchi, yigirma -> yigirmanchi)
//
// Qo'shimcha faqat oxirgi so'zga qo'shiladi:
//   25 -> "yigirma besh" -> "yigirma beshinchi"

import { numberToWords } from "./number.js";

const VOWELS = new Set(["a", "e", "i", "o", "u", "ў", "ا"]);

/** So'zning oxirgi (asosiy) tovushi unlimi? */
function endsWithVowel(word: string): boolean {
  // "o'" yoki "g'" bilan tugashi unli ("o'") yoki undosh ("g'") bo'lishi mumkin
  if (word.endsWith("o'")) return true; // masalan "to'" kabi holatlar
  const last = word[word.length - 1]?.toLowerCase() ?? "";
  return VOWELS.has(last);
}

/**
 * Butun sonni tartib son ko'rinishida o'qiydi.
 * Misol: 5 -> "beshinchi", 100 -> "yuzinchi", 25 -> "yigirma beshinchi"
 */
export function ordinalToWords(value: number | bigint): string {
  const words = numberToWords(value).split(" ");
  const lastIdx = words.length - 1;
  const last = words[lastIdx];

  words[lastIdx] = endsWithVowel(last) ? last + "nchi" : last + "inchi";
  return words.join(" ");
}
