"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { Search, User, Heart, X } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { CartButton } from "./CartButton";
import { TAC_NAV_MENUS, TAC_SEARCH } from "@/lib/tacNavigation.generated";
import { azLinkText, azMenuName } from "@/lib/trToAz";

const SEARCH_DEMO_PHRASES = ["Yataq örtüyü", "Yastıq üzü", "Pərdə modelləri", "Ev tekstili"];

const PROMO_MESSAGES = [
  "İlk Alışverişinizə Xüsusi %10 Endirim — Kod: XOŞGƏLDIN10",
  "Pulsuz Çatdırılma — 50 AZN-dən Yuxarı Sifarişlərə",
  "Yeni Kolleksiyalar Gəldi — İndi Kəşf Et!",
];

function PromoBanner() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % PROMO_MESSAGES.length);
        setVisible(true);
      }, 350);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span
      className="text-[11px] font-semibold text-[#BF0D3E] transition-opacity duration-300 sm:text-xs"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {PROMO_MESSAGES[idx]}
    </span>
  );
}

/** Masaüstü kırmızı ikon çubuğu: aynı ikon kutusu, lg→xl ile büyür */
const DESKTOP_ACTION_HIT =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-full text-white xl:size-10";
const DESKTOP_ACTION_ICON = "size-[18px] shrink-0 xl:size-5";

function useTypewriterHint(active: boolean) {
  const [text, setText] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!active) {
      setText("");
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const clearTimer = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    const queue = (ms: number, fn: () => void) => {
      clearTimer();
      timerRef.current = setTimeout(fn, ms);
    };

    const step = () => {
      const phrase = SEARCH_DEMO_PHRASES[phraseIndex % SEARCH_DEMO_PHRASES.length];
      if (!deleting) {
        if (charIndex < phrase.length) {
          charIndex += 1;
          setText(phrase.slice(0, charIndex));
          queue(70, step);
        } else {
          queue(1500, () => {
            deleting = true;
            step();
          });
        }
      } else if (charIndex > 0) {
        charIndex -= 1;
        setText(phrase.slice(0, charIndex));
        queue(38, step);
      } else {
        deleting = false;
        phraseIndex += 1;
        queue(320, step);
      }
    };

    step();
    return () => {
      clearTimer();
    };
  }, [active]);

  return text;
}

const UTILITY_LINKS = [
  { href: "/", label: "Ana Səhifə" },
  { href: "/about", label: "Haqqımızda" },
  { href: "/kvkk", label: "Məxfilik Siyasəti" },
  { href: "/siparis-sorgulama", label: "Sifariş İzləmə" },
] as const;

