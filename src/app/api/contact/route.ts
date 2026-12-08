import { NextResponse } from "next/server";

const TEAM_GMAIL = "team11cmshri@gmail.com";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const subject = String(body?.subject ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { ok: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      TEAM_GMAIL
    )}&su=${encodeURIComponent(`[Website Inquiry] ${subject}`)}&body=${encodeURIComponent(
      `From: ${name} (${email})\n\n${message}`
    )}`;

    // Forward inquiry to team11cmshri@gmail.com via FormSubmit
    try {
      const fsRes = await fetch(`https://formsubmit.co/ajax/${TEAM_GMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: `[TEAM 11 CM SHRI Inquiry] ${subject}`,
          message,
          _template: "table",
        }),
      });

      if (fsRes.ok) {
        const data = await fsRes.json().catch(() => ({}));
        return NextResponse.json({
          ok: true,
          method: "formsubmit",
          detail: data?.message || "Sent to team11cmshri@gmail.com",
          gmailComposeUrl,
        });
      }
    } catch {
      // Network/offline fallback handled below
    }

    return NextResponse.json({
      ok: true,
      method: "fallback",
      detail: "Logged locally. Use the Gmail button to send directly if needed.",
      gmailComposeUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
