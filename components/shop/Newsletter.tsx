"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const copyCode = () => {
    navigator.clipboard?.writeText("XOŞGƏLDIN10");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSubmitted(true); setEmail(""); }
  };

  return (
    <section style={{ background: "#f5ede0", borderTop: "1px solid #e8ddd0" }}>
      <div className="container-shop py-9 md:py-12">
        <div className="flex flex-col md:flex-row items-stretch gap-0">

          {/* ── Left: Discount offer ── */}
          <div className="flex-1 flex flex-col justify-center py-5 md:py-0 md:pr-12">
            <p style={{
              fontFamily: "var(--font-league-spartan),sans-serif",
              fontSize: "10px", fontWeight: 700,
              letterSpacing: "0.26em", textTransform: "uppercase",
              color: "#BF0D3E", marginBottom: "10px",
            }}>
              İlk Alışverişinizə Xüsusi
            </p>
            <h2 style={{
              fontFamily: "var(--font-league-spartan),sans-serif",
              fontSize: "clamp(1.5rem, 2.8vw, 2.2rem)", fontWeight: 800,
              color: "#1a1108", lineHeight: 1.15, marginBottom: "18px",
            }}>
              %10 Endirim Kodu
            </h2>

            <div style={{
              display: "inline-flex", alignItems: "center",
              border: "1.5px dashed #BF0D3E", borderRadius: "9999px",
              padding: "11px 22px", marginBottom: "18px",
              background: "rgba(255,255,255,0.6)", width: "fit-content",
            }}>
              <span style={{
                fontFamily: "var(--font-league-spartan),sans-serif",
                fontSize: "20px", fontWeight: 900,
                color: "#BF0D3E", letterSpacing: "0.14em",
              }}>
                XOŞGƏLDIN10
              </span>
            </div>

            <Button
              type="button"
              onClick={copyCode}
              variant="main"
              size="main"
              className={[
                "self-start",
                copied ? "bg-[#7a6a58] hover:bg-[#6b5d4e]" : "",
              ].join(" ")}
            >
              {copied ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Kopyalandı
                </>
              ) : "Kodu Kopyala"}
            </Button>
          </div>

          {/* ── Divider ── */}
          <div className="hidden md:block self-stretch" style={{ width: "1px", background: "#d8cec2", margin: "0 4px" }} />
          <div className="md:hidden" style={{ height: "1px", background: "#d8cec2", margin: "12px 0" }} />

          {/* ── Right: Newsletter signup ── */}
          <div className="flex-1 flex flex-col justify-center py-5 md:py-0 md:pl-12">
            <p style={{
              fontFamily: "var(--font-league-spartan),sans-serif",
              fontSize: "10px", fontWeight: 700,
              letterSpacing: "0.26em", textTransform: "uppercase",
              color: "#BF0D3E", marginBottom: "10px",
            }}>
              E-Bülleten
            </p>
            <h3 style={{
              fontFamily: "var(--font-league-spartan),sans-serif",
              fontSize: "clamp(1.1rem, 2vw, 1.65rem)", fontWeight: 700,
              color: "#1a1108", lineHeight: 1.2, marginBottom: "8px",
            }}>
              Yeni kolleksiyalardan ilk xəbərdar olun
            </h3>
            <p style={{
              fontSize: "13px", color: "#7a6a58",
              marginBottom: "18px", lineHeight: 1.55,
            }}>
              Kampaniya və yeniliklər — həftəlik bir mesajdan çox yox.
            </p>

            {submitted ? (
              <p style={{ color: "#BF0D3E", fontWeight: 700, fontSize: "14px", display: "flex", alignItems: "center", gap: "7px" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Qeydiyyat tamamlandı — təşəkkürlər!
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2" style={{ maxWidth: "420px" }}>
                <input
                  type="email"
                  required
                  placeholder="e-poçt ünvanınız"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    border: "1px solid #c8b9a8",
                    padding: "13px 16px", fontSize: "14px", outline: "none",
                    background: "rgba(255,255,255,0.7)",
                    color: "#1a1108", borderRadius: "9999px",
                    fontFamily: "var(--font-league-spartan),sans-serif",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#BF0D3E")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#c8b9a8")}
                />
                <Button type="submit" variant="main" size="main" className="whitespace-nowrap self-start sm:self-auto">
                  Abunə ol
                </Button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
