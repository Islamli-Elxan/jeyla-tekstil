import { ProductCard } from "./ProductCard";
import type { Product } from "@/types";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section className="section-padding border-t border-cream-200 bg-cream-100/40">
      <div className="container-shop">
        <div className="mb-12 flex flex-col items-start gap-4">
          <p className="heading-eyebrow">Oxşar məhsullar</p>
          <h2 className="font-display text-display-2 text-charcoal-950">
            Uyğun gələ biləcək seçimlər
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
