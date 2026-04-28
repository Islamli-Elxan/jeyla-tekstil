"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Çatdırılma neçə iş günü çəkir?",
    a: "Bakı daxili sifarişlər 1–2 iş günü ərzində çatdırılır. Bölgə sifarişləri 3–5 iş günü tələb edə bilər. Sifarişiniz göndərildikdən sonra izləmə kodu WhatsApp vasitəsilə sizinlə paylaşılır.",
  },
  {
    q: "Fərdi ölçüdə pərdə sifariş etmək mümkündürmü?",
    a: "Bəli. Sifariş zamanı otağınızın en və hündürlük ölçülərini bildirməyiniz kifayətdir. Mütəxəssisimiz əlavə məsləhət üçün sizi əlaqə saxlayacaq.",
  },
  {
    q: "Məhsul istədiyim kimi olmadıqda geri qaytara bilərəm?",
    a: "Çatdırılma tarixindən etibarən 14 gün ərzində istifadə edilməmiş, orijinal qablaşdırmada olan məhsulları geri qaytara bilərsiniz. İadə prosesi tamamilə ödənişsizdir.",
  },
  {
    q: "Hansı ödəniş üsullarından istifadə edə bilərəm?",
    a: "Visa, Mastercard, AzeriCard ilə onlayn ödəniş, bank köçürməsi və kuryer vasitəsilə nağd ödəniş qəbul edilir.",
  },
  {
    q: "Pərdə materialları haqqında məlumat ala bilərəm?",
    a: "Hər məhsulun səhifəsində qumaş növü, işıq keçirmə dərəcəsi və baxım qaydaları göstərilir. Əlavə sual üçün WhatsApp dəstək xəttimiz həftəiçi 09:00–20:00 arasında fəaliyyət göstərir.",
  },
  {
    q: "Beynəlxalq çatdırılma xidmətiniz varmı?",
    a: "Bəli, Türkiyə, Rusiya və digər MDB ölkələrinə çatdırılma həyata keçiririk. Beynəlxalq sifariş üçün WhatsApp üzərindən əlaqə saxlayın.",
  },
  {
    q: "Məhsullar zəmanətlidir?",
    a: "Bütün məhsullarımız istehsalçı zəmanəti ilə təqdim edilir. Qumaş qüsuru və ya istehsal xətası aşkar edildiyi halda pulsuz dəyişdirmə xidməti göstəririk.",
  },
  {
    q: "Sifarişimi ləğv edə bilərəm?",
    a: "Sifariş göndərilməmişdən əvvəl ləğv etmək mümkündür. Göndərildikdən sonra isə çatdırılma zamanı qəbul etməyib geri qaytara bilərsiniz. Ödəniş 3–5 iş günü ərzində hesabınıza qayıdır.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  const left = FAQS.slice(0, 4);
  const right = FAQS.slice(4, 8);

  const renderColumn = (items: typeof FAQS, offset: number) =>
    items.map((faq, idx) => {
      const i = offset + idx;
      const isOpen = open === i;
      const isLast = idx === items.length - 1;
      return (
        <div key={i} style={{ borderBottom: isLast ? "none" : "1px solid #e8e4df" }}>
          <button
            onClick={() => setOpen(isOpen ? null : i)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "clamp(12px, 2.5vw, 20px) 0",
              background: "none",
              border: "none",
              cursor: "pointer",
              textAlign: "left",
              gap: "16px",
            }}
          >
            <span style={{
              fontFamily: "var(--font-league-spartan),sans-serif",
              fontSize: "clamp(13px, 2.5vw, 15px)",
              fontWeight: isOpen ? 700 : 500,
              color: isOpen ? "#111" : "#333",
              lineHeight: 1.4,
              transition: "color 0.2s",
            }}>
              {faq.q}
            </span>
            <span style={{
              flexShrink: 0,
              width: "22px", height: "22px",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: isOpen ? "#BF0D3E" : "#999",
              transition: "color 0.2s, transform 0.2s",
              transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </span>
          </button>

          {isOpen && (
            <div style={{ paddingBottom: "20px" }}>
              <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.75, margin: 0 }}>
                {faq.a}
              </p>
            </div>
          )}
        </div>
      );
    });

  return (
    <section style={{ background: "#fafaf8" }}>
      <div className="container-shop py-8 md:py-20">

        {/* Header */}
        <div className="mb-6 md:mb-12">
          <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "#BF0D3E", marginBottom: "10px" }}>
            SSS
          </p>
          <h2 style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: "#111", marginBottom: "10px", lineHeight: 1.1 }}>
            Tez-tez verilən suallar
          </h2>
          <p style={{ fontSize: "15px", color: "#888", lineHeight: 1.65 }}>
            Axtardığınız cavabı tapmırsınızsa, WhatsApp vasitəsilə bizimlə əlaqə saxlayın.
          </p>
        </div>

        {/* 2-column accordion grid */}
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "0 64px" }}>
          <div>{renderColumn(left, 0)}</div>
          <div>{renderColumn(right, 4)}</div>
        </div>

      </div>
    </section>
  );
}
