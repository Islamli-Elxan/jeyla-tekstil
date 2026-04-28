"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product, ProductColor, ProductSize } from "@/types";

interface WhatsAppOrderButtonProps {
  product: Product;
  quantity: number;
  color?: ProductColor;
  size?: ProductSize;
}

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "994000000000";

export function WhatsAppOrderButton({
  product,
  quantity,
  color,
  size,
}: WhatsAppOrderButtonProps) {
  const handleClick = () => {
    const siteUrl =
      typeof window !== "undefined" ? window.location.origin : "";
    const productUrl = `${siteUrl}/products/${product.slug}`;

    const lines = [
      "Salam, Jeyla Tekstil saytından sifariş vermək istəyirəm:",
      "",
      `🛍️ Məhsul: ${product.name}`,
      `🔗 Link: ${productUrl}`,
      color ? `🎨 Rəng: ${color.name}` : null,
      size ? `📏 Ölçü: ${size.label}` : null,
      `🔢 Sayı: ${quantity}`,
      `💰 Qiymət: ${product.price * quantity} ${product.currency}`,
      "",
      "Təfərrüatları müzakirə edə bilərikmi?",
    ].filter(Boolean) as string[];

    const message = encodeURIComponent(lines.join("\n"));
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Button
      onClick={handleClick}
      variant="whatsapp"
      size="lg"
      className="w-full"
    >
      <MessageCircle className="h-4 w-4" />
      WhatsApp ilə Sifariş Ver
    </Button>
  );
}
