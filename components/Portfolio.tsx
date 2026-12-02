"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { portfolio } from "@/lib/content";
import { Icon } from "./Icon";

export default function Portfolio() {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setActive(i);
  };
  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => {
    setActive((i) => (i === null ? i : (i + d + portfolio.length) % portfolio.length));
  }, []);

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const current = active === null ? null : portfolio[active];

  return (
    <section id="portfolio" className="section portfolio" aria-labelledby="portfolio-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Signature Portfolio</p>
          <h2 id="portfolio-title">Art That Speaks Without Words.</h2>
          <p className="lead">
            An editorial look at the styles we live in — from delicate fine line to bold blackwork. Tap any piece to view it larger.
          </p>
        </header>

        <ul className="masonry">
          {portfolio.map((p, i) => (
            <li key={i}>
              <button type="button" className="tile" onClick={() => open(i)} aria-label={`View larger: ${p.title}, ${p.sub}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  loading="lazy"
                />
                <span className="tile-cap">
                  <strong>{p.title}</strong>
                  <em>{p.sub}</em>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged portfolio tattoo artwork" onClick={close}>
          <button ref={closeRef} type="button" className="lb-close" onClick={close} aria-label="Close">
            <Icon name="close" size={24} />
          </button>
          <button
            type="button"
            className="lb-nav lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous artwork"
          >
            <Icon name="arrow" size={24} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.alt} width={current.w} height={current.h} sizes="90vw" priority />
            <figcaption>
              <strong>{current.title}</strong> · <em>{current.sub}</em>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lb-nav lb-next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next artwork"
          >
            <Icon name="arrow" size={24} />
          </button>
        </div>
      )}
    </section>
  );
}
