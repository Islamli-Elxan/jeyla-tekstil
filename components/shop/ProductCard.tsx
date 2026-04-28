"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [primary, secondary] = product.images;
  const onSale = product.oldPrice && product.oldPrice > product.price;
  const [wished, setWished] = useState(false);

  return (
    <div className="group block">
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100" style={{ aspectRatio: "3/4", borderRadius: "8px" }}>
        <Link href={`/products/${product.slug}`} className="block h-full">
          {primary && (
            <Image
              src={primary.url}
              alt={primary.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              priority={priority}
              className={`object-cover transition-all duration-500 ${
                secondary ? "group-hover:opacity-0 group-hover:scale-105" : "group-hover:scale-105"
              }`}
              style={{ transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)" }}
            />
          )}
          {secondary && (
            <Image
              src={secondary.url}
              alt={secondary.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-all duration-500 opacity-0 group-hover:opacity-100 group-hover:scale-105"
              style={{ transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)" }}
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span style={{ background: "#212121", color: "#fff", fontSize: "11px", fontWeight: 700, letterSpacing: "0.05em", padding: "3px 8px", textTransform: "uppercase" }}>
              Yeni
            </span>
          )}
          {onSale && (
            <span style={{ background: "#BF0D3E", color: "#fff", fontSize: "11px", fontWeight: 700, letterSpacing: "0.05em", padding: "3px 8px", textTransform: "uppercase" }}>
              Endirim
            </span>
          )}
        </div>

        {/* Wishlist — mobilda həmişə görünür, desktopda hover ilə */}
        <button
          onClick={() => setWished((w) => !w)}
          className="absolute bottom-3 right-3 z-10 flex h-10 w-10 items-center justify-center bg-white rounded-full shadow-md opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
          aria-label="Sevimlilərə əlavə et"
        >
          <Heart
            className="h-4 w-4 transition-colors"
            style={{ color: wished ? "#BF0D3E" : "#616161", fill: wished ? "#BF0D3E" : "none" }}
          />
        </button>

        {/* Promo ribbon on sale */}
        {onSale && (
          <div
            style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(191,13,62,0.88)", color: "#fff", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.05em", textAlign: "center", padding: "6px", textTransform: "uppercase", opacity: 0, transition: "opacity 0.2s ease" }}
            className="group-hover:opacity-100"
          >
            Səbətdə %25 Az Öde
          </div>
        )}
      </div>

      {/* Info */}
      <Link href={`/products/${product.slug}`} className="block mt-3 space-y-2">
        <h3
          style={{ fontFamily: "var(--font-league-spartan), sans-serif", fontSize: "14px", fontWeight: 500, color: "rgba(0,0,0,0.87)", lineHeight: 1.4 }}
          className="group-hover:text-[#BF0D3E] transition-colors"
        >
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2.5">
          <span style={{ fontSize: "16px", fontWeight: onSale ? 700 : 600, color: onSale ? "#BF0D3E" : "#000" }}>
            {formatPrice(product.price, product.currency)}
          </span>
          {onSale && (
            <span style={{ fontSize: "14px", color: "rgba(0,0,0,0.45)", textDecoration: "line-through" }}>
              {formatPrice(product.oldPrice!, product.currency)}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
