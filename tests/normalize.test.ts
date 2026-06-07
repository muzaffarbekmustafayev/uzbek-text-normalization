import { describe, it, expect } from "vitest";
import { normalize } from "../lib/normalizer/index.js";
import { CORPUS, COMPLEX_CASE } from "./corpus.js";

describe("normalize — gold corpus (kategoriyalar bo'yicha)", () => {
  for (const c of CORPUS) {
    it(`[${c.category}] ${c.input}`, () => {
      expect(normalize(c.input).normalizedText).toBe(c.expected);
    });
  }
});

describe("normalize — murakkab qora quti (pro.md)", () => {
  it("barcha NSW elementlari birga", () => {
    expect(normalize(COMPLEX_CASE.input).normalizedText).toBe(
      COMPLEX_CASE.expected
    );
  });
});

describe("normalize — o'zgarishlar audit qilinadi", () => {
  it("changes ro'yxati to'ladi", () => {
    const r = normalize("100$ va 25%");
    expect(r.changes.length).toBeGreaterThanOrEqual(2);
    expect(r.changes.some((c) => c.category === "CURRENCY")).toBe(true);
    expect(r.changes.some((c) => c.category === "PERCENT")).toBe(true);
  });
});
