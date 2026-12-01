const CONTACT_TO =
  process.env.CONTACT_EMAIL?.trim() || "parthpatva29@gmail.com";

interface ContactBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;

    // Honeypot — bots fill this; humans never see it
    if (String(body.company ?? "").trim()) {
      return Response.json({ ok: true });
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !message) {
      return Response.json(
        { ok: false, error: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    if (!isEmail(email)) {
      return Response.json(
        { ok: false, error: "Enter a valid email address." },
        { status: 400 },
      );
    }

    if (message.length < 12) {
      return Response.json(
        { ok: false, error: "Please share a bit more detail." },
        { status: 400 },
      );
    }

    const upstream = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_TO)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `parthpatva.com — message from ${name}`,
          _template: "table",
          _captcha: "false",
        }),
      },
    );

    const payload = (await upstream.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    const failed =
      !upstream.ok ||
      payload?.success === false ||
      payload?.success === "false";

    if (failed) {
      return Response.json(
        {
          ok: false,
          error:
            payload?.message ||
            "Could not deliver the message. Please email me directly.",
        },
        { status: 502 },
      );
    }

    return Response.json({ ok: true, to: CONTACT_TO });
  } catch {
    return Response.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
