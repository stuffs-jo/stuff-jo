import React, { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/i18n";

export type CartItem = { product: Product; qty: number };

type CartCtx = {
  items: CartItem[];
  add: (p: Product) => void;
  remove: (name: string) => void;
  setQty: (name: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const CartContext = createContext<CartCtx | null>(null);

const STORAGE_KEY = "stuffjo-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const add = (p: Product) =>
    setItems((prev) => {
      const found = prev.find((i) => i.product.name === p.name);
      if (found) {
        return prev.map((i) => (i.product.name === p.name ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { product: p, qty: 1 }];
    });

  const remove = (name: string) => setItems((prev) => prev.filter((i) => i.product.name !== name));

  const setQty = (name: string, qty: number) =>
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.product.name !== name)
        : prev.map((i) => (i.product.name === name ? { ...i, qty } : i)),
    );

  const clear = () => setItems([]);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        add,
        remove,
        setQty,
        clear,
        count,
        total,
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

const WHATSAPP_NUMBER = "962798542135";

export function buildWhatsappUrl(
  items: CartItem[],
  total: number,
  lang: "en" | "ar",
  labels: { intro: string; total: string; currency: string },
) {
  const lines = items.map((i) => {
    const name = i.product.name;
    return `- ${name} x${i.qty} = ${i.qty * i.product.price} ${labels.currency}`;
  });
  const msg = `${labels.intro}\n\n${lines.join("\n")}\n\n${labels.total}: ${total} ${labels.currency}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
