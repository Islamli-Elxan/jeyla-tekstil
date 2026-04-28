"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { ProductFilters } from "./ProductFilters";
import { SortDropdown } from "./SortDropdown";
import { allColors } from "@/lib/mock-data";
import type { Product, SortOption } from "@/types";

interface CollectionViewProps {
  products: Product[];
}

export function CollectionView({ products }: CollectionViewProps) {
  const [sort, setSort] = useState<SortOption>("newest");

  const sorted = useMemo(() => {
    const list = [...products];
    switch (sort) {
      case "price-asc":
        return list.sort((a, b) => a.price - b.price);
      case "price-desc":
        return list.sort((a, b) => b.price - a.price);
      case "best-selling":
        return list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
      case "newest":
      default:
        return list.sort((a, b) => Number(b.isNew ?? 0) - Number(a.isNew ?? 0));
    }
  }, [products, sort]);

  const availableMaterials = useMemo(
    () => Array.from(new Set(products.map((p) => p.material))).sort(),
    [products]
  );

  const availableSizes = useMemo(
    () =>
      Array.from(
        new Set(products.flatMap((p) => p.sizes.map((s) => s.label)))
      ),
    [products]
  );

  const priceRange = useMemo<[number, number]>(() => {
    const prices = products.map((p) => p.price);
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
  }, [products]);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr] lg:gap-12">
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <ProductFilters
            availableColors={allColors}
            availableMaterials={availableMaterials}
            availableSizes={availableSizes}
            priceRange={priceRange}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between border-b border-cream-200 pb-4">
          <p className="text-sm text-taupe-500">
            {sorted.length} məhsul göstərilir
          </p>
          <SortDropdown value={sort} onChange={setSort} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 3} />
          ))}
        </div>

        {sorted.length === 0 && (
          <div className="flex min-h-[40vh] flex-col items-center justify-center py-16 text-center">
            <p className="font-display text-2xl text-charcoal-950">
              Məhsul tapılmadı
            </p>
            <p className="mt-2 text-sm text-taupe-500">
              Filtrləri dəyişdirin və ya başqa kateqoriyaya baxın.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
