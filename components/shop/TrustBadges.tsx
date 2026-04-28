import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";

const BADGES = [
  { Icon: Truck,        title: "Pulsuz çatdırılma",  sub: "150 AZN və üzəri sifarişlər" },
  { Icon: RotateCcw,   title: "Asan iadə",           sub: "14 gün ərzində" },
  { Icon: ShieldCheck, title: "Təhlükəsiz ödəniş",   sub: "SSL ilə şifrələnmiş" },
  { Icon: Headphones,  title: "7/24 Dəstək",         sub: "Həmişə yanınızdayıq" },
];

export function TrustBadges() {
  return (
    <div style={{ background: "#f0e8dc" }}>
      <div className="container-shop py-7 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
          {BADGES.map(({ Icon, title, sub }) => (
            <div key={title} className="flex flex-col items-center text-center gap-3">
              <div style={{
                width: "44px", height: "44px", borderRadius: "50%",
                background: "rgba(191,13,62,0.10)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Icon size={20} color="#BF0D3E" strokeWidth={1.8} />
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-league-spartan),sans-serif", fontSize: "13px", fontWeight: 700, color: "#1a1108", marginBottom: "3px" }}>
                  {title}
                </p>
                <p style={{ fontSize: "11px", color: "#7a6a58" }}>{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
