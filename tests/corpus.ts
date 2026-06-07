// Gold corpus — qo'lda belgilangan kirish -> kutilgan chiqish juftliklari.
// Maqolaning baholash (evaluation) qismi shu korpusga asoslanadi.
// Har bir holat kategoriya tegi bilan belgilangan.

export interface CorpusCase {
  category: string;
  input: string;
  expected: string;
}

export const CORPUS: CorpusCase[] = [
  // ── Imlo / apostrof ───────────────────────────────────────────────
  {
    category: "orthography",
    input: "Oʻzbekiston Respublikasi maʼlumotlari",
    expected: "O'zbekiston Respublikasi ma'lumotlari",
  },

  // ── Miqdor sonlar ────────────────────────────────────────────────
  {
    category: "cardinal",
    input: "Sinfda 12 ta o'quvchi bor.",
    expected: "Sinfda o'n ikkita o'quvchi bor.",
  },
  {
    category: "cardinal",
    input: "Aholisi 45 500 kishi.",
    expected: "Aholisi qirq besh ming besh yuz kishi.",
  },

  // ── Tartib sonlar ────────────────────────────────────────────────
  {
    category: "ordinal",
    input: "5-binoda yig'ilish bo'ladi.",
    expected: "beshinchi binoda yig'ilish bo'ladi.",
  },
  {
    category: "ordinal",
    input: "20-asr buyuk ixtirolar davri.",
    expected: "yigirmanchi asr buyuk ixtirolar davri.",
  },

  // ── Sana ─────────────────────────────────────────────────────────
  {
    category: "date",
    input: "Bugun 06.06.2026 yil.",
    expected: "Bugun oltinchi iyun ikki ming yigirma oltinchi yil.",
  },

  // ── Vaqt ─────────────────────────────────────────────────────────
  {
    category: "time",
    input: "Majlis soat 14:30 da boshlanadi.",
    expected: "Majlis soat o'n to'rt o'ttizda boshlanadi.",
  },

  // ── Valyuta ──────────────────────────────────────────────────────
  {
    category: "currency",
    input: "Narxi 20$ turadi.",
    expected: "Narxi yigirma dollar turadi.",
  },

  // ── Foiz ─────────────────────────────────────────────────────────
  {
    category: "percent",
    input: "Loyihaning 75% qismi tayyor.",
    expected: "Loyihaning yetmish besh foiz qismi tayyor.",
  },

  // ── Qisqartmalar ─────────────────────────────────────────────────
  {
    category: "abbrev",
    input: "Navoiy vil. markazida.",
    expected: "Navoiy viloyati markazida.",
  },
  {
    category: "abbrev",
    input: "MChJ raisi prof. Karimov keldi.",
    expected: "mas'uliyati cheklangan jamiyati raisi professor Karimov keldi.",
  },
];

// pro.md dagi murakkab "qora quti" test matni (barcha elementlar birga)
export const COMPLEX_CASE: CorpusCase = {
  category: "complex",
  input:
    "Bugun 06.06.2026 yil. Navoiy vil. tumanlararo 3-sonli sud binosida 5-xonada soat 14:30 da MChJ raisi prof. Karimov ishtirokida majlis bo'ladi. Uchrashuvda 150 dan ortiq odam qatnashadi. Chiptalar narxi 45 500 so'm, xorijliklar uchun esa 20$. Loyihaning 75% qismi yakunlandi va h.k. O'g'lim soat 5 gacha kutdi.",
  expected:
    "Bugun oltinchi iyun ikki ming yigirma oltinchi yil. Navoiy viloyati tumanlararo uchinchi sonli sud binosida beshinchi xonada soat o'n to'rt o'ttizda mas'uliyati cheklangan jamiyati raisi professor Karimov ishtirokida majlis bo'ladi. Uchrashuvda yuz ellikdan ortiq odam qatnashadi. Chiptalar narxi qirq besh ming besh yuz so'm, xorijliklar uchun esa yigirma dollar. Loyihaning yetmish besh foiz qismi yakunlandi va hokazo. O'g'lim soat beshgacha kutdi.",
};
