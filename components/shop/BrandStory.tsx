import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const COLLECTIONS = [
  { slug: "perdeler",       name: "PƏRDƏ KOLLEKSİYASI",      image: "/images/banner-collections-1.png", href: "/collections/perdeler" },
  { slug: "yataq-destleri", name: "YATAQ DƏSTİ KOLLEKSİYASI", image: "/images/banner-collections-2.png", href: "/collections/yataq-destleri" },
];

export function BrandStory() {
  return (
    <>
      {/* ── Ən Sevilen Kolleksiyalar ── */}
      <section className="py-10 md:py-14 bg-[#f5f5f5]">
        <div className="container-shop">
          <div className="text-center mb-7 md:mb-10">
            <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9e9e9e", marginBottom: "0.4rem" }}>
              Çox Sevilən
            </p>
            <h2 style={{ fontFamily: "var(--font-league-spartan), sans-serif", fontSize: "clamp(1.6rem, 2.8vw, 2.25rem)", fontWeight: 700, color: "#212121" }}>
              Ən sevilən kolleksiyalar
            </h2>
          </div>

          {/* 2-column editorial banners — border-radius: 16px (TAC stili) */}
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "16px" }}>
            {COLLECTIONS.map((col) => (
              <Link
                key={col.slug}
                href={col.href}
                className="group relative block overflow-hidden"
                style={{ aspectRatio: "15/9", borderRadius: "15px" }}
              >
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent group-hover:from-black/70 transition-colors" />
                <div className="absolute inset-0 flex flex-col items-start justify-end p-5 sm:p-7">
                  <h3 style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "clamp(1rem, 2vw, 1.5rem)", fontWeight: 800, color: "#fff", letterSpacing: "0.05em", textShadow: "0 2px 10px rgba(0,0,0,0.5)", marginBottom: "0.65rem" }}>
                    {col.name}
                  </h3>
                  <span className="btn-jeyla">
                    Alışverişə başla →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pərdə Promo Banner ── */}
      <section className="w-full bg-white py-4">
        <div style={{ paddingLeft: "clamp(12px, 3vw, 48px)", paddingRight: "clamp(12px, 3vw, 48px)" }}>
          <div style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 28px rgba(0,0,0,0.08)" }}>

            {/* ── Mobile: full image + bottom overlay ── */}
            <div className="md:hidden relative" style={{ height: "clamp(220px, 55vw, 320px)" }}>
              <Image
                src="/images/banner-perde-kampaniyasi.png"
                alt="Pərdə Kampaniyası"
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.28) 55%, transparent 100%)" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end", padding: "24px" }}>
                <p style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "10px", fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>
                  İstədiyin stildə · İstədiyin ölçüdə
                </p>
                <h2 style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "clamp(1.7rem, 8vw, 2.4rem)", fontWeight: 800, color: "#fff", lineHeight: 0.95, letterSpacing: "-0.01em", marginBottom: "14px" }}>
                  PƏRDƏ
                </h2>
                <Button asChild variant="main" size="main">
                  <Link href="/collections/perdeler">Alışverişə başla →</Link>
                </Button>
              </div>
            </div>

            {/* ── Desktop: full-bleed hero overlay — yggrup stili ── */}
            <div className="hidden md:block relative" style={{ height: "clamp(380px, 36vw, 540px)" }}>
              <Image
                src="/images/banner-perde-kampaniyasi.png"
                alt="Pərdə Kampaniyası"
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority
              />
              {/* Dark gradient overlay */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(10,8,5,0.82) 0%, rgba(10,8,5,0.55) 55%, rgba(10,8,5,0.18) 100%)" }} />

              {/* Text — sol-mərkəz, yggrup hero stili */}
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "clamp(40px, 6vw, 96px)" }}>
                <p style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.32em", textTransform: "uppercase", color: "#c9a96e", marginBottom: "16px" }}>
                  İstədiyin stildə · İstədiyin ölçüdə
                </p>
                <h2 style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 900, color: "#ffffff", lineHeight: 0.92, letterSpacing: "-0.02em", marginBottom: "20px" }}>
                  PƏRDƏ
                </h2>
                <p style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "clamp(0.9rem, 1.1vw, 1.05rem)", fontWeight: 300, color: "rgba(255,255,255,0.72)", marginBottom: "36px", lineHeight: 1.65, maxWidth: "380px" }}>
                  Bir kliklə evdə
                </p>
                <div>
                  <Button asChild variant="main" size="main">
                    <Link href="/collections/perdeler">Alışverişə başla →</Link>
                  </Button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
