import { buildJsonLd } from "@/lib/seo";

/** Server-rendered structured data for Google / AI crawlers */
export function JsonLd() {
  const data = buildJsonLd();
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
