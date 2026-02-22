import { create } from 'zustand';

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  clear: () => void;
  total: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((it) => it.productId === item.productId);
      if (existing) {
        return {
          items: state.items.map((it) =>
            it.productId === item.productId ? { ...it, quantity: it.quantity + 1 } : it
          )
        };
      }
      return { items: [...state.items, { ...item, quantity: 1 }] };
    }),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}));
