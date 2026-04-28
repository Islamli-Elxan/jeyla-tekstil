"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";

export function CartPageContent() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.getSubtotal());

  if (items.length === 0) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-6 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-cream-100">
          <ShoppingBag className="h-10 w-10 text-taupe-500" />
        </div>
        <div>
          <h2 className="font-display text-3xl text-charcoal-950">
            Səbətiniz boşdur
          </h2>
          <p className="mt-3 max-w-md text-base text-taupe-500">
            Kolleksiyalarımızı kəşf edin və bəyəndiyiniz məhsulları səbətə əlavə
            edin.
          </p>
        </div>
        <Button asChild size="xl">
          <Link href="/collections/perdeler">
            Kolleksiyalara bax
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    );
  }

  const shippingNote = subtotal >= 300 ? "Pulsuz" : "Checkout-da hesablanır";

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
      <section>
        <div className="flex items-center justify-between border-b border-cream-200 pb-4">
          <p className="heading-eyebrow">Məhsullar ({items.length})</p>
        </div>

        <ul className="divide-y divide-cream-200">
          {items.map((item) => (
            <li key={item.id} className="flex gap-5 py-8">
              <Link
                href={`/products/${item.slug}`}
                className="relative block h-36 w-28 shrink-0 overflow-hidden bg-cream-100"
              >
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                )}
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-display text-lg text-charcoal-950 hover:text-bronze-600 transition-colors"
                  >
                    {item.name}
                  </Link>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-taupe-500">
                    {item.color && <span>Rəng: {item.color.name}</span>}
                    {item.size && <span>Ölçü: {item.size.label}</span>}
                  </div>
                  <p className="mt-3 text-sm font-medium text-espresso-900">
                    {formatPrice(item.price, item.currency)}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center overflow-hidden rounded-full border border-cream-200">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="flex h-10 w-10 items-center justify-center text-espresso-900 hover:bg-cream-100 transition-colors"
                      aria-label="Azalt"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="flex h-10 w-12 items-center justify-center text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="flex h-10 w-10 items-center justify-center text-espresso-900 hover:bg-cream-100 transition-colors"
                      aria-label="Artır"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-5">
                    <span className="font-display text-lg text-charcoal-950">
                      {formatPrice(item.price * item.quantity, item.currency)}
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-taupe-500 hover:text-espresso-900 transition-colors"
                      aria-label="Sil"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <aside className="lg:sticky lg:top-28 h-fit">
        <div className="border border-cream-200 bg-white p-5 sm:p-8">
          <h2 className="font-display text-2xl text-charcoal-950">
            Sifariş xülasəsi
          </h2>
          <Separator className="my-6" />
          <dl className="space-y-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-taupe-500">Ara cəm</dt>
              <dd className="font-medium text-espresso-900">
                {formatPrice(subtotal, items[0].currency)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-taupe-500">Çatdırılma</dt>
              <dd className="font-medium text-espresso-900">{shippingNote}</dd>
            </div>
          </dl>
          <Separator className="my-6" />
          <div className="flex items-center justify-between">
            <span className="heading-eyebrow">Yekun</span>
            <span className="font-display text-3xl text-charcoal-950">
              {formatPrice(subtotal, items[0].currency)}
            </span>
          </div>
          <Button asChild size="lg" className="mt-8 w-full">
            <Link href="/checkout">
              Checkout-a keç
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="mt-2 w-full"
          >
            <Link href="/collections/perdeler">
              Alış-verişə davam et
            </Link>
          </Button>
          <p className="mt-6 text-xs leading-relaxed text-taupe-500">
            300 AZN-dən yuxarı sifarişlərdə Bakı daxili pulsuz çatdırılma. İadə
            14 gün ərzində mümkündür.
          </p>
        </div>
      </aside>
    </div>
  );
}
