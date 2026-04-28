"use client";

import Image from "next/image";
import Link from "next/link";

const CIRCLE_CATEGORIES = [
  { slug: "yataq-destleri", name: "Yataq dəstləri", imageUrl: "/images/cat-nevresim.png" },
  { slug: "perdeler",       name: "Pərdələr",        imageUrl: "/images/cat-perde-ai.png" },
  { slug: "ev-dekoru",      name: "Battaniyə",        imageUrl: "/images/cat-battaniye.png" },
  { slug: "ev-dekoru",      name: "Havlu & Bornoz",   imageUrl: "/images/cat-havlu.png" },
  { slug: "ev-dekoru",      name: "Yastıq",           imageUrl: "/images/cat-yastiq.png" },
  { slug: "yataq-destleri", name: "Yorğan",           imageUrl: "/images/cat-yorgan.png" },
];

const FEATURED_GRID = [
  { name: "Pərdə Kolleksiyası",  sub: "Kətan, məxmər və şifon — hər stil", image: "/images/cat-perde-ai.png",     href: "/collections/perdeler" },
  { name: "Premium Yataq Dəsti", sub: "Dərin yuxu üçün premium toxuma",     image: "/images/cat-nevresim.png",  href: "/collections/yataq-destleri" },
  { name: "Yorğan Kolleksiyası", sub: "İsti qış gecələri üçün ideal seçim", image: "/images/cat-yorgan.png",    href: "/collections/yataq-destleri" },
  { name: "Cashmere Glow Pled",  sub: "Kaşmir toxuma — soft & luxury",      image: "/images/cat-battaniye.png", href: "/collections/ev-dekoru" },
];

export function CategoryGrid() {
  return (
    <>
      {/* ── Kateqoriya dairələri ── */}
      <section className="pt-10 pb-10 md:pb-12 border-b border-gray-100 bg-[#fafafa] md:pt-[60px]">
        <div className="container-shop">
          <div className="text-center mb-10">
            <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(0,0,0,0.38)", marginBottom: "6px" }}>
              Sizin üçün seçdiklərimiz
            </p>
            <h2 style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "26px", fontWeight: 700, color: "rgba(0,0,0,0.87)", margin: 0 }}>
              Kateqoriyalar
            </h2>
          </div>
          <div className="grid grid-cols-3 lg:grid-cols-6 justify-items-center" style={{ gap: "clamp(12px, 3vw, 48px)" }}>
            {CIRCLE_CATEGORIES.map((cat) => (
              <Link key={`${cat.slug}-${cat.name}`} href={`/collections/${cat.slug}`} className="category-circle group">
                <div className="category-circle-img">
                  <Image src={cat.imageUrl} alt={cat.name} fill sizes="160px" className="object-cover" />
                </div>
                <span className="category-circle-label group-hover:text-[#BF0D3E] transition-colors" style={{ fontSize: "16px", fontWeight: 600 }}>
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured 4-Grid ── */}
      <section className="py-8 md:py-12 bg-[#fafafa]">
        <div className="container-shop">
          <div className="grid grid-cols-2 md:grid-cols-4" style={{ gap: "clamp(12px, 3vw, 40px)" }}>
            {FEATURED_GRID.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group flex flex-col bg-white"
                style={{ borderRadius: "16px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", overflow: "hidden" }}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: "4 / 5" }}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div style={{ padding: "20px 18px 24px", textAlign: "center" }}>
                  <h3
                    style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "18px", fontWeight: 600, color: "#1a1a1a", lineHeight: 1.25, marginBottom: "8px" }}
                  >
                    {item.name}
                  </h3>
                  <p style={{ fontSize: "14px", fontWeight: 400, color: "#888", lineHeight: 1.45, marginBottom: "14px" }}>
                    {item.sub}
                  </p>
                  <span
                    className="group-hover:underline"
                    style={{ fontSize: "14px", fontWeight: 700, color: "#BF0D3E", textDecoration: "none", textUnderlineOffset: "3px" }}
                  >
                    Alışverişə başla
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
