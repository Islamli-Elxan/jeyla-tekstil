"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { TAC_NAV_MENUS } from "@/lib/tacNavigation.generated";

const HIDDEN = ["2. ÜRÜNE %50 AZ ÖDE", "ANINDA PERDE", "LİSANSLI MARKALAR"];
const VISIBLE_MENUS = TAC_NAV_MENUS.filter((m) => !HIDDEN.includes(m.menuName));
import { azLinkText, azMenuName } from "@/lib/trToAz";

export function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-black lg:hidden"
          aria-label="Menyu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[88%] max-w-sm overflow-y-auto border-r border-gray-200 bg-white p-0">
        <SheetHeader className="border-b border-gray-100 px-5 py-4 text-left">
          <SheetTitle className="text-[18px] font-semibold uppercase tracking-wide text-black">
            Menyu
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col px-4 py-3">
          {VISIBLE_MENUS.map((menu) => {
            const flat = menu.columns.flatMap((c) => c.items);
            if (flat.length === 0) {
              return (
                <SheetClose asChild key={menu.menuName}>
                  <Link
                    href={menu.mainLink}
                    className={`block border-b border-gray-100 py-3 text-[14px] font-medium uppercase text-[#212121] ${
                      (menu.color || "").toLowerCase() === "#bf0d3e" ? "!text-[#BF0D3E]" : ""
                    }`}
                  >
                    {azMenuName(menu.menuName)}
                  </Link>
                </SheetClose>
              );
            }
            return (
              <details key={menu.menuName} className="group border-b border-gray-100">
                <summary className="cursor-pointer list-none py-3 text-[14px] font-medium uppercase text-[#212121] marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-2">
                    {azMenuName(menu.menuName)}
                    <span className="text-xs text-gray-400 group-open:rotate-180">▼</span>
                  </span>
                </summary>
                <ul className="mb-3 ml-1 space-y-1 border-l border-gray-100 pl-3">
                  <li>
                    <SheetClose asChild>
                      <Link href={menu.mainLink} className="block py-1 text-[13px] font-semibold text-[#BF0D3E]">
                        Kolleksiyaya keç →
                      </Link>
                    </SheetClose>
                  </li>
                  {flat.map((it) => (
                    <li key={`${menu.menuName}-${it.href}-${it.text}`}>
                      <SheetClose asChild>
                        <Link
                          href={it.href}
                          className="block py-1 text-[14px] leading-snug"
                          style={{ color: it.color }}
                        >
                          {azLinkText(it.text)}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
