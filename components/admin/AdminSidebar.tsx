"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tags,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Məhsullar", icon: Package },
  { href: "/admin/orders", label: "Sifarişlər", icon: ShoppingCart },
  { href: "/admin/categories", label: "Kateqoriyalar", icon: Tags },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-cream-200 bg-white md:flex">
      <div className="border-b border-cream-200 px-6 py-6">
        <Link
          href="/admin/dashboard"
          className="font-display text-2xl text-charcoal-950"
        >
          Jeyla
        </Link>
        <p className="mt-1 text-[10px] tracking-[0.3em] uppercase text-taupe-500">
          Admin
        </p>
      </div>

      <nav className="flex-1 px-3 py-6">
        <ul className="space-y-1">
          {LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(link.href + "/");
            const Icon = link.icon;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors",
                    active
                      ? "bg-cream-100 text-espresso-900 border-l-2 border-bronze-600"
                      : "text-taupe-500 hover:bg-cream-100 hover:text-espresso-900 border-l-2 border-transparent"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-cream-200 px-3 py-4">
        <Link
          href="/admin/login"
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-taupe-500 hover:bg-cream-100 hover:text-espresso-900 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Çıxış
        </Link>
      </div>
    </aside>
  );
}
