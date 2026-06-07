"use client";

import { useState } from "react";
import type { NormalizationResult } from "@/lib/normalizer";

const SAMPLES = [
  "Bugun 06.06.2026 yil. Navoiy vil. tumanlararo 3-sonli sud binosida 5-xonada soat 14:30 da MChJ raisi prof. Karimov ishtirokida majlis bo'ladi.",
  "Chiptalar narxi 45 500 so'm, xorijliklar uchun esa 20$. Loyihaning 75% qismi yakunlandi va h.k.",
  "20-asr buyuk ixtirolar davri bo'ldi. Aholisi 150 dan ortiq.",
  "Oʻzbekiston Respublikasi 1991-yil 1-sentabrda mustaqillikka erishdi.",
];

export default function Home() {
  const [text, setText] = useState(SAMPLES[0]);
  const [result, setResult] = useState<NormalizationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fixOrthography, setFixOrthography] = useState(true);
  const [timePrefixSoat, setTimePrefixSoat] = useState(false);

  async function handleNormalize() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/normalize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          options: { fixOrthography, timePrefixSoat },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Xatolik yuz berdi.");
      setResult(data as NormalizationResult);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Noma'lum xatolik.");
    } finally {
      setLoading(false);
    }
  }

  function copyOut() {
    if (result) navigator.clipboard.writeText(result.normalizedText);
  }

  return (
    <div className="container">
      <header className="header">
        <h1>O'zbek TTS Matn Normalizatori</h1>
        <p>
          Nutqqa aylantirish (Text-to-Speech) uchun matndagi sonlar, sanalar,
          vaqt, valyuta, foiz va qisqartmalarni to'liq og'zaki shaklga keltiradi.
          Qoidaga asoslangan, deterministik tizim.
        </p>
      </header>

      <div className="grid">
        <section className="panel">
          <h2>Kirish matni</h2>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Matnni shu yerga kiriting..."
          />
          <div className="samples">
            {SAMPLES.map((s, i) => (
              <button key={i} onClick={() => setText(s)} title={s}>
                Namuna {i + 1}
              </button>
            ))}
          </div>
        </section>

        <section className="panel">
          <h2>Normallashgan natija</h2>
          <div className="output">
            {result ? (
              result.normalizedText
            ) : (
              <span className="muted">Natija shu yerda ko'rsatiladi.</span>
            )}
          </div>
          {result && (
            <div style={{ marginTop: 10 }}>
              <button className="secondary" onClick={copyOut}>
                Nusxa olish
              </button>
            </div>
          )}
        </section>
      </div>

      <div className="toolbar">
        <button onClick={handleNormalize} disabled={loading || !text.trim()}>
          {loading ? "Bajarilmoqda..." : "Normallashtirish"}
        </button>
        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={fixOrthography}
              onChange={(e) => setFixOrthography(e.target.checked)}
            />
            Imloni tuzatish
          </label>
          <label>
            <input
              type="checkbox"
              checked={timePrefixSoat}
              onChange={(e) => setTimePrefixSoat(e.target.checked)}
            />
            Vaqt oldiga "soat"
          </label>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {result && result.changes.length > 0 && (
        <section className="changes panel">
          <h2>Qilingan o'zgarishlar ({result.changes.length})</h2>
          <table>
            <thead>
              <tr>
                <th>Kategoriya</th>
                <th>Asl</th>
                <th>Natija</th>
              </tr>
            </thead>
            <tbody>
              {result.changes.map((c, i) => (
                <tr key={i}>
                  <td>
                    <span className="cat">{c.category}</span>
                  </td>
                  <td className="from">{c.from}</td>
                  <td className="to">{c.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <footer className="footer">
        <span>
          Qoidaga asoslangan deterministik matn normalizatsiya tizimi —
          o'zbek tili TTS uchun.
        </span>
        <span>© 2026</span>
      </footer>
    </div>
  );
}
