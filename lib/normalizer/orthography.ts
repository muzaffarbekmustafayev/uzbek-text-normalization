// Imlo va Unicode normalizatsiyasi (Orthography normalization)
//
// O'zbek lotin yozuvida o'/g' harflari va tutuq belgisi (apostrof) ko'p xil
// Unicode belgilar bilan yoziladi. Bularning barchasini standart ko'rinishga
// keltiramiz:
//   o' -> U+006F U+02BB  yoki ASCII apostrof  ->  o' (o + ')
//   g' -> g'
//   tutuq belgisi (ma'no, san'at) -> '

/**
 * Apostrofga o'xshash barcha belgilar ro'yxati.
 * Bularning hammasi vaziyatga qarab o' / g' / tutuq belgisiga aylanadi.
 */
const APOSTROPHE_VARIANTS = [
  "‘", // ' LEFT SINGLE QUOTATION MARK
  "’", // ' RIGHT SINGLE QUOTATION MARK
  "ʻ", // ʻ MODIFIER LETTER TURNED COMMA (rasmiy o'zbek belgisi)
  "ʼ", // ʼ MODIFIER LETTER APOSTROPHE
  "ʽ", // ʽ MODIFIER LETTER REVERSED COMMA
  "`", // ` GRAVE ACCENT
  "´", // ´ ACUTE ACCENT
  "′", // ′ PRIME
  "‛", // ‛ SINGLE HIGH-REVERSED-9
  "ꞌ", // ꞌ LATIN SMALL LETTER SALTILLO
];

/** Standart ASCII apostrof — natijada shu ishlatiladi. */
const STD = "'";

/**
 * Matndagi barcha apostrof variantlarini ASCII apostrofga keltiradi,
 * so'ng o'/g' birikmalarini bir xil ko'rinishga soladi va ortiqcha
 * bo'shliqlarni tozalaydi.
 */
export function normalizeOrthography(text: string): string {
  let out = text;

  // 1) Barcha apostrof variantlarini standart belgiga almashtirish
  const apostropheClass = "[" + APOSTROPHE_VARIANTS.join("") + "]";
  out = out.replace(new RegExp(apostropheClass, "g"), STD);

  // 2) Unicode normalizatsiyasi (kombinatsiyalangan belgilarni yig'ish)
  out = out.normalize("NFC");

  // 3) o`/g` (ASCII grave allaqachon STD ga aylangan) — o' va g' ni
  //    harf + apostrof ko'rinishida bir xil saqlash.
  //    "oʻ", "o'", "o`" -> "o'"  (yuqorida apostrof birlashtirildi)

  // 4) Harf bilan apostrof orasidagi tasodifiy bo'shliqni olib tashlash:
  //    "o '" -> "o'"  (faqat o va g uchun, tutuq belgisini buzmaslik uchun ehtiyot)
  out = out.replace(/([oOgG]) +'/g, "$1'");

  // 5) Ketma-ket bo'shliqlarni bittaga keltirish
  out = out.replace(/[ \t ]+/g, " ");

  // 6) Tinish belgisidan oldingi ortiqcha bo'shliq
  out = out.replace(/ +([,.;:!?])/g, "$1");

  return out.trim();
}
