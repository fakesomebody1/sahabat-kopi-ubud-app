import { create } from 'zustand';
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}
interface CartState {
  items: CartItem[];
  orderType: 'dine-in' | 'pickup';
  tableNumber: string;
  eta: string;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  setOrderType: (type: 'dine-in' | 'pickup') => void;
  setTableNumber: (num: string) => void;
  setEta: (time: string) => void;
  clearCart: () => void;
}
export const useCartStore = create<CartState>((set) => ({
  items: [],
  orderType: 'pickup',
  tableNumber: '',
  eta: '',
  addItem: (newItem) => set((state) => {
    const existing = state.items.find(i => i.id === newItem.id);
    if (existing) {
      return {
        items: state.items.map(i => 
          i.id === newItem.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      };
    }
    return { items: [...state.items, { ...newItem, quantity: 1 }] };
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(i => i.id !== id)
  })),
  updateQuantity: (id, delta) => set((state) => ({
    items: state.items.map(i => 
      i.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
    ).filter(i => i.quantity > 0)
  })),
  setOrderType: (orderType) => set({ orderType }),
  setTableNumber: (tableNumber) => set({ tableNumber }),
  setEta: (eta) => set({ eta }),
  clearCart: () => set({ items: [], tableNumber: '', eta: '' }),
}));