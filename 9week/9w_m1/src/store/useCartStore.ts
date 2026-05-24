import { create } from 'zustand';
import cartItems from '../constants/cartItems';
import type { CartItems, Lp } from '../types/cart';

interface CartState {
    cartItems: CartItems;
    amount: number;
    total: number;
    isOpen: boolean;
    increase: (payload: { id: string }) => void;
    decrease: (payload: { id: string }) => void;
    removeItem: (payload: { id: string }) => void;
    clearCart: () => void;
    calculateTotals: () => void;
    openModal: () => void;
    closeModal: () => void;
}

const useCartStore = create<CartState>((set) => ({
    cartItems: cartItems,
    amount: cartItems.reduce((acc: number, item: Lp) => acc + item.amount, 0),
    total: cartItems.reduce((acc: number, item: Lp) => acc + item.amount * Number(item.price), 0),
    isOpen: false,

    increase: (payload) =>
        set((state) => ({
            cartItems: state.cartItems.map((item) =>
                item.id === payload.id ? { ...item, amount: item.amount + 1 } : item
            ),
        })),

    decrease: (payload) =>
        set((state) => {
            const item = state.cartItems.find((i) => i.id === payload.id);
            if (item && item.amount > 1) {
                return {
                    cartItems: state.cartItems.map((i) =>
                        i.id === payload.id ? { ...i, amount: i.amount - 1 } : i
                    ),
                };
            }
            return {
                cartItems: state.cartItems.filter((i) => i.id !== payload.id),
            };
        }),

    removeItem: (payload) =>
        set((state) => ({
            cartItems: state.cartItems.filter((item) => item.id !== payload.id),
        })),

    clearCart: () =>
        set(() => ({
            cartItems: [],
            amount: 0,
            total: 0,
        })),

    calculateTotals: () =>
        set((state) => {
            let amount = 0;
            let total = 0;
            state.cartItems.forEach((item) => {
                amount += item.amount;
                total += item.amount * Number(item.price);
            });
            return { amount, total };
        }),

    openModal: () => set({ isOpen: true }),
    closeModal: () => set({ isOpen: false }),
}));

export default useCartStore;
