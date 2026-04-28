"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export function CartButton({
  suppressHover,
  variant = "default",
  iconClassName,
}: { suppressHover?: boolean; variant?: "default" | "onBrand"; iconClassName?: string } = {}) {
  const openCart = useCartStore((s) => s.openCart);
  const quantity = useCartStore((s) => s.getTotalQuantity());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onBrand = variant === "onBrand";
  const iconCls =
    iconClassName ?? (onBrand ? "size-[18px] shrink-0 xl:size-5" : "h-5 w-5");
  return (
    <button
      onClick={openCart}
      className={`relative inline-flex items-center justify-center rounded-full ${
        onBrand ? "size-9 text-white xl:size-10" : "h-10 w-10 text-stone-700"
      } ${suppressHover ? "" : onBrand ? "transition-colors hover:bg-white/15" : "transition-colors hover:bg-stone-100"}`}
      aria-label="Səbəti aç"
    >
      <ShoppingBag className={`shrink-0 ${iconCls}`} strokeWidth={2} />
      {mounted && quantity > 0 && (
        <span
          className={`absolute flex items-center justify-center rounded-full px-0.5 font-bold leading-none ${
            onBrand
              ? "-right-0.5 -top-0.5 size-4 text-[9px] bg-white text-[#BF0D3E] xl:-right-1 xl:-top-1 xl:size-[18px] xl:text-[10px]"
              : "-right-1 -top-1 h-[18px] min-w-[18px] bg-[#BF0D3E] px-1 text-[10px] text-white"
          }`}
        >
          {quantity}
        </span>
      )}
    </button>
  );
}
