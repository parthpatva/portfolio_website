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

function mailtoUrl(name: string, email: string, message: string) {
  const subject = encodeURIComponent(`parthpatva.com — message from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`,
  );
  return `mailto:${CONTACT_TO}?subject=${subject}&body=${body}`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;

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

    const fallback = mailtoUrl(name, email, message);
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();

    // Preferred: Resend (set RESEND_API_KEY in Vercel)
    if (resendKey) {
      const { Resend } = await import("resend");
      const resend = new Resend(resendKey);
      const from =
        process.env.CONTACT_FROM?.trim() ||
        "parthpatva.com <onboarding@resend.dev>";

      const { error } = await resend.emails.send({
        from,
        to: [CONTACT_TO],
        replyTo: email,
        subject: `parthpatva.com — message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `
          <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.5">
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
          </div>
        `,
      });

      if (error) {
        return Response.json(
          {
            ok: false,
            error: error.message || "Email provider rejected the message.",
            mailto: fallback,
          },
          { status: 502 },
        );
      }

      return Response.json({ ok: true, to: CONTACT_TO, provider: "resend" });
    }

    // Optional: Web3Forms (set WEB3FORMS_ACCESS_KEY in Vercel)
    if (web3Key) {
      const upstream = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `parthpatva.com — message from ${name}`,
          from_name: name,
          email,
          message,
          to: CONTACT_TO,
        }),
      });

      const payload = (await upstream.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!upstream.ok || !payload?.success) {
        return Response.json(
          {
            ok: false,
            error: payload?.message || "Could not deliver the message.",
            mailto: fallback,
          },
          { status: 502 },
        );
      }

      return Response.json({ ok: true, to: CONTACT_TO, provider: "web3forms" });
    }

    // No email provider configured — client should open mail app
    return Response.json({
      ok: true,
      to: CONTACT_TO,
      provider: "mailto",
      mailto: fallback,
    });
  } catch {
    return Response.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
