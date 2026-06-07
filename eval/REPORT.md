# Benchmark Evaluation Report

_Generated: 2026-06-06T12:08:06.660Z_

## Overall

| Metric | Value |
|--------|-------|
| Total cases | 154 |
| Exact match (EM) | 131/154 (85.1%) |
| Token accuracy | 91.3% |

## By category

| Category | EM | EM rate | Token acc |
|----------|----|---------|-----------|
| abbrev | 19/21 | 90.5% | 92.9% |
| cardinal | 20/22 | 90.9% | 98.3% |
| complex | 2/2 | 100.0% | 100.0% |
| currency | 13/15 | 86.7% | 93.3% |
| date | 11/14 | 78.6% | 94.6% |
| homograph | 8/8 | 100.0% | 100.0% |
| ordinal | 14/16 | 87.5% | 88.5% |
| orthography | 12/12 | 100.0% | 100.0% |
| percent | 9/11 | 81.8% | 87.4% |
| phone | 0/3 | 0.0% | 50.8% |
| range | 0/5 | 0.0% | 18.2% |
| roman | 11/12 | 91.7% | 97.2% |
| time | 12/13 | 92.3% | 94.9% |

## By difficulty

| Level | EM | EM rate |
|-------|----|---------|
| basic | 125/125 | 100.0% |
| hard | 6/29 | 20.7% |

## Error analysis (23 failures)

### card-19 · cardinal/hard
- **input:** `Pi soni 3.14 ga teng.`
- **expected:** `Pi soni uch butun o'n to'rtga teng.`
- **got:** `Pi soni uch butun o'n to'rt ga teng.`

### card-20 · cardinal/hard
- **input:** `12 ta olma bor edi.`
- **expected:** `O'n ikkita olma bor edi.`
- **got:** `o'n ikkita olma bor edi.`

### ord-14 · ordinal/hard
- **input:** `2-3-sinf o'quvchilari keldi.`
- **expected:** `ikkinchi uchinchi sinf o'quvchilari keldi.`
- **got:** `ikkinchiuchinchi sinf o'quvchilari keldi.`

### ord-15 · ordinal/hard
- **input:** `Bu XX-XXI asrlar merosi.`
- **expected:** `Bu yigirmanchi yigirma birinchi asrlar merosi.`
- **got:** `Bu XX-yigirma birinchi asrlar merosi.`

### date-11 · date/hard
- **input:** `Qonun 01.01.2000 yildan kuchga kiradi.`
- **expected:** `Qonun birinchi yanvar ikki ming yildan kuchga kiradi.`
- **got:** `Qonun birinchi yanvar ikki minginchi yil kuchga kiradi.`

### date-12 · date/hard
- **input:** `Bu 2020-yilda sodir bo'ldi.`
- **expected:** `Bu ikki ming yigirmanchi yilda sodir bo'ldi.`
- **got:** `Bu ikki ming yigirmanchi yil sodir bo'ldi.`

### date-13 · date/hard
- **input:** `Hujjat 15.08.2024 da imzolandi.`
- **expected:** `Hujjat o'n beshinchi avgust ikki ming yigirma to'rt yilda imzolandi.`
- **got:** `Hujjat o'n beshinchi avgust ikki ming yigirma to'rtinchi yil da imzolandi.`

### time-12 · time/hard
- **input:** `Tadbir 14:30-15:45 oralig'ida.`
- **expected:** `Tadbir o'n to'rt o'ttizdan o'n besh qirq beshgacha oralig'ida.`
- **got:** `Tadbir o'n to'rt o'ttiz-o'n besh qirq beshoralig'ida.`

### cur-12 · currency/hard
- **input:** `Narxi 19.99$ edi.`
- **expected:** `Narxi o'n to'qqiz butun to'qson to'qqiz dollar edi.`
- **got:** `Narxi o'n to'qqiz.to'qson to'qqiz dollar edi.`

### cur-13 · currency/hard
- **input:** `Narxi $19.99 ko'rsatildi.`
- **expected:** `Narxi o'n to'qqiz butun to'qson to'qqiz dollar ko'rsatildi.`
- **got:** `Narxi o'n to'qqiz dollar.to'qson to'qqiz ko'rsatildi.`

### pct-09 · percent/hard
- **input:** `Inflyatsiya 2.5% ni tashkil etdi.`
- **expected:** `Inflyatsiya ikki butun besh foizni tashkil etdi.`
- **got:** `Inflyatsiya ikki.besh foizni tashkil etdi.`

### pct-10 · percent/hard
- **input:** `Xato 0.5% ga teng.`
- **expected:** `Xato nol butun besh foizga teng.`
- **got:** `Xato nol.besh foizga teng.`

### abbr-18 · abbrev/hard
- **input:** `Masofa 5km bo'ldi.`
- **expected:** `Masofa besh kilometr bo'ldi.`
- **got:** `Masofa 5km bo'ldi.`

### abbr-19 · abbrev/hard
- **input:** `Bugun prof.Karimov keldi.`
- **expected:** `Bugun professor Karimov keldi.`
- **got:** `Bugun professorKarimov keldi.`

### rom-11 · roman/hard
- **input:** `Pyotr I hukmronligi.`
- **expected:** `Pyotr birinchi hukmronligi.`
- **got:** `Pyotr I hukmronligi.`

### rng-01 · range/hard
- **input:** `Tadbirga 5-10 kishi keldi.`
- **expected:** `Tadbirga beshdan o'ngacha kishi keldi.`
- **got:** `Tadbirga besh-o'n kishi keldi.`

### rng-02 · range/hard
- **input:** `Jarayon 10-15 kun davom etadi.`
- **expected:** `Jarayon o'ndan o'n beshgacha kun davom etadi.`
- **got:** `Jarayon o'n-o'n besh kun davom etadi.`

### rng-03 · range/hard
- **input:** `Buni 2-3 marta takrorlang.`
- **expected:** `Buni ikkidan uchgacha marta takrorlang.`
- **got:** `Buni ikki-uch marta takrorlang.`

### rng-04 · range/hard
- **input:** `Baho 1-5 ball oralig'ida.`
- **expected:** `Baho birdan beshgacha ball oralig'ida.`
- **got:** `Baho bir-besh ball oralig'ida.`

### rng-05 · range/hard
- **input:** `Tadbirda 100-200 kishi qatnashdi.`
- **expected:** `Tadbirda yuzdan ikki yuzgacha kishi qatnashdi.`
- **got:** `Tadbirda yuz-ikki yuz kishi qatnashdi.`

### phone-01 · phone/hard
- **input:** `Tel: 90 123 45 67.`
- **expected:** `Tel: to'qson bir yuz yigirma uch qirq besh oltmish yetti.`
- **got:** `Tel: to'qson ming yuz yigirma uch qirq besh oltmish yetti.`

### phone-02 · phone/hard
- **input:** `Raqam 71 200 30 40.`
- **expected:** `Raqam yetmish bir ikki yuz o'ttiz qirq.`
- **got:** `Raqam yetmish bir ming ikki yuz o'ttiz qirq.`

### phone-03 · phone/hard
- **input:** `Aloqa: 33 777 88 99.`
- **expected:** `Aloqa: o'ttiz uch yetti yuz yetmish yetti sakson sakkiz to'qson to'qqiz.`
- **got:** `Aloqa: o'ttiz uch ming yetti yuz yetmish yetti sakson sakkiz to'qson to'qqiz.`
