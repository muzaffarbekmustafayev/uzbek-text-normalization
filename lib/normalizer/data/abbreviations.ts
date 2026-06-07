// Qisqartmalar lug'ati (Abbreviation dictionary)
//
// Kalit -> to'liq kengaytirilgan shakl. Kalitlar nuqtali (vil.) yoki
// nuqtasiz (MChJ) bo'lishi mumkin. Moslashtirish katta-kichik harfga
// sezgir emas, lekin akronimlar (MChJ) aniq saqlanadi.

export const ABBREVIATIONS: Record<string, string> = {
  // Ma'muriy
  "vil.": "viloyati",
  "tum.": "tumani",
  "sh.": "shahri",
  "ko'ch.": "ko'chasi",
  "mah.": "mahallasi",
  "qishl.": "qishlog'i",

  // Ilmiy / lavozim
  "prof.": "professor",
  "dots.": "dotsent",
  "akad.": "akademik",
  "f.f.d.": "fan fanlari doktori",
  "t.f.n.": "texnika fanlari nomzodi",
  "dir.": "direktor",
  "rah.": "rahbar",

  // Tashkiliy-huquqiy shakllar (akronimlar)
  "MChJ": "mas'uliyati cheklangan jamiyati",
  "AJ": "aksiyadorlik jamiyati",
  "YaTT": "yakka tartibdagi tadbirkor",
  "DUK": "davlat unitar korxonasi",
  "XK": "xususiy korxona",

  // Umumiy iboralar
  // Eslatma: bu sanash iboralari odatda gap/qism oxirida keladi va ulardagi
  // nuqta gap tugashini ham bildiradi, shuning uchun nuqtani saqlaymiz.
  "va h.k.": "va hokazo.",
  "va b.": "va boshqalar.",
  "masalan,": "masalan,",
  "m-n": "masalan",
  "shu jum.": "shu jumladan",
  "y.": "yil",
  "yy.": "yillar",
  "asr.": "asr",

  // O'lchov birliklari
  "km": "kilometr",
  "m.": "metr",
  "sm": "santimetr",
  "mm": "millimetr",
  "kg": "kilogramm",
  "gr": "gramm",
  "t.": "tonna",
  "l.": "litr",
  "ga.": "gektar",

  // Boshqa
  "№": "raqam",
  "tel.": "telefon",
  "tex.": "texnik",
};

/**
 * Lug'atni regex uchun tartiblangan kalitlar ro'yxati sifatida qaytaradi
 * (uzunroq kalitlar oldin — "va h.k." "h.k." dan avval moslashishi uchun).
 */
export function abbreviationKeysByLength(): string[] {
  return Object.keys(ABBREVIATIONS).sort((a, b) => b.length - a.length);
}
