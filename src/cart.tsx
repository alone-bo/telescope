import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getProduct, type Product } from "./data";

export const FREE_SHIPPING_THRESHOLD = 200;
export const TAX_RATE = 0.075;
const STORAGE_KEY = "xinvyu-cart-v1";

export type CartLine = {
  slug: string;
  quantity: number;
};

export type DetailedCartLine = {
  product: Product;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

type CartContextValue = {
  lines: CartLine[];
  detailedLines: DetailedCartLine[];
  count: number;
  subtotal: number;
  addItem: (slug: string, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export const priceValue = (price: string) =>
  Number(price.replace(/[^0-9.]/g, "")) || 0;

export const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);

export const shippingCostFor = (subtotal: number) =>
  subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 18;

const normalize = (value: unknown): CartLine[] => {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (item): item is CartLine =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as CartLine).slug === "string" &&
        Number.isFinite((item as CartLine).quantity)
    )
    .map((item) => ({
      slug: item.slug,
      quantity: Math.min(99, Math.max(1, Math.round(item.quantity))),
    }))
    .filter((item) => Boolean(getProduct(item.slug)));
};

const readCart = (): CartLine[] => {
  try {
    return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    return [];
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(readCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be unavailable in private browsing; the cart still works in memory.
    }
  }, [lines]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      try {
        setLines(normalize(JSON.parse(event.newValue ?? "[]")));
      } catch {
        setLines([]);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addItem = useCallback((slug: string, quantity = 1) => {
    if (!getProduct(slug)) return;
    const safeQuantity = Math.min(99, Math.max(1, Math.round(quantity)));
    setLines((current) => {
      const existing = current.find((line) => line.slug === slug);
      if (existing) {
        return current.map((line) =>
          line.slug === slug
            ? { ...line, quantity: Math.min(99, line.quantity + safeQuantity) }
            : line
        );
      }
      return [...current, { slug, quantity: safeQuantity }];
    });
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setLines((current) => {
      if (quantity <= 0) return current.filter((line) => line.slug !== slug);
      const safeQuantity = Math.min(99, Math.max(1, Math.round(quantity)));
      if (current.some((line) => line.slug === slug)) {
        return current.map((line) =>
          line.slug === slug ? { ...line, quantity: safeQuantity } : line
        );
      }
      return getProduct(slug) ? [...current, { slug, quantity: safeQuantity }] : current;
    });
  }, []);

  const removeItem = useCallback((slug: string) => {
    setLines((current) => current.filter((line) => line.slug !== slug));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const detailedLines = useMemo(
    () =>
      lines.flatMap((line) => {
        const product = getProduct(line.slug);
        if (!product) return [];
        const unitPrice = priceValue(product.price);
        return [
          {
            product,
            quantity: line.quantity,
            unitPrice,
            lineTotal: unitPrice * line.quantity,
          },
        ];
      }),
    [lines]
  );

  const count = useMemo(
    () => lines.reduce((total, line) => total + line.quantity, 0),
    [lines]
  );
  const subtotal = useMemo(
    () => detailedLines.reduce((total, line) => total + line.lineTotal, 0),
    [detailedLines]
  );

  const value = useMemo(
    () => ({
      lines,
      detailedLines,
      count,
      subtotal,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    }),
    [lines, detailedLines, count, subtotal, addItem, setQuantity, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside a CartProvider");
  return context;
}
