import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

const IgIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);
const FbIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const YtIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
  </svg>
);

const NAV_LINKS = {
  jeyla: [
    { href: "/about",                label: "Haqqımızda" },
    { href: "/about#story",          label: "Brend hekayəsi" },
    { href: "/about#sustainability", label: "Davamlılıq" },
    { href: "/stores",               label: "Mağazalar" },
    { href: "/careers",              label: "Karyera" },
  ],
  products: [
    { href: "/collections/perdeler",             label: "Pərdələr" },
    { href: "/collections/yataq-destleri",       label: "Yataq Dəstləri" },
    { href: "/collections/ev-dekoru",            label: "Ev Dekoru" },
    { href: "/collections/ev-dekoru?cat=hamam",  label: "Hamam" },
    { href: "/collections/perdeler?sort=newest", label: "Yeniliklər" },
  ],
  support: [
    { href: "/shipping", label: "Çatdırılma" },
    { href: "/returns",  label: "İadə və dəyişmə" },
    { href: "/care",     label: "Baxım qaydaları" },
    { href: "/faq",      label: "Tez-tez verilən suallar" },
    { href: "/contact",  label: "Bizimlə əlaqə" },
  ],
};


const SOCIALS = [
  { href: "https://instagram.com/jeylatekstil", Icon: IgIcon, label: "Instagram" },
  { href: "https://facebook.com/jeylatekstil",  Icon: FbIcon, label: "Facebook" },
  { href: "https://youtube.com/@jeylatekstil",  Icon: YtIcon, label: "YouTube" },
];

const FOOTER_LINK_CLASS =
  "inline-flex text-[14px] leading-6 text-white/85 transition-colors hover:text-white hover:underline underline-offset-4";

