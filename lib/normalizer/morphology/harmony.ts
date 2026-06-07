// Singarmonizm / qo'shimcha uyg'unlashtirgich (Vowel & consonant harmony)
//
// O'zbek tilida songa qo'shimcha qo'shilganda tovush moslashuvi yuz beradi.
// Bu modul son SO'ZIga (masalan "besh", "yigirma") kelishik/ko'plik
// qo'shimchasini to'g'ri ulashga yordam beradi.
//
// Asosiy holatlar (sonlar uchun):
//   -ta  (dona):     besh + ta  -> beshta
//   -da  (o'rin):    besh + da  -> beshda,  o'n + da -> o'nda
//   -ga  (jo'nalish): besh + ga -> beshga;  lekin oxiri jarangsiz bo'lsa -ka/-qa
//   -dan (chiqish):  besh + dan -> beshdan
//   -ni  (tushum):   besh + ni  -> beshni
//   -gacha:          besh + gacha -> beshgacha
//
// Jo'nalish kelishigi (-ga) jarangsiz undoshdan keyin -ka/-qa ga aylanadi:
//   -k -> -ka   (ellik + ga -> ellikka? amalda "ellikka")
//   -q -> -qa   (qirq + ga -> qirqqa)
//   -g'-> -ka   (ba'zi holatlar)
// Soddalik uchun asosiy (jaranglilik) qoidalarini qo'llaymiz.

const VOWELS = new Set(["a", "e", "i", "o", "u"]);

function lastChar(word: string): string {
  return word[word.length - 1]?.toLowerCase() ?? "";
}

/** So'z jarangsiz undosh bilan tugaydimi? (k, q, t, p, s, x, sh, ch, f) */
function endsVoiceless(word: string): boolean {
  const w = word.toLowerCase();
  return /(?:ch|sh|[ptkqsxfh])$/.test(w);
}

/**
 * So'zga qo'shimchani tovush uyg'unligiga ko'ra ulaydi.
 * @param word  asos so'z (masalan "besh", "o'n", "qirq")
 * @param suffix  ulanayotgan qo'shimcha (da, ga, dan, ni, ta, gacha, dagi)
 */
export function harmonizeSuffix(word: string, suffix: string): string {
  const s = suffix.toLowerCase();

  switch (s) {
    case "ga": {
      // jo'nalish kelishigi: jarangsiz oxir -> ka/qa
      if (word.toLowerCase().endsWith("q")) return word + "qa";
      if (word.toLowerCase().endsWith("k")) return word + "ka";
      return word + "ga";
    }
    case "gacha": {
      if (word.toLowerCase().endsWith("q")) return word + "qacha";
      if (word.toLowerCase().endsWith("k")) return word + "kacha";
      return word + "gacha";
    }
    case "dagi":
    case "da":
    case "dan": {
      // o'rin/chiqish: jarangsizdan keyin t- ga aylanadi (besh -> beshta? yo'q,
      // bu faqat -da/-dan uchun emas; amalda "beshda" to'g'ri). Soddalashtiramiz.
      return word + s;
    }
    case "ta": {
      return word + "ta";
    }
    case "ni":
    case "ning":
    case "n" /* qisqargan */:
      return word + s;
    default:
      return word + s;
  }
}

/** So'zning oxiri unli bilan tugaydimi (tartib son tanlash uchun foydali). */
export function endsWithVowel(word: string): boolean {
  if (word.endsWith("o'")) return true;
  return VOWELS.has(lastChar(word));
}
