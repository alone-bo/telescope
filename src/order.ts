export type OrderItem = {
  slug: string;
  name: string;
  image: string;
  pos?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type OrderRecord = {
  number: string;
  placedAt: string;
  email: string;
  name: string;
  address: string;
  shippingLabel: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
};

export const ORDER_STORAGE_KEY = "xinvyu-last-order";

export const makeOrderNumber = () =>
  `XV-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`;

export const saveLastOrder = (order: OrderRecord) => {
  try {
    sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
  } catch {
    // The confirmation page falls back to an empty state if storage is unavailable.
  }
};

export const readLastOrder = (): OrderRecord | null => {
  try {
    const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OrderRecord;
    return parsed && Array.isArray(parsed.items) && parsed.number ? parsed : null;
  } catch {
    return null;
  }
};
