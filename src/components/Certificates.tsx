"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { portfolio, type Certification } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Certificates() {
  const prefersReducedMotion = useReducedMotion();
  const items = portfolio.certifications;
  const loop = [...items, ...items];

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
      </div>

      {prefersReducedMotion ? (
        <div className="site-shell">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((cert) => (
              <li key={cert.id}>
                <CertCard cert={cert} />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="cert-marquee" aria-label="Certificate carousel">
          <div className="cert-marquee__track">
            {loop.map((cert, i) => (
              <CertCard
                key={`${cert.id}-${i}`}
                cert={cert}
                ariaHidden={i >= items.length}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function CertCard({
  cert,
  ariaHidden = false,
}: {
  cert: Certification;
  ariaHidden?: boolean;
}) {
  return (
    <article className="cert-card" aria-hidden={ariaHidden || undefined}>
      <div className="cert-card__glow" aria-hidden />
      <div className="cert-card__frame">
        <Image
          src={cert.image}
          alt={ariaHidden ? "" : `${cert.title} — ${cert.issuer}`}
          fill
          unoptimized
          className="object-contain object-center p-3"
          sizes="(max-width: 640px) 80vw, 340px"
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
