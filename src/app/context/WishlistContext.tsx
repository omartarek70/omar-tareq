"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product } from "@/types";

interface WishCtx {
  items: Product[];
  count: number;
  has: (id: string) => boolean;
  toggle: (p: Product) => void;
  remove: (id: string) => void;
}

const Ctx = createContext<WishCtx | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("wishlist");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {}
  }, []);

  function persist(next: Product[]) {
    setItems(next);
    try { localStorage.setItem("wishlist", JSON.stringify(next)); } catch {}
  }

  const has = (id: string) => items.some(i => i._id === id);

  function toggle(p: Product) {
    persist(has(p._id) ? items.filter(i => i._id !== p._id) : [p, ...items]);
  }

  function remove(id: string) {
    persist(items.filter(i => i._id !== id));
  }

  return <Ctx.Provider value={{ items, count: items.length, has, toggle, remove }}>{children}</Ctx.Provider>;
}

export function useWishlist() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useWishlist outside provider");
  return c;
}
