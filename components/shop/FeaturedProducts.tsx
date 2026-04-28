"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { ProductCard } from "./ProductCard";
import { getFeaturedProducts } from "@/lib/mock-data";

const VISIBLE = 4;
const ANIM_MS = 520;
const SWIPE_THRESHOLD = 50;

type Phase = "idle" | "enter" | "animate";
type Dir = "next" | "prev";

export function FeaturedProducts() {
  const products = getFeaturedProducts(12);

  const [start,   setStart]   = useState(0);
  const [pending, setPending] = useState<number | null>(null);
  const [dir,     setDir]     = useState<Dir>("next");
  const [phase,   setPhase]   = useState<Phase>("idle");
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const norm = useCallback(
    (n: number) => ((n % products.length) + products.length) % products.length,
    [products.length]
  );

  const slice = useCallback(
    (from: number) =>
      Array.from({ length: VISIBLE }, (_, i) => products[(from + i) % products.length]),
    [products]
  );

  const go = useCallback((target: number, direction: Dir) => {
    if (phaseRef.current !== "idle") return;
    setDir(direction);
    setPending(norm(target));
    setPhase("enter");
  }, [norm]);

  useEffect(() => {
    if (phase === "enter") {
      const id = requestAnimationFrame(() =>
        requestAnimationFrame(() => setPhase("animate"))
      );
      return () => cancelAnimationFrame(id);
    }
    if (phase === "animate") {
      const t = setTimeout(() => {
        if (pending !== null) setStart(pending);
        setPending(null);
        setPhase("idle");
      }, ANIM_MS);
      return () => clearTimeout(t);
    }
  }, [phase, pending]);

  const prev = () => go(start - VISIBLE, "prev");
  const next = () => go(start + VISIBLE, "next");

  const touchStartX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < SWIPE_THRESHOLD) return;
    dx < 0 ? next() : prev();
  };

  const current = slice(start);
  const incoming = pending !== null ? slice(pending) : null;

  // Track transform calculation
  // For "next": [current][incoming], translate 0 → -100%
  // For "prev": [incoming][current], translate -100% → 0%
  let trackTransform = "translateX(0)";
  let trackTransition = "none";

  if (incoming) {
    if (dir === "next") {
      trackTransform = phase === "animate" ? "translateX(-100%)" : "translateX(0)";
    } else {
      trackTransform = phase === "animate" ? "translateX(0)"     : "translateX(-100%)";
    }
    if (phase === "animate") {
      trackTransition = `transform ${ANIM_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`;
    }
  }

  const pageCount = Math.ceil(products.length / VISIBLE);
  const activePage = Math.floor(start / VISIBLE);

  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="container-shop">
        <div className="flex items-center justify-between mb-6 md:mb-10">
          <div>
            <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9e9e9e", marginBottom: "0.4rem" }}>
              Ən çox seçilənlər
            </p>
            <h2 style={{ fontFamily: "var(--font-league-spartan), sans-serif", fontSize: "clamp(1.6rem, 2.8vw, 2.25rem)", fontWeight: 700, color: "#212121" }}>
              Kolleksiyamızın ulduzları
            </h2>
          </div>
          <Link
            href="/collections/perdeler"
            className="hidden sm:flex items-center gap-1 text-[0.85rem] font-semibold text-[#BF0D3E] hover:underline transition-colors"
          >
            Hamısına bax
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative" style={{ overflow: "visible" }}>
          {/* Sol ox */}
          <button
            onClick={prev}
            className="flex absolute -left-3 md:-left-5 top-[38%] -translate-y-1/2 z-10 h-8 w-8 md:h-10 md:w-10 items-center justify-center bg-white border border-gray-200 shadow-md rounded-full transition-all hover:shadow-lg hover:border-[#BF0D3E]"
            aria-label="Əvvəlki"
          >
            <ChevronLeft className="h-4 w-4 md:h-5 md:w-5 text-[#212121]" />
          </button>

          {/* Sliding viewport */}
          <div style={{ overflow: "hidden" }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div
              style={{
                display: "flex",
                transform: trackTransform,
                transition: trackTransition,
                willChange: incoming ? "transform" : "auto",
              }}
            >
              {/* PREV layout: [incoming][current], NEXT layout: [current][incoming] */}
              {incoming && dir === "prev" && (
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" style={{ minWidth: "100%", flexShrink: 0 }}>
                  {incoming.map((p, i) => (
                    <ProductCard key={`in-${p.id}-${i}`} product={p} />
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" style={{ minWidth: "100%", flexShrink: 0 }}>
                {current.map((p, i) => (
                  <ProductCard key={`cur-${p.id}-${i}`} product={p} priority={i < 4} />
                ))}
              </div>

              {incoming && dir === "next" && (
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" style={{ minWidth: "100%", flexShrink: 0, marginLeft: "16px" }}>
                  {incoming.map((p, i) => (
                    <ProductCard key={`in-${p.id}-${i}`} product={p} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sağ ox */}
          <button
            onClick={next}
            className="flex absolute -right-3 md:-right-5 top-[38%] -translate-y-1/2 z-10 h-8 w-8 md:h-10 md:w-10 items-center justify-center bg-white border border-gray-200 shadow-md rounded-full transition-all hover:shadow-lg hover:border-[#BF0D3E]"
            aria-label="Növbəti"
          >
            <ChevronRight className="h-4 w-4 md:h-5 md:w-5 text-[#212121]" />
          </button>
        </div>

        {/* Dot indikatoru */}
        <div className="mt-6 flex items-center justify-center gap-1.5">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => go(i * VISIBLE, i > activePage ? "next" : "prev")}
              style={{
                width:        i === activePage ? "20px" : "8px",
                height:       "8px",
                borderRadius: "999px",
                background:   i === activePage ? "#BF0D3E" : "#e0e0e0",
                border:       "none",
                padding:      0,
                cursor:       "pointer",
                transition:   "all 0.3s ease",
              }}
              aria-label={`Səhifə ${i + 1}`}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <Link href="/collections/perdeler" className="btn-jeyla">
            Hamısına bax
          </Link>
        </div>
      </div>
    </section>
  );
}
