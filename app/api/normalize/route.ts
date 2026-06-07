// POST /api/normalize  — matnni normallashtirish endpoint
//
// So'rov (request) tanasi:  { "text": "...", "options"?: {...} }
// Javob (response):          { originalText, normalizedText, changes }

import { NextRequest, NextResponse } from "next/server";
import { normalize } from "@/lib/normalizer";
import type { NormalizerOptions } from "@/lib/normalizer";

export const runtime = "nodejs";

interface Body {
  text?: string;
  options?: NormalizerOptions;
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json(
      { error: "JSON tanasi noto'g'ri." },
      { status: 400 }
    );
  }

  if (typeof body.text !== "string") {
    return NextResponse.json(
      { error: "`text` maydoni (string) majburiy." },
      { status: 400 }
    );
  }

  if (body.text.length > 20000) {
    return NextResponse.json(
      { error: "Matn juda uzun (maksimal 20000 belgi)." },
      { status: 413 }
    );
  }

  const result = normalize(body.text, body.options);
  return NextResponse.json(result);
}

// GET — tezkor tekshiruv (health check)
export async function GET() {
  return NextResponse.json({
    service: "uzbek-tts-normalizer",
    status: "ok",
    usage: "POST /api/normalize { text: string }",
  });
}
