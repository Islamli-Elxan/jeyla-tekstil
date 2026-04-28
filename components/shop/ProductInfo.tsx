"use client";

import { useState } from "react";
import { Truck, RotateCcw, Shield, ShoppingBag, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ColorSelector, SizeSelector } from "./VariantSelector";
import { QuantitySelector } from "./QuantitySelector";
import { WhatsAppOrderButton } from "./WhatsAppOrderButton";
import { ProductTabs } from "./ProductTabs";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductInfo({ product }: { product: Product }) {
  const [colorId, setColorId] = useState(product.colors[0]?.id);
  const [sizeId, setSizeId] = useState(product.sizes[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const selectedColor = product.colors.find((c) => c.id === colorId);
  const selectedSize = product.sizes.find((s) => s.id === sizeId);
  const onSale = product.oldPrice && product.oldPrice > product.price;
  const inStock = product.stock > 0;

  const handleAddToCart = () => {
    addItem({
      product,
      quantity,
      color: selectedColor,
      size: selectedSize,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {product.isNew && <Badge variant="default">Yeni</Badge>}
          {onSale && <Badge variant="sale">Endirim</Badge>}
          {!inStock && <Badge variant="muted">Stokda yoxdur</Badge>}
        </div>

        <h1 className="mt-4 font-display text-2xl leading-tight text-charcoal-950 sm:text-3xl md:text-[44px]">
          {product.name}
        </h1>

        <div className="mt-5 flex items-baseline gap-3">
          <span className="font-display text-3xl text-bronze-600">
            {formatPrice(product.price, product.currency)}
          </span>
          {onSale && (
            <span className="text-lg text-taupe-500 line-through">
              {formatPrice(product.oldPrice!, product.currency)}
            </span>
          )}
        </div>

        <p className="mt-6 font-serif text-lg leading-relaxed text-espresso-900/80">
          {product.shortDescription}
        </p>
      </div>

      {product.colors.length > 0 && (
        <ColorSelector
          colors={product.colors}
          value={colorId}
          onChange={setColorId}
        />
      )}

      {product.sizes.length > 0 && (
        <SizeSelector
          sizes={product.sizes}
          value={sizeId}
          onChange={setSizeId}
        />
      )}

      <div>
        <span className="heading-eyebrow">Sayı</span>
        <div className="mt-3">
          <QuantitySelector
            value={quantity}
            onChange={setQuantity}
            max={product.stock || 10}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button
          onClick={handleAddToCart}
          size="lg"
          disabled={!inStock}
          className="w-full"
        >
          {added ? (
            <>
              <Check className="h-4 w-4" />
              Səbətə əlavə edildi
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" />
              Səbətə Əlavə Et
            </>
          )}
        </Button>
        <WhatsAppOrderButton
          product={product}
          quantity={quantity}
          color={selectedColor}
          size={selectedSize}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-cream-200 pt-6 sm:grid-cols-3">
        <InfoBlock
          icon={<Truck className="h-4 w-4" />}
          title="24 saatda göndərilir"
          desc="Bakı və ətraf"
        />
        <InfoBlock
          icon={<RotateCcw className="h-4 w-4" />}
          title="14 gün iadə"
          desc="Rahatlıqla dəyişdir"
        />
        <InfoBlock
          icon={<Shield className="h-4 w-4" />}
          title="Premium keyfiyyət"
          desc="Təbii materiallar"
        />
      </div>

      <div className="border-t border-cream-200 pt-10">
        <ProductTabs product={product} />
      </div>

      <div className="prose prose-sm max-w-none border-t border-cream-200 pt-10">
        <p className="font-serif text-base leading-relaxed text-espresso-900/80">
          {product.description}
        </p>
      </div>
    </div>
  );
}

function InfoBlock({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-cream-100 text-bronze-600">
        {icon}
      </span>
      <div>
        <p className="text-xs font-medium tracking-wide text-espresso-900">
          {title}
        </p>
        <p className="text-xs text-taupe-500 mt-0.5">{desc}</p>
      </div>
    </div>
  );
}
