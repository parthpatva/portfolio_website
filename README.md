# parthpatva.com

Personal portfolio — Next.js, Tailwind, Framer Motion. Deployed on Vercel.

## Local development

```bash
npm install
npm run dev
```

## Contact form (email + database)

Inquiries are saved to **Neon Postgres** and emailed with **Resend**.

1. Create a free [Neon](https://console.neon.tech) project. Copy the connection string.
2. In the Neon SQL Editor, run:

```sql
CREATE TABLE IF NOT EXISTS "inquiries" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "email" text NOT NULL,
  "message" text NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL
);
```

3. Create a [Resend](https://resend.com) API key.
4. Copy `.env.example` → `.env.local` and fill in values. On Vercel, add the same env vars under Project → Settings → Environment Variables:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon connection string |
| `RESEND_API_KEY` | Sends mail to your inbox |
| `CONTACT_EMAIL` | Destination inbox (default `parthpatva29@gmail.com`) |
| `CONTACT_FROM` | Resend “from” address |

Until a custom domain is verified in Resend, `CONTACT_FROM` can stay as `parthpatva.com <onboarding@resend.dev>`.
