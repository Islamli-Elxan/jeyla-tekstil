import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function StoreMap() {
  return (
    <section style={{ background: "#fafaf8", borderTop: "1px solid #ede8e0" }}>
      <div className="container-shop py-14 md:py-18">

        {/* Məzmun + xəritə birlikdə səhifədə üfüqi ortada; xəritə sütunu tam en (iframe 100% × 230px) */}
        <div style={{ maxWidth: "1100px", marginLeft: "auto", marginRight: "auto" }}>
          <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-10 items-start">

            {/* Sol — başlıq + altında info yazıları (saytın soluna yapışır) */}
            <div className="text-left" style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>

              {/* Başlıq */}
              <div>
                <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "#BF0D3E", marginBottom: "8px" }}>
                  Mağazamız
                </p>
                <h2 style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", fontWeight: 700, color: "#111", margin: 0 }}>
                  Bizi ziyarət edin
                </h2>
              </div>

              {/* Info blokları — kompakt, desktopda 2 sütun */}
              <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "14px" }}>
                {/* Ünvan (full row) */}
                <div className="md:col-span-2" style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <MapPin size={15} color="#BF0D3E" strokeWidth={2} style={{ marginTop: "2px", flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#BF0D3E", marginBottom: "3px" }}>Ünvan</p>
                    <p style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "14px", color: "#4a3d30", lineHeight: 1.45, margin: 0 }}>
                      Bakixanova küç 64, Bakı, Azərbaycan
                    </p>
                  </div>
                </div>

                {/* İş saatları */}
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <Clock size={15} color="#BF0D3E" strokeWidth={2} style={{ marginTop: "2px", flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#BF0D3E", marginBottom: "3px" }}>İş saatları</p>
                    <p style={{ fontSize: "13px", color: "#4a3d30", lineHeight: 1.45, margin: 0 }}>
                      Həftəiçi: 09:00–20:00 · Həftəsonu: 10:00–19:00
                    </p>
                  </div>
                </div>

                {/* Telefon */}
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <Phone size={15} color="#BF0D3E" strokeWidth={2} style={{ marginTop: "2px", flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#BF0D3E", marginBottom: "3px" }}>Telefon</p>
                    <a href="tel:+994124441234" style={{ fontSize: "13px", color: "#4a3d30", textDecoration: "none", lineHeight: 1.45, display: "inline-block" }}>
                      +994 12 444 12 34
                    </a>
                  </div>
                </div>

                {/* E-poçt */}
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <Mail size={15} color="#BF0D3E" strokeWidth={2} style={{ marginTop: "2px", flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#BF0D3E", marginBottom: "3px" }}>E-poçt</p>
                    <a href="mailto:info@jeylatekstil.az" style={{ fontSize: "13px", color: "#4a3d30", textDecoration: "none", lineHeight: 1.45, display: "inline-block" }}>
                      info@jeylatekstil.az
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sağ — xəritə (sütunun tam eni, ölçü əvvəlki kimi) */}
            <div style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid #e8e4df", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <iframe
                title="Jeyla Tekstil mağaza - Bakı"
                src="https://www.openstreetmap.org/export/embed.html?bbox=49.855%2C40.370%2C49.875%2C40.385&layer=mapnik&marker=40.3777%2C49.8650"
                width="400"
                height="280"
                style={{ display: "block", border: 0, width: "100%", height: "clamp(200px, 56vw, 300px)" }}
                loading="lazy"
                allowFullScreen
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
