// O'zbek TTS Matn Normalizatori — ommaviy API (Public API)
//
// Foydalanish:
//   import { normalize } from "@/lib/normalizer";
//   const { normalizedText } = normalize("06.06.2026 da 100$ to'landi.");

export { normalize } from "./pipeline.js";
export type {
  NormalizationResult,
  NormalizerOptions,
  Change,
  NswCategory,
} from "./types.js";

// Past darajadagi verbalizatorlar (test va qayta foydalanish uchun)
export { numberToWords, decimalToWords } from "./verbalizers/number.js";
export { ordinalToWords } from "./verbalizers/ordinal.js";
export { romanToInt } from "./verbalizers/roman.js";
export { harmonizeSuffix } from "./morphology/harmony.js";
