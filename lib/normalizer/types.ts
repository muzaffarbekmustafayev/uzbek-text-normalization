// Matn normalizatori uchun umumiy tiplar (Type definitions)

/** Nostandart so'z (NSW) kategoriyalari */
export type NswCategory =
  | "PLAIN" // oddiy so'z, o'zgartirilmaydi
  | "CARDINAL" // miqdor son: 12 -> o'n ikki
  | "ORDINAL" // tartib son: 5- -> beshinchi
  | "DATE" // sana: 06.06.2026
  | "TIME" // vaqt: 14:30
  | "CURRENCY" // valyuta: 100$
  | "PERCENT" // foiz: 25%
  | "ABBREV" // qisqartma: vil.
  | "SYMBOL" // simvol: + = №
  | "ROMAN"; // rim raqami: XXI

/** Bitta o'zgarish (audit / izohlash uchun) */
export interface Change {
  from: string;
  to: string;
  category: NswCategory;
}

/** Normalizatsiya natijasi */
export interface NormalizationResult {
  originalText: string;
  normalizedText: string;
  changes: Change[];
}

/** Normalizatsiya sozlamalari */
export interface NormalizerOptions {
  /** Imlo/apostrof normalizatsiyasini yoqish (standart: true) */
  fixOrthography?: boolean;
  /** Vaqtni "soat" so'zi bilan boshlash (standart: false — kontekstga qoldiriladi) */
  timePrefixSoat?: boolean;
  /** O'zgarishlar ro'yxatini yig'ish (standart: true) */
  trackChanges?: boolean;
}