export function Footer() {
  return (
    <footer className="overflow-hidden rounded-t-2xl md:rounded-t-3xl">
      {/* ── Main footer — marka qırmızısı ── */}
      <div className="bg-[#BF0D3E]">
        <div className="footer-container pt-8 md:pt-14 pb-8 md:pb-12">

          {/* ── Logo + nav columns ── */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12 items-start">

            {/* Col 0 — Brand: logo + tagline + socials */}
            <div className="col-span-2 sm:col-span-2 lg:col-span-1 flex flex-col gap-4">
              <Link href="/" className="inline-flex items-center gap-3" aria-label="Jeyla Ana Səhifə">
                <Image
                  src="/logo/jeyla-tekstil.png"
                  alt="Jeyla Tekstil"
                  width={140}
                  height={56}
                  className="object-contain"
                  style={{ width: "auto", maxHeight: "48px" }}
                />
              </Link>
              <p className="max-w-full sm:max-w-[220px] text-[13px] leading-[1.7] text-white/85">
                Evini gözəlləşdirən brendiniz — 2018-dən bəri.
              </p>
              <div className="flex flex-wrap gap-2">
                {SOCIALS.map(({ href, Icon, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/35 text-white/90 transition-colors hover:border-white hover:bg-white/15 hover:text-white"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 1 — Jeyla */}
            <div>
              <p className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                Jeyla
              </p>
              <ul className="space-y-3">
                {NAV_LINKS.jeyla.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={FOOTER_LINK_CLASS}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 2 — Products */}
            <div>
              <p className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                Məhsullar
              </p>
              <ul className="space-y-3">
                {NAV_LINKS.products.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={FOOTER_LINK_CLASS}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 — Support */}
            <div>
              <p className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                Müştəri Xidməti
              </p>
              <ul className="space-y-3">
                {NAV_LINKS.support.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={FOOTER_LINK_CLASS}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 — Contact */}
            <div>
              <p className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                Əlaqə
              </p>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 sm:p-5 backdrop-blur-sm">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="mt-[2px] inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
                      <MapPin size={16} strokeWidth={1.8} />
                    </span>
                    <div className="text-[14px] leading-6 text-white/90">
                      <div>Neftçilər pr. 45,</div>
                      <div>Bakı, Azərbaycan</div>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
                      <Phone size={16} strokeWidth={1.8} />
                    </span>
                    <a
                      href="tel:+994124441234"
                      className="text-[14px] leading-6 text-white/90 transition-colors hover:text-white"
                    >
                      +994 12 444 12 34
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
                      <Mail size={16} strokeWidth={1.8} />
                    </span>
                    <a
                      href="mailto:info@jeylatekstil.az"
                      className="text-[14px] leading-6 text-white/90 transition-colors hover:text-white"
                    >
                      info@jeylatekstil.az
                    </a>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Bottom bar — eyni marka rəngi, incə ayırıcı ── */}
      <div className="bg-[#BF0D3E] border-t border-white/25">
        <div className="footer-container py-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">

          {/* Legal links */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link href="/kvkk" className="text-[11px] text-white/65 transition-colors hover:text-white">
              Məxfilik Siyasəti
            </Link>
            <span className="text-white/30 text-[10px]" aria-hidden>·</span>
            <Link href="/shipping" className="text-[11px] text-white/65 transition-colors hover:text-white">
              Çatdırılma
            </Link>
            <span className="text-white/30 text-[10px]" aria-hidden>·</span>
            <Link href="/returns" className="text-[11px] text-white/65 transition-colors hover:text-white">
              İadə Şərtləri
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-center text-[11px] text-white/80">
            © {new Date().getFullYear()} Jeyla Tekstil. Bütün hüquqlar qorunur.
          </p>

          {/* Payment badges */}
          <div className="flex items-center gap-1.5">
            <span className="mr-1 text-[10px] uppercase tracking-wide text-white/45">Ödəniş:</span>
            {/* VISA */}
            <span className="inline-flex h-7 items-center justify-center rounded-full border border-white/20 bg-white/10 px-3">
              <svg width="36" height="12" viewBox="0 0 1000 324" xmlns="http://www.w3.org/2000/svg" aria-label="VISA">
                <path fill="#ffffff" d="M651.2 5.5c-14.2-5.6-36.5-11.5-64.4-11.5-71 0-121 37.7-121.5 91.7-.4 39.9 35.6 62.2 62.8 75.5 27.9 13.6 37.3 22.3 37.2 34.5-.2 18.6-22.4 27.1-43.1 27.1-28.8 0-44.1-4.2-67.8-14.5l-9.3-4.4-10.1 62.3c16.8 7.7 47.9 14.4 80.2 14.7 75.5 0 124.5-37.3 125.1-94.9.3-31.6-18.9-55.6-60.4-75.5-25.2-12.9-40.6-21.5-40.4-34.5 0-11.6 13.1-23.9 41.3-23.9 23.6-.4 40.7 5 54 10.7l6.5 3.3 9.9-60.6zM213 280.7L257.9 4.3h71.8L284.7 280.7H213zM863 4.3h-55.5c-17.2 0-30 5-37.6 23.1l-106.7 253.3h75.5s12.3-34.1 15.1-41.7c8.2 0 81.6 0 92.1.1 2.1 9.7 8.7 41.6 8.7 41.6h66.7L863 4.3zm-88.6 178.4c5.9-15.9 28.6-77.6 28.6-77.6-.4.7 5.9-16.1 9.5-26.5l4.9 23.9s13.7 66.4 16.6 80.2h-59.6zM157.4 4.3l-70.3 188.4-7.5-38.2c-13.1-44.1-53.9-91.9-99.6-115.8l64.3 241.7 76.2-.1L233.7 4.3h-76.3z"/>
              </svg>
            </span>
            {/* Mastercard */}
            <span className="inline-flex h-7 items-center justify-center rounded-full border border-white/20 bg-white/10 px-2.5">
              <svg width="30" height="19" viewBox="0 0 152 108" xmlns="http://www.w3.org/2000/svg" aria-label="Mastercard">
                <circle cx="56" cy="54" r="50" fill="#EB001B"/>
                <circle cx="96" cy="54" r="50" fill="#F79E1B"/>
                <path fill="#FF5F00" d="M76 18.7a50 50 0 0 0 0 70.6 50 50 0 0 0 0-70.6z"/>
              </svg>
            </span>
            {/* AzeriCard */}
            <span className="inline-flex h-7 items-center justify-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5">
              <svg width="12" height="12" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="11" fill="#00A651"/>
                <path d="M8 8h8v2H8zM8 11h8v2H8zM8 14h5v2H8z" fill="#fff"/>
              </svg>
              <span className="text-[10px] font-extrabold tracking-[0.02em] text-[#00A651]">
                AzeriCard
              </span>
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
