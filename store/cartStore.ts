"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product, ProductColor, ProductSize } from "@/types";

interface AddToCartPayload {
  product: Product;
  quantity?: number;
  color?: ProductColor;
  size?: ProductSize;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (payload: AddToCartPayload) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  getSubtotal: () => number;
  getTotalQuantity: () => number;
}

function makeItemId(productId: string, colorId?: string, sizeId?: string) {
  return `${productId}::${colorId ?? "-"}::${sizeId ?? "-"}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: ({ product, quantity = 1, color, size }) => {
        const id = makeItemId(product.id, color?.id, size?.id);
        const existing = get().items.find((i) => i.id === id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === id ? { ...i, quantity: i.quantity + quantity } : i
            ),
            isOpen: true,
          });
          return;
        }
        const newItem: CartItem = {
          id,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0]?.url ?? "",
          price: product.price,
          currency: product.currency,
          quantity,
          color,
          size,
        };
        set({ items: [...get().items, newItem], isOpen: true });
      },

      removeItem: (itemId) =>
        set({ items: get().items.filter((i) => i.id !== itemId) }),

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((i) => i.id !== itemId) });
          return;
        }
        set({
          items: get().items.map((i) =>
            i.id === itemId ? { ...i, quantity } : i
          ),
        });
      },

      clear: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),

      getSubtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      getTotalQuantity: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: "jeyla-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
