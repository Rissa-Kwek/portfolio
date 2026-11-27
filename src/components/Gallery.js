"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Picture from "./Picture";

// Masonry gallery with a full-screen viewer (click a photo to open it,
// then use the arrows, the arrow keys or swipe-free buttons; Esc closes).
export default function Gallery({ photos }) {
  const real = photos.filter((p) => p.src);
  const [open, setOpen] = useState(null);
  const closeBtn = useRef(null);
  const lastFocus = useRef(null);
  const n = real.length;

  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  const step = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + n) % n)),
    [n]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const shown = open !== null ? real[open] : null;

  return (
    <>
      <div className="masonry">
        {photos.map((p, i) =>
          p.src ? (
            <button
              type="button"
              className="g-item"
              key={p.src}
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setOpen(real.indexOf(p));
              }}
              aria-label={`Open photo: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                priority={i < 3}
              />
            </button>
          ) : (
            <div
              className="g-item g-ph"
              key={`ph-${i}`}
              style={{ aspectRatio: p.ratio }}
            >
              <Picture item={p} />
            </div>
          )
        )}
      </div>

      {shown && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <div className="lb-bar">
            <span>
              {open + 1} of {n}
            </span>
            <button type="button" ref={closeBtn} onClick={close}>
              Close
            </button>
          </div>
          <div className="lb-stage">
            <Image
              key={shown.src}
              src={shown.src}
              alt={shown.alt}
              fill
              sizes="100vw"
              style={{ objectFit: "contain" }}
            />
          </div>
          {n > 1 && (
            <div className="lb-nav">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
                ←
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo">
                →
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
