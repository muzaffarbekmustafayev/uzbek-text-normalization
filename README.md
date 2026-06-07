# Uzbek TTS Text Normalizer

A **text normalization (TN)** system for Uzbek **text-to-speech (TTS)** pipelines.
It converts non-standard words (NSWs) — numbers, dates, times, currencies,
percentages, abbreviations, Roman numerals — into the fully spelled-out spoken
form that a TTS model can read.

> **Example:** `06.06.2026 da 100$ to'landi` → `oltinchi iyun ikki ming yigirma oltinchi yil da yuz dollar to'landi`

Built with **Next.js (App Router)**: a core library + REST API + a React demo UI.
For the full project plan (in Uzbek), see [REJA.md](REJA.md).

---

## Tech stack

- **TypeScript** — a rule-based, **deterministic** core (no LLM at runtime)
- **Next.js 15** — API route (`/api/normalize`) and the demo web UI
- **Vitest** — unit tests and a gold corpus
- No external NLP dependencies — the core runs both in the browser and on the server

## Install & run

```bash
npm install
npm run dev          # http://localhost:3000 — demo UI
```

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Next.js dev server (demo UI + API) |
| `npm run build` | Production build |
| `npm run start` | Run the built app |
| `npm test` | Vitest test suite (39 tests) |
| `npm run eval` | Compute accuracy metrics on the gold corpus |

## API

```bash
curl -X POST http://localhost:3000/api/normalize \
  -H "Content-Type: application/json" \
  -d '{"text": "Loyiha 75% bajarildi, narxi 20$."}'
```

Response:

```json
{
  "originalText": "Loyiha 75% bajarildi, narxi 20$.",
  "normalizedText": "Loyiha yetmish besh foiz bajarildi, narxi yigirma dollar.",
  "changes": [
    { "from": "75%", "to": "yetmish besh foiz", "category": "PERCENT" },
    { "from": "20$", "to": "yigirma dollar", "category": "CURRENCY" }
  ]
}
```

### As a library

```ts
import { normalize } from "@/lib/normalizer";

const { normalizedText } = normalize("5-binoda soat 14:30 da.");
// "beshinchi binoda soat o'n to'rt o'ttizda."
```

## Architecture (pipeline)

Modules run in a strict order (complex structures before bare numbers):

```
orthography → date → time → currency → percent → roman → abbreviation → ordinal → cardinal → symbol
```

Source layout:

```
lib/normalizer/
├── index.ts              # public API
├── pipeline.ts           # pipeline orchestrator
├── orthography.ts        # apostrophe / Unicode normalization
├── verbalizers/          # number, ordinal, date, time, currency, symbol, abbrev, roman
├── morphology/harmony.ts # vowel/consonant harmony for suffixes
└── data/abbreviations.ts # abbreviation dictionary
app/
├── page.tsx              # React demo UI
└── api/normalize/route.ts# REST endpoint
tests/                    # vitest + gold corpus
scripts/evaluate.ts       # evaluation metrics
```

## Supported phenomena

| Type | Input | Output |
|------|-------|--------|
| Cardinal | `45 500` | `qirq besh ming besh yuz` |
| Ordinal | `5-bino` | `beshinchi bino` |
| Date | `06.06.2026` | `oltinchi iyun ikki ming yigirma oltinchi yil` |
| Time | `14:30 da` | `o'n to'rt o'ttizda` |
| Currency | `20$` | `yigirma dollar` |
| Percent | `75%` | `yetmish besh foiz` |
| Abbreviation | `vil.`, `MChJ` | `viloyati`, `mas'uliyati cheklangan jamiyati` |
| Roman numeral | `20-asr`, `XXI asr` | `yigirmanchi asr`, `yigirma birinchi asr` |
| Orthography | `Oʻzbekiston` | `O'zbekiston` |

## Evaluation (benchmark)

The project ships an **independently annotated benchmark** of 154 cases across 13
categories, tagged by difficulty (`basic` / `hard`) and source type. The gold
answers are written to be *linguistically correct*, not fitted to the system — so
failures are genuine error-analysis findings, not contrived.

```bash
npm run eval     # prints metrics + error analysis; writes eval/results.json and eval/REPORT.md
```

Current results ([eval/REPORT.md](eval/REPORT.md)):

| Metric | Value |
|--------|-------|
| Exact match (EM), overall | **85.1%** (131/154) |
| Token-level accuracy | **91.3%** |
| EM — `basic` cases | **100.0%** (125/125) |
| EM — `hard` cases | 20.7% (6/29) |

Per-category EM at 100%: homograph/precision, orthography, complex. The benchmark
is the intended place to track progress: extend `benchmark/dataset.ts` and re-run
`npm run eval`. The 23 remaining failures are all `hard` cases and define the
roadmap below.

## Limitations & future work

The remaining `hard` failures form a clear roadmap (each is a documented gap in
[eval/REPORT.md](eval/REPORT.md)):

- **Decimals inside NSWs** — `19.99$`, `2.5%`, `3.14 ga` are not fully expanded.
- **Numeric ranges** — `5-10` → should read `beshdan o'ngacha`.
- **Phone numbers** — grouped digit runs like `90 123 45 67` need a dedicated reader.
- **Date + year-suffix interplay** — `2000 yildan` (cardinal year + case suffix)
  conflicts with the ordinal-year reading of `2026-yil`.
- **Sentence-initial capitalization** after an expansion that starts the sentence.
- **Homographs** (context-dependent words, e.g. `may` = "May" / a verb) — an optional
  LLM module is planned (see [REJA.md](REJA.md), M7).
- Cyrillic support is partial; the current focus is the Latin script.

## License

MIT
