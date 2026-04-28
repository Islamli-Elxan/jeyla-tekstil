"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const REVIEWS = [
  {
    name: "Sabina Shabanova",
    city: "Bakı",
    rating: 5,
    date: "3 ay əvvəl",
    title: "Tül pərdələr sadəcə zövqlüdür!",
    text: "İki tül sifariş etdim — tamamilə heyran qaldım! Bir gün ərzində tikilib hazırlandı. İş çox səliqəli, hər şey mükəmməl və gözəl görünür.",
    likes: 3,
  },
  {
    name: "Ferhad Meherremov",
    city: "Bakı",
    rating: 5,
    date: "6 ay əvvəl",
    title: "Nəticədən çooox razı qaldıq",
    text: "Sifariş verdik, nəticədən çox razı qaldıq. Materiallar həqiqətən çox gözəl və keyfiyyətli, personal çox mehriban, gülərüz və peşəkardır.",
    likes: 2,
  },
  {
    name: "Sheyla Suleymanova",
    city: "Bakı",
    rating: 5,
    date: "6 ay əvvəl",
    title: "Həqiqi peşəkarlıq budur!",
    text: "Jeyla Tekstilə böyük minnətdarlığımı bildirmək istəyirəm. Mağazaya hər dəfə girdikdə xoş atmosfer, diqqətli məsləhətçilər və zəngin parça seçimi məni qarşılayır.",
    likes: 2,
  },
  {
    name: "Maryam Binkin",
    city: "Amerika",
    rating: 5,
    date: "5 ay əvvəl",
    title: "Amerikanın o tayından sifariş etdim",
    text: "Bu şirkətə Amerikada olarkən sifariş verdim. Ünsiyyət asan və peşəkar idi — sifarişin bütün detalları dəqiqləşdirildi. Keyfiyyət gözləntilərimi üstələdi.",
    likes: 3,
  },
  {
    name: "Kamran Habibov",
    city: "Bakı",
    rating: 5,
    date: "1 il əvvəl",
    title: "Hər zövqə uyğun material var",
    text: "Material seçimi çox bəyəndim. Hər zövqə və büdcəyə uyğun variant var. Tikdilər, gətirdilər və asdılar. Sahibə axırda bizə yaxşı endirim etdi.",
    likes: 1,
  },
  {
    name: "Huseynova Kamina",
    city: "Bakı",
    rating: 5,
    date: "1 il əvvəl",
    title: "Ən yaxşı xidmət, ən yaxşı keyfiyyət",
    text: "Ən yaxşı xidmət, ən yaxşı keyfiyyət, ən yaxşı komanda. Beynəlxalq sifariş və çatdırılma da mövcuddur. Qəti tövsiyə olunur!",
    likes: 1,
  },
];

const AUTO_MS = 4500;

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill={filled ? "#f59e0b" : "none"} stroke="#f59e0b" strokeWidth="1.5">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}

function ReviewCard({ r }: { r: typeof REVIEWS[0] }) {
  return (
    <div style={{ background: "#faf6f0", borderRadius: "14px", padding: "20px", border: "1px solid #f0e8dc", display: "flex", flexDirection: "column", gap: "8px", height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: "2px" }}>
          {[1,2,3,4,5].map(i => <StarIcon key={i} filled={i <= r.rating} />)}
        </div>
        <svg width="15" height="15" viewBox="0 0 24 24" opacity="0.35">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
      </div>
      <p style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "14px", fontWeight: 700, color: "#1a1108", margin: 0, lineHeight: 1.3 }}>
        &ldquo;{r.title}&rdquo;
      </p>
      <p style={{ fontSize: "13px", color: "#5a4f43", lineHeight: 1.6, margin: 0, flexGrow: 1 }}>
        {r.text}
      </p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #e8ddd0", paddingTop: "10px", marginTop: "4px" }}>
        <div>
          <p style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "13px", fontWeight: 700, color: "#1a1108", margin: 0 }}>{r.name}</p>
          <p style={{ fontSize: "11px", color: "#9e8e7c", margin: 0 }}>{r.city} · {r.date}</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "3px", fontSize: "11px", color: "#9e8e7c" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#BF0D3E" stroke="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          {r.likes}
        </div>
      </div>
    </div>
  );
}

export function Reviews() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = REVIEWS.length;

  const prev = useCallback(() => setIdx(i => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setIdx(i => (i + 1) % total), [total]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, AUTO_MS);
    return () => clearInterval(t);
  }, [paused, next]);

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    dx < 0 ? next() : prev();
  };

  const visibleOnMd = [idx, (idx + 1) % total, (idx + 2) % total];

  return (
    <section style={{ background: "#fff", borderTop: "1px solid #f0ebe3" }}>
      <div className="container-shop py-8 md:py-16">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 md:mb-10">
          <div>
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.24em", textTransform: "uppercase", color: "#BF0D3E", marginBottom: "6px" }}>
              Google Rəyləri
            </p>
            <h2 style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "clamp(1.3rem, 2.4vw, 2rem)", fontWeight: 700, color: "#1a1108", margin: 0 }}>
              Müştərilərimiz nə deyir?
            </h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "#faf6f0", padding: "10px 16px", borderRadius: "12px", border: "1px solid #e8ddd0", flexShrink: 0 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "2px" }}>
                <span style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "#1a1108", lineHeight: 1 }}>5.0</span>
                <div style={{ display: "flex", gap: "2px" }}>
                  {[1,2,3,4,5].map(i => <StarIcon key={i} filled />)}
                </div>
              </div>
              <p style={{ fontSize: "11px", color: "#7a6a58", margin: 0 }}>31 rəy</p>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Mobile: 1 kart görünür */}
          <div className="block md:hidden overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${idx * 100}%)` }}
            >
              {REVIEWS.map((r, i) => (
                <div key={i} className="min-w-full px-1">
                  <ReviewCard r={r} />
                </div>
              ))}
            </div>
          </div>

          {/* md+: 3 kart eyni anda — sliding window */}
          <div className="hidden md:grid md:grid-cols-3 gap-4">
            {visibleOnMd.map((ri, i) => (
              <ReviewCard key={`${ri}-${i}`} r={REVIEWS[ri]} />
            ))}
          </div>

          {/* Oxlar */}
          <button
            onClick={prev}
            className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md hover:border-[#BF0D3E] transition-colors"
            aria-label="Əvvəlki rəy"
          >
            <ChevronLeft className="h-4 w-4 text-gray-700" />
          </button>
          <button
            onClick={next}
            className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md hover:border-[#BF0D3E] transition-colors"
            aria-label="Növbəti rəy"
          >
            <ChevronRight className="h-4 w-4 text-gray-700" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-5 flex items-center justify-center gap-1.5">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Rəy ${i + 1}`}
              style={{
                width: i === idx ? "20px" : "7px",
                height: "7px",
                borderRadius: "999px",
                background: i === idx ? "#BF0D3E" : "#ddd",
                border: "none",
                padding: 0,
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
