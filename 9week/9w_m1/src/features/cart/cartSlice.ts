import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import cartItems from '../../constants/cartItems';
import type { CartItems, Lp } from '../../types/cart';

export interface CartState {
    cartItems: CartItems;
    amount: number;
    total: number;
}

const initialState: CartState = {
    cartItems: cartItems,
    amount: cartItems.reduce((acc: number, item: Lp) => acc + item.amount, 0),
    total: cartItems.reduce((acc: number, item: Lp) => acc + item.amount * Number(item.price), 0),
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        increase: (state, action: PayloadAction<{ id: string }>) => {
            const itemId = action.payload.id;
            const item = state.cartItems.find((cartItem: Lp) => cartItem.id === itemId);

            if (item) {
                item.amount += 1;
            }
        },

        decrease: (state, action: PayloadAction<{ id: string }>) => {
            const itemId = action.payload.id;
            const item = state.cartItems.find((cartItem: Lp) => cartItem.id === itemId);

            if (item) {
                item.amount -= 1;
                if (item.amount < 1) {
                    state.cartItems = state.cartItems.filter(
                        (cartItem: Lp) => cartItem.id !== itemId,
                    );
                }
            }
        },

        removeItem: (state, action: PayloadAction<{ id: string }>) => {
            const itemId = action.payload.id;
            state.cartItems = state.cartItems.filter(
                (cartItem: Lp) => cartItem.id !== itemId,
            );
        },

        clearCart: (state) => {
            state.cartItems = [];
            state.amount = 0;
            state.total = 0;
        },

        calculateTotals: (state) => {
            let amount = 0;
            let total = 0;

            state.cartItems.forEach((item: Lp) => {
                amount += item.amount;
                total += item.amount * Number(item.price);
            });

            state.amount = amount;
            state.total = total;
        },
    },
});

export const {
    increase,
    decrease,
    removeItem,
    clearCart,
    calculateTotals,
} = cartSlice.actions;

export default cartSlice.reducer;