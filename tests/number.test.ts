import { describe, it, expect } from "vitest";
import { numberToWords } from "../lib/normalizer/verbalizers/number.js";
import { ordinalToWords } from "../lib/normalizer/verbalizers/ordinal.js";

describe("numberToWords — miqdor sonlar", () => {
  const cases: Array<[number, string]> = [
    [0, "nol"],
    [1, "bir"],
    [5, "besh"],
    [10, "o'n"],
    [12, "o'n ikki"],
    [20, "yigirma"],
    [21, "yigirma bir"],
    [100, "yuz"],
    [101, "yuz bir"],
    [150, "yuz ellik"],
    [200, "ikki yuz"],
    [1000, "ming"],
    [2000, "ikki ming"],
    [45500, "qirq besh ming besh yuz"],
    [1000000, "bir million"],
    [2026, "ikki ming yigirma olti"],
    [-5, "minus besh"],
  ];
  for (const [n, expected] of cases) {
    it(`${n} -> ${expected}`, () => {
      expect(numberToWords(n)).toBe(expected);
    });
  }
});

describe("ordinalToWords — tartib sonlar", () => {
  const cases: Array<[number, string]> = [
    [1, "birinchi"],
    [2, "ikkinchi"],
    [3, "uchinchi"],
    [5, "beshinchi"],
    [6, "oltinchi"],
    [10, "o'ninchi"],
    [20, "yigirmanchi"],
    [25, "yigirma beshinchi"],
    [100, "yuzinchi"],
  ];
  for (const [n, expected] of cases) {
    it(`${n}- -> ${expected}`, () => {
      expect(ordinalToWords(n)).toBe(expected);
    });
  }
});
