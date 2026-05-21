"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type TouchEvent,
} from "react";
import { ServiceCard } from "@/components/atoms/ServiceCard";
import type { Service } from "@/lib/services.config";

const GAP_REM = 1.2;
const AUTOPLAY_MS = 5500;
const SWIPE_THRESHOLD = 48;

function slidesPerView(width: number): number {
  if (width <= 600) return 1;
  if (width <= 1024) return 2;
  return 3;
}

function gapPx(): number {
  return parseFloat(getComputedStyle(document.documentElement).fontSize) * GAP_REM;
}

export function ServicesSlider({ services }: { services: Service[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [perView, setPerView] = useState(3);
  const [page, setPage] = useState(0);
  const [offsetPx, setOffsetPx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  const totalPages = Math.max(1, Math.ceil(services.length / perView));
  const safePage = Math.min(page, totalPages - 1);

  useEffect(() => {
    const updatePerView = () => setPerView(slidesPerView(window.innerWidth));
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  useEffect(() => {
    if (page > totalPages - 1) setPage(Math.max(0, totalPages - 1));
  }, [page, totalPages]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const vw = el.offsetWidth;
    const gap = gapPx();
    const slideW = perView > 0 ? (vw - gap * (perView - 1)) / perView : vw;

    el.style.setProperty("--slide-width", `${slideW}px`);
    el.style.setProperty("--slide-gap", `${gap}px`);
    setOffsetPx(safePage * perView * (slideW + gap));
  }, [safePage, perView]);

  const goTo = useCallback(
    (next: number) => {
      setPage(((next % totalPages) + totalPages) % totalPages);
    },
    [totalPages],
  );

  const step = useCallback(
    (dir: -1 | 1) => goTo(safePage + dir),
    [goTo, safePage],
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => step(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, step]);

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? 0;
  };

  const onTouchEnd = (e: TouchEvent) => {
    const endX = e.changedTouches[0]?.clientX ?? 0;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    step(delta > 0 ? -1 : 1);
  };

  const trackStyle: CSSProperties = {
    transform: `translate3d(-${offsetPx}px, 0, 0)`,
  };

  return (
    <div
      className="services-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={viewportRef}
        className="services-slider-viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label="Services carousel"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="services-slider-track" style={trackStyle}>
          {services.map((svc, i) => (
            <div key={svc.id} className="services-slide">
              <ServiceCard {...svc} index={i} />
            </div>
          ))}
        </div>
      </div>

      <div className="services-slider-controls">
        <button
          type="button"
          className="services-slider-btn"
          onClick={() => step(-1)}
          aria-label="Previous services"
        >
          ←
        </button>
        <span className="services-slider-counter" aria-live="polite">
          <span className="services-slider-counter-current">
            {String(safePage + 1).padStart(2, "0")}
          </span>
          <span className="services-slider-counter-sep">/</span>
          {String(totalPages).padStart(2, "0")}
        </span>
        <button
          type="button"
          className="services-slider-btn"
          onClick={() => step(1)}
          aria-label="Next services"
        >
          →
        </button>
      </div>

      <div
        className="services-slider-dots"
        role="tablist"
        aria-label="Service slides"
      >
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            className={`services-slider-dot${i === safePage ? " active" : ""}`}
            aria-label={`Go to slide ${i + 1}`}
            aria-selected={i === safePage}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
