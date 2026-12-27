import Image from "next/image";
import { portfolio, type Certification } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Certificates() {
  const items = portfolio.certifications;

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="site-section cert-section tone-3"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Credentials"
          title="Certificates"
          description="Programs I finished and put to work."
          headingId="certificates-heading"
          tone={3}
        />

        <ul className="cert-grid">
          {items.map((cert) => (
            <li key={cert.id}>
              <CertCard cert={cert} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CertCard({ cert }: { cert: Certification }) {
  return (
    <article className="cert-card">
      <div className="cert-card__frame">
        <Image
          src={cert.image}
          alt={`${cert.title} — ${cert.issuer}`}
          fill
          unoptimized
          className="object-contain object-center p-3"
          sizes="(max-width: 640px) 90vw, 340px"
          draggable={false}
        />
      </div>
      <div className="cert-card__meta">
        <p className="cert-card__issuer">{cert.issuer}</p>
        <h3 className="cert-card__title">{cert.title}</h3>
        {cert.issued ? <p className="cert-card__date">{cert.issued}</p> : null}
      </div>
    </article>
  );
}
