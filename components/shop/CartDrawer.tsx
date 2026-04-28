"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.getSubtotal());

  return (
    <Sheet open={isOpen} onOpenChange={(o) => (o ? null : closeCart())}>
      <SheetContent className="flex w-full flex-col sm:max-w-md p-0">
        <SheetHeader className="px-6 pt-6 pb-4">
          <SheetTitle className="font-display text-2xl">
            Səbətiniz ({items.length})
          </SheetTitle>
        </SheetHeader>
        <Separator />

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-cream-100">
              <ShoppingBag className="h-8 w-8 text-taupe-500" />
            </div>
            <div>
              <p className="font-display text-xl text-charcoal-950">
                Səbətiniz boşdur
              </p>
              <p className="mt-2 text-sm text-taupe-500">
                Kolleksiyalarımıza baxın və bəyəndiyinizi əlavə edin.
              </p>
            </div>
            <Button asChild onClick={closeCart} size="lg">
              <Link href="/collections/perdeler">Kolleksiyaları kəşf et</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="flex flex-col divide-y divide-cream-200">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-5">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="relative block h-24 w-20 shrink-0 overflow-hidden bg-cream-100"
                    >
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeCart}
                          className="font-display text-sm text-charcoal-950 hover:text-bronze-600 transition-colors"
                        >
                          {item.name}
                        </Link>
                        <div className="mt-1 flex flex-wrap gap-x-3 text-xs text-taupe-500">
                          {item.color && <span>Rəng: {item.color.name}</span>}
                          {item.size && <span>Ölçü: {item.size.label}</span>}
                        </div>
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
                          <span className="flex h-10 w-10 items-center justify-center text-sm font-medium">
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
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-espresso-900">
                            {formatPrice(item.price * item.quantity, item.currency)}
                          </span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-taupe-500 hover:text-espresso-900 transition-colors"
                            aria-label="Sil"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-cream-200 px-6 py-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-taupe-500">Ara cəm</span>
                <span className="font-display text-xl text-charcoal-950">
                  {formatPrice(subtotal, items[0]?.currency ?? "AZN")}
                </span>
              </div>
              <p className="text-xs text-taupe-500">
                Çatdırılma checkout mərhələsində hesablanır.
              </p>
              <div className="flex flex-col gap-2">
                <Button asChild size="lg" onClick={closeCart} className="w-full">
                  <Link href="/checkout">Sifarişi Tamamla</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  onClick={closeCart}
                  className="w-full"
                >
                  <Link href="/cart">Səbətə Get</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
