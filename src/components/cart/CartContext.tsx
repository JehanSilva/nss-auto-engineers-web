'use client';

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';
import { partSlug, type SparePart } from '@/services/spareParts';

export interface CartItem {
  id: string;
  name: string;
  part_number: string;
  image: string;
  slug: string;
  outOfStock: boolean;
  qty: number;
}

interface CartValue {
  items: CartItem[];
  count: number;
  /** False until the saved cart has been read from the browser */
  ready: boolean;
  add: (part: SparePart, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const STORAGE_KEY = 'nss-cart';
const MAX_QTY = 99;

const CartContext = createContext<CartValue | null>(null);

// The cart lives in localStorage; this tiny store lets React subscribe to it
// (and keeps other open tabs in sync through the "storage" event).
const EMPTY: CartItem[] = [];
let cache: CartItem[] | null = null;
const listeners = new Set<() => void>();

function readStorage(): CartItem[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : EMPTY;
  } catch {
    return EMPTY; // storage blocked or corrupt: start empty
  }
}

function getSnapshot(): CartItem[] {
  if (cache === null) cache = readStorage();
  return cache;
}

function write(next: CartItem[]) {
  cache = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage unavailable: cart lasts for this visit only
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    cache = readStorage();
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

const noopSubscribe = () => () => {};

export function CartProvider({ children }: { children: React.ReactNode }) {
  // Server render and hydration see an empty cart; the saved cart appears right after
  const items = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const update = useCallback((fn: (prev: CartItem[]) => CartItem[]) => write(fn(getSnapshot())), []);

  const add = useCallback(
    (part: SparePart, qty = 1) =>
      update((prev) => {
        const existing = prev.find((i) => i.id === part.id);
        if (existing) {
          return prev.map((i) => (i.id === part.id ? { ...i, qty: Math.min(i.qty + qty, MAX_QTY) } : i));
        }
        return [
          ...prev,
          {
            id: part.id,
            name: part.name,
            part_number: part.part_number,
            image: part.image,
            slug: partSlug(part),
            outOfStock: part.stock_quantity < 1,
            qty,
          },
        ];
      }),
    [update]
  );

  const setQty = useCallback(
    (id: string, qty: number) =>
      update((prev) =>
        qty < 1 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, MAX_QTY) } : i))
      ),
    [update]
  );

  const remove = useCallback((id: string) => update((prev) => prev.filter((i) => i.id !== id)), [update]);
  const clear = useCallback(() => update(() => []), [update]);

  const value = useMemo(
    () => ({ items, count: items.reduce((n, i) => n + i.qty, 0), ready, add, setQty, remove, clear }),
    [items, ready, add, setQty, remove, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
