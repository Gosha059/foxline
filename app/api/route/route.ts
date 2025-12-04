import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { sessionId, chatInput } = body;

    if (!chatInput) {
      return NextResponse.json(
        { error: "chatInput is required" },
        { status: 400 },
      );
    }

    const res = await fetch(process.env.N8N_WEBHOOK_URL as string, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: sessionId || "anonymous",
        chatInput,
      }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      console.error("n8n error:", data);
      return NextResponse.json(
        { error: "n8n request failed" },
        { status: 500 },
      );
    }

    // ожидаем формат { reply: "..." }
    return NextResponse.json({
      reply: data.reply ?? "",
      raw: data,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 },
    );
  }
}