const HIDDEN_MENUS = ["2. ÜRÜNE %50 AZ ÖDE", "ANINDA PERDE", "LİSANSLI MARKALAR"];

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [desktopSearch, setDesktopSearch] = useState("");
  const [mobileSearch, setMobileSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [megaSlideDir, setMegaSlideDir] = useState<1 | -1>(1);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastMenuIndexRef = useRef<number | null>(null);

  const VISIBLE_MENUS = TAC_NAV_MENUS.filter((m) => !HIDDEN_MENUS.includes(m.menuName));
  const active = activeMenu != null ? VISIBLE_MENUS[activeMenu] : null;
  const showMega = active && active.columns.length > 0;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 6);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) setMobileSearch("");
  }, [searchOpen]);

  const typewriterActive = desktopSearch === "" && (!searchOpen || mobileSearch === "");
  const searchHint = useTypewriterHint(typewriterActive);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setActiveMenu(null), 120);
  };

  useEffect(() => {
    if (activeMenu === null) lastMenuIndexRef.current = null;
  }, [activeMenu]);

  const openMenu = (idx: number) => {
    cancelClose();
    const prev = lastMenuIndexRef.current;
    if (prev !== null && prev !== idx) {
      setMegaSlideDir(idx > prev ? 1 : -1);
    } else {
      setMegaSlideDir(1);
    }
    lastMenuIndexRef.current = idx;
    setActiveMenu(idx);
  };

  const shellBg = scrolled
    ? "bg-white shadow-[0_1px_0_rgba(0,0,0,0.06),0_12px_40px_-16px_rgba(0,0,0,0.12)]"
    : "bg-white";

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Üst — açık ton, ayırıcı çizgiler */}
      <div className="border-b border-stone-200/90 bg-stone-100/95 text-stone-600 backdrop-blur-sm">
        <div className="container-shop min-h-[24px] py-1">
          <div className="flex items-center justify-center sm:grid sm:grid-cols-3 sm:items-center">
            <nav className="hidden items-center sm:flex" aria-label="Korporativ keçidlər">
              {UTILITY_LINKS.map((l, i) => (
                <span key={l.href} className="inline-flex items-center">
                  {i > 0 && <span className="mx-2 h-3 w-px bg-stone-300" aria-hidden />}
                  <Link
                    href={l.href}
                    className="rounded px-1.5 py-0.5 text-[11px] font-medium tracking-wide text-stone-600 transition-colors hover:bg-white/80 hover:text-[#BF0D3E] sm:text-xs"
                  >
                    {l.label}
                  </Link>
                </span>
              ))}
            </nav>
            <div className="flex justify-center">
              <PromoBanner />
            </div>
            <div className="hidden items-center justify-end sm:flex">
              <Link href="/" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-800 transition-colors hover:text-[#BF0D3E] sm:text-xs">
                Jeyla
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className={`transition-[background,box-shadow] duration-300 ${shellBg}`}>
        <div className="container-shop">
          <div className="relative z-[45] -mx-4 bg-white px-4 md:-mx-6 md:px-6">
            <div
              className={`flex min-w-0 flex-col gap-3 transition-[padding] duration-300 lg:flex-row lg:items-center lg:justify-between lg:gap-6 ${
                scrolled ? "py-2.5" : "py-3.5 md:py-4"
              }`}
            >
              <div className="flex w-full min-w-0 items-center justify-between gap-3 lg:w-auto lg:justify-start">
                <Link href="/" className="group relative shrink-0 leading-none" aria-label="Jeyla — Ana Səhifə">
                  <span className="absolute -inset-2 rounded-2xl bg-white/0 opacity-0 shadow-none transition-all duration-300 group-hover:bg-white/60 group-hover:opacity-100 group-hover:shadow-sm" />
                  <Image
                    src="/logo/jeyla-tekstil.png"
                    alt="Jeyla"
                    width={300}
                    height={120}
                    priority
                    className={`relative w-auto object-contain transition-all duration-300 ${
                      scrolled
                        ? "h-8 sm:h-9 md:h-10"
                        : "h-[47px] sm:h-[51px] md:h-[58px] lg:h-[65px]"
                    }`}
                  />
                </Link>

                <div className="flex items-center gap-1 rounded-full border border-stone-200/90 bg-white/90 p-1 shadow-sm backdrop-blur-sm lg:hidden">
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-stone-100"
                    aria-label="Axtarış"
                  >
                    <Search className="h-[18px] w-[18px]" strokeWidth={2} />
                  </button>
                  <Link
                    href="/auth?redirect=/favori-listem"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-stone-100"
                    aria-label="İstək Siyahısı"
                  >
                    <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </Link>
                  <Link
                    href="/auth"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-stone-100"
                    aria-label="Hesabım"
                  >
                    <User className="h-[17px] w-[17px]" strokeWidth={1.75} />
                  </Link>
                  <CartButton suppressHover={!!showMega} />
                  <div className="border-l border-stone-200 pl-1">
                    <MobileMenu />
                  </div>
                </div>
              </div>

              <div className="hidden min-w-0 flex-1 px-0 lg:block lg:max-w-2xl lg:px-4 xl:max-w-3xl">
                <div className="relative w-full" style={{ maxWidth: TAC_SEARCH.inputWidth }}>
                  <div
                    className="flex flex-row-reverse items-stretch overflow-hidden rounded-full border border-white/25 bg-[#BF0D3E] shadow-sm transition-[box-shadow,border-color] duration-200 focus-within:border-white/50 focus-within:shadow-[0_0_0_3px_rgba(255,255,255,0.35)]"
                    style={{ height: TAC_SEARCH.inputHeight }}
                  >
                    <button
                      type="button"
                      className="flex shrink-0 items-center justify-center border-l border-white/20 px-3.5 text-white"
                      aria-label="Axtar"
                    >
                      <Search className="h-[17px] w-[17px]" strokeWidth={2} />
                    </button>
                    <div className="relative min-w-0 flex-1">
                      <input
                        type="text"
                        value={desktopSearch}
                        onChange={(e) => setDesktopSearch(e.target.value)}
                        className="h-full min-h-0 w-full border-0 bg-transparent py-0 pl-4 pr-2 text-[14px] text-white outline-none caret-white"
                        aria-label="Məhsul axtar"
                      />
                      {desktopSearch === "" && (
                        <span
                          className="pointer-events-none absolute inset-y-0 left-4 right-2 flex items-center truncate text-left text-[14px] text-white/70"
                          aria-hidden
                        >
                          {searchHint}
                          <span className="ml-px inline-block min-h-[1em] w-px shrink-0 animate-pulse bg-white/70" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden items-center gap-0.5 rounded-full border border-white/25 bg-[rgb(191,13,62)] p-1 lg:flex xl:gap-1 xl:p-1.5">
                <Link
                  href="/auth?redirect=/favori-listem"
                  className={`${DESKTOP_ACTION_HIT} ${
                    showMega ? "" : "transition-colors hover:bg-white/15"
                  }`}
                  aria-label="İstək Siyahısı"
                >
                  <Heart className={DESKTOP_ACTION_ICON} strokeWidth={1.75} />
                </Link>
                <Link
                  href="/auth"
                  className={`${DESKTOP_ACTION_HIT} ${
                    showMega ? "" : "transition-colors hover:bg-white/15"
                  }`}
                  aria-label="Hesabım"
                >
                  <User className={DESKTOP_ACTION_ICON} strokeWidth={1.75} />
                </Link>
                <CartButton
                  suppressHover={!!showMega}
                  variant="onBrand"
                  iconClassName={DESKTOP_ACTION_ICON}
                />
              </div>
            </div>
          </div>
        </div>

        <nav
          className="relative z-[44] hidden w-full border-t border-white/20 bg-[rgb(191,13,62)] lg:block"
          onMouseLeave={scheduleClose}
          aria-label="Kateqoriyalar"
        >
          <ul className="relative z-[48] mx-auto flex w-full max-w-[1920px] flex-wrap items-center justify-center gap-0.5 px-2 py-1 md:px-4">
            {VISIBLE_MENUS.map((item, idx) => {
              const isPromo = (item.color || "").toLowerCase() === "#bf0d3e";
              return (
                <li key={item.menuName} className="relative" onMouseEnter={() => openMenu(idx)}>
                  <Link
                    href={item.mainLink}
                    className={`relative inline-block whitespace-nowrap rounded-full px-3.5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors md:text-[13px] ${
                      isPromo
                        ? "text-white after:absolute after:inset-x-2 after:bottom-1 after:h-0.5 after:rounded-full after:bg-white"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {azMenuName(item.menuName)}
                  </Link>
                </li>
              );
            })}
          </ul>

          {showMega && active && (
            <div
              className="absolute left-1/2 top-full z-[60] w-[calc(100%-2rem)] max-w-[min(1920px,100vw-2rem)] -translate-x-1/2 sm:w-[calc(100%-3rem)]"
              onMouseEnter={cancelClose}
            >
              <div className="mt-0 overflow-hidden rounded-b-2xl border border-t-0 border-stone-200 bg-white">
                <div
                  key={activeMenu}
                  className={`mx-auto grid px-5 py-7 motion-reduce:animate-none md:px-10 md:py-9 ${
                    megaSlideDir === 1 ? "animate-mega-enter-right" : "animate-mega-enter-left"
                  }`}
                  style={{
                    gridTemplateColumns: `repeat(${active.columns.length}, minmax(0, 1fr))`,
                    columnGap: 28,
                    rowGap: 10,
                    maxWidth: 1280,
                  }}
                >
                  {active.columns.map((col, ci) => (
                    <div
                      key={ci}
                      className="min-w-0 border-l border-dashed border-stone-200 pl-5 first:border-l-0 first:pl-0"
                    >
                      <ul className="m-0 list-none space-y-0.5 p-0">
                        {col.items.map((it, li) => {
                          const isHeading =
                            it.variant?.includes("Bold") ||
                            it.variant?.includes("700") ||
                            it.variant?.includes("heading");
                          const isAllLink =
                            it.text?.startsWith("Bütün") ||
                            it.text?.startsWith("Tümü") ||
                            it.text?.startsWith("All");
                          return (
                            <li key={`${ci}-${li}-${it.href}`} className="leading-snug">
                              {isHeading ? (
                                <span className="mb-1 block px-1 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
                                  {azLinkText(it.text)}
                                </span>
                              ) : (
                                <Link
                                  href={it.href}
                                  className={`block rounded-full px-2 py-2 text-[14px] transition-colors hover:bg-stone-50 ${
                                    isAllLink ? "text-[13px] font-semibold text-[#BF0D3E]" : "text-stone-800"
                                  } ${it.variant?.includes("semibold") || it.variant?.includes("Semibold") ? "font-semibold" : "font-normal"}`}
                                >
                                  {azLinkText(it.text)}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </nav>
      </div>

      {searchOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-[70] bg-stone-900/50 backdrop-blur-sm"
            aria-label="Axtarışı bağla"
            onClick={() => setSearchOpen(false)}
          />
          <div className="fixed inset-x-0 top-0 z-[80] border-b-4 border-[#BF0D3E] bg-white p-4 pt-[max(1rem,env(safe-area-inset-top))] shadow-xl">
            <div className="container-shop flex items-center gap-3">
              <div className="flex h-12 min-w-0 flex-1 flex-row-reverse items-stretch overflow-hidden rounded-full border border-white/25 bg-[#BF0D3E] shadow-sm">
                <button
                  type="button"
                  className="flex shrink-0 items-center justify-center border-l border-white/20 px-4 text-white"
                  aria-label="Axtar"
                >
                  <Search className="h-5 w-5 shrink-0" strokeWidth={2} />
                </button>
                <div className="relative min-w-0 flex-1">
                  <input
                    autoFocus
                    type="text"
                    value={mobileSearch}
                    onChange={(e) => setMobileSearch(e.target.value)}
                    className="h-full w-full border-0 bg-transparent py-2 pl-4 pr-2 text-base text-white outline-none caret-white"
                    aria-label="Məhsul axtar"
                  />
                  {mobileSearch === "" && (
                    <span
                      className="pointer-events-none absolute inset-y-0 left-4 right-2 flex items-center truncate text-left text-base text-white/70"
                      aria-hidden
                    >
                      {searchHint}
                      <span className="ml-px inline-block min-h-[1em] w-px shrink-0 animate-pulse bg-white/70" />
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition-colors hover:bg-stone-100"
                aria-label="Bağla"
              >
                <X className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
