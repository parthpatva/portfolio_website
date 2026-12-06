"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { portfolio, type Certification } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { stickerDot, stickerWash } from "@/lib/stickers";

export function Certificates() {
  const prefersReducedMotion = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [paused, setPaused] = useState(false);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    scrollLeft: number;
  }>({ active: false, startX: 0, scrollLeft: 0 });

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const el = scrollerRef.current;
    if (!el) return;

    const id = window.setInterval(() => {
      if (dragRef.current.active) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const step = Math.min(320, el.clientWidth * 0.72);
      if (el.scrollLeft >= max - 4) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 3800);

    return () => window.clearInterval(id);
  }, [prefersReducedMotion, paused]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.min(340, el.clientWidth * 0.78);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    el.setPointerCapture(e.pointerId);
    setPaused(true);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = e.clientX - dragRef.current.startX;
    el.scrollLeft = dragRef.current.scrollLeft - dx;
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    window.setTimeout(() => setPaused(false), 1600);
  };

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="site-section"
    >
      <div className="site-shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Credentials"
            title="Certificates"
            description="Courses and programs I’ve completed."
            headingId="certificates-heading"
            tone={4}
          />

          <div className="mb-6 flex items-center gap-2 sm:mb-7">
            <button
              type="button"
              className="cert-nav-btn"
              aria-label="Previous certificates"
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              className="cert-nav-btn"
              aria-label="Next certificates"
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <div
        className="cert-carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          ref={scrollerRef}
          className="cert-carousel__track"
          role="list"
          aria-label="Certificate carousel"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {portfolio.certifications.map((cert, index) => (
            <CertCard key={cert.id} cert={cert} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CertCard({
  cert,
  index,
}: {
  cert: Certification;
  index: number;
}) {
  const ink = stickerDot(index);

  return (
    <article
      role="listitem"
      className="cert-card"
      style={{
        ["--cert-ink" as string]: ink,
        ["--cert-wash" as string]: stickerWash(index),
      }}
    >
      <div className="cert-card__frame">
        <Image
          src={cert.image}
          alt={`${cert.title} — ${cert.issuer}`}
          fill
          unoptimized
          className="object-contain object-center p-2 sm:p-3"
          sizes="(max-width: 640px) 78vw, 340px"
          draggable={false}
        />
      </div>
      <div className="cert-card__meta">
        <p className="cert-card__issuer">{cert.issuer}</p>
        <h3 className="cert-card__title">{cert.title}</h3>
        {cert.issued ? (
          <p className="cert-card__date">{cert.issued}</p>
        ) : null}
      </div>
    </article>
  );
}
