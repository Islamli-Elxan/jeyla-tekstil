"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const SLIDES = [
  {
    id: 1,
    image: "/images/slider-1-tac.png",
    eyebrow: "Yeni kolleksiya · 2026",
    title: "2-ci məhsula",
    accent: "%50",
    titleEnd: "az ödə",
    sub: "Seçilmiş yataq dəstlərində səbətdə xüsusi endirim",
    cta: "Alışverişə başla",
    ctaHref: "/collections/yataq-destleri",
  },
  {
    id: 2,
    image: "/images/slider-2-tac.png",
    eyebrow: "Anında çatdırılma",
    title: "Hazır pərdə",
    accent: "Bir kliklə",
    titleEnd: "evdə",
    sub: "İstədiyiniz stil və ölçüdə premium kətan pərdə kolleksiyası",
    cta: "Pərdələrə bax",
    ctaHref: "/collections/perdeler",
  },
  {
    id: 3,
    image: "/images/slider-3-tac.png",
    eyebrow: "Payız – qış mövsümü",
    title: "İstilik və",
    accent: "zəriflik",
    titleEnd: "bir yerdə",
    sub: "Battaniyə, yorğan və yataq örtüklərində yeni mövsüm kolleksiyası",
    cta: "Yeni məhsullar",
    ctaHref: "/collections/ev-dekoru",
  },
  {
    id: 4,
    image: "/images/slider-4.png",
    eyebrow: "Premium keyfiyyət",
    title: "Lüks dəsmal",
    accent: "və xalat",
    titleEnd: "kolleksiyası",
    sub: "Spa keyfiyyəti indi evinizin hamamında — 600 GSM xüsusi toxuma",
    cta: "İncələ",
    ctaHref: "/collections/ev-dekoru",
  },
];

const SWIPE_THRESHOLD_PX = 48;

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [textKey, setTextKey] = useState(0);
  const isAnimating = useRef(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    const next = (index + SLIDES.length) % SLIDES.length;
    setCurrent(next);
    setTextKey((k) => k + 1);
    setTimeout(() => { isAnimating.current = false; }, 700);
  }, []);

  useEffect(() => {
    const id = setInterval(() => goTo(current + 1), 6500);
    return () => clearInterval(id);
  }, [current, goTo]);

  const slide = SLIDES[current];

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }, []);

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const start = touchStartX.current;
      touchStartX.current = null;
      if (start == null) return;
      const end = e.changedTouches[0]?.clientX;
      if (end == null) return;
      const dx = end - start;
      if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
      if (dx > 0) goTo(current - 1);
      else goTo(current + 1);
    },
    [current, goTo]
  );

  return (
    <section className="relative w-full max-w-none overflow-hidden select-none bg-white rounded-b-2xl md:rounded-b-3xl">
      <div
        className="relative w-full touch-pan-y aspect-[4/5] sm:aspect-video lg:aspect-[1440/520]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className="absolute inset-0 transition-opacity duration-700 ease-in-out"
            style={{ opacity: idx === current ? 1 : 0, zIndex: idx === current ? 1 : 0 }}
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        <div
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/55 via-black/25 to-black/30 sm:bg-none sm:[background:linear-gradient(90deg,rgba(0,0,0,0.52)_0%,rgba(0,0,0,0.22)_45%,rgba(0,0,0,0)_72%)]"
        />

        <div
          key={textKey}
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-start px-4 py-0 max-sm:px-3 max-sm:py-[max(4rem,env(safe-area-inset-top,0px),env(safe-area-inset-bottom,0px))] sm:px-8 md:px-12 lg:px-16 lg:pl-[clamp(1.5rem,5vw,6.5rem)]"
        >
          <div className="pointer-events-auto ml-0 flex w-full max-w-full flex-col items-start text-left sm:max-w-[min(896px,92vw)] md:ml-6 lg:ml-10 xl:ml-14">
            <div className="mb-7 flex w-full flex-col items-start gap-3.5 sm:mb-10 sm:gap-5">
              <span
                className="hero-text-line"
                style={{
                  fontFamily: "var(--font-league-spartan),sans-serif",
                  fontSize: "clamp(14px, 3.92vw, 21px)",
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.5,
                }}
              >
                {slide.eyebrow}
              </span>

              <h2
                className="hero-text-line"
                style={{
                  fontFamily: "var(--font-league-spartan),sans-serif",
                  fontSize: "clamp(1.75rem, 7.28vw, 3.36rem)",
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: "#fff",
                  margin: 0,
                  textAlign: "left",
                  textShadow: "0 2px 16px rgba(0,0,0,0.35)",
                }}
              >
                {slide.title}
                <span style={{ display: "block", fontWeight: 800, fontSize: "clamp(1.89rem, 8.4vw, 3.5rem)", lineHeight: 1.15 }}>
                  {slide.accent}
                </span>
                <span style={{ display: "block", fontWeight: 500, fontSize: "clamp(1.47rem, 5.32vw, 2.45rem)", color: "rgba(255,255,255,0.95)" }}>
                  {slide.titleEnd}
                </span>
              </h2>

              <p
                className="hero-text-line"
                style={{
                  fontFamily: "var(--font-league-spartan),sans-serif",
                  fontSize: "clamp(18.2px, 4.48vw, 23.8px)",
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.9)",
                  lineHeight: 1.55,
                  margin: 0,
                  textAlign: "left",
                  maxWidth: "min(672px, 100%)",
                }}
              >
                {slide.sub}
              </p>
            </div>

            <div className="hero-text-line">
              <Button asChild variant="main" size="main">
                <Link href={slide.ctaHref}>
                  {slide.cta} →
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => goTo(current - 1)}
          className="flex absolute left-2 top-1/2 -translate-y-1/2 z-30 h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full border-0 bg-black/25 text-white hover:bg-black/45 transition-colors"
          aria-label="Əvvəlki"
        >
          <ChevronLeft className="h-4 w-4 md:h-6 md:w-6" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => goTo(current + 1)}
          className="flex absolute right-2 top-1/2 -translate-y-1/2 z-30 h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full border-0 bg-black/25 text-white hover:bg-black/45 transition-colors"
          aria-label="Növbəti"
        >
          <ChevronRight className="h-4 w-4 md:h-6 md:w-6" strokeWidth={2} />
        </button>

        <div className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 sm:bottom-4 sm:gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goTo(idx)}
              className="flex h-11 w-11 shrink-0 items-center justify-center p-0 touch-manipulation sm:h-9 sm:w-9"
              aria-label={`Slayd ${idx + 1}`}
              aria-current={idx === current ? "true" : undefined}
            >
              <span
                className="block rounded-full transition-[background,transform] duration-300 ease-out"
                style={{
                  width: idx === current ? 22 : 10,
                  height: idx === current ? 10 : 10,
                  borderRadius: 9999,
                  background: idx === current ? "#BF0D3E" : "rgba(255,255,255,0.45)",
                  boxShadow: idx === current ? "none" : "0 0 0 1px rgba(0,0,0,0.12)",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
