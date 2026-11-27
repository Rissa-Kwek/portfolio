"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Picture from "./Picture";

// A horizontal filmstrip carousel. Swipe, scroll, use the arrows,
// or tab to it and use the keyboard arrow keys.
export default function Carousel({ title, slides }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const padLeft = (el) => parseFloat(getComputedStyle(el).paddingLeft) || 0;

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const left = el.scrollLeft + padLeft(el);
    let best = 0;
    let bestDist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs(child.offsetLeft - left);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setIndex(best);
  }, []);

  useEffect(() => {
    onScroll();
  }, [onScroll]);

  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const next = Math.min(total - 1, Math.max(0, index + dir));
    const target = el.children[next];
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: target.offsetLeft - padLeft(el),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const current = slides[index];

  return (
    <section
      className="film"
      aria-roledescription="carousel"
      aria-label={title}
    >
      <div className="perf" aria-hidden="true" />
      <div className="film-head wrap">
        <h2>{title}</h2>
        <div className="film-controls">
          <span className="film-count">
            <i aria-hidden="true" className="rec" />
            {index + 1} of {total}
          </span>
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label="Previous photo"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={index === total - 1}
            aria-label="Next photo"
          >
            →
          </button>
        </div>
      </div>

      <ul
        className="track"
        ref={track}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-label={`${title} photos`}
      >
        {slides.map((slide, i) => {
          const frame = (
            <div
              className="slide-frame"
              style={{ "--ar": slide.width ? slide.width / slide.height : 1.5 }}
            >
              <Picture
                item={slide}
                priority={i === 0}
                sizes="(max-width: 720px) 88vw, 960px"
              />
            </div>
          );
          return (
            <li className="slide" key={slide.src ?? `ph-${i}`}>
              {slide.href ? (
                <Link href={slide.href} className="slide-link">
                  {frame}
                </Link>
              ) : (
                frame
              )}
            </li>
          );
        })}
      </ul>

      <p className="film-caption wrap" aria-live="polite">
        {current?.caption ?? " "}
      </p>
      <div className="perf" aria-hidden="true" />
    </section>
  );
}
