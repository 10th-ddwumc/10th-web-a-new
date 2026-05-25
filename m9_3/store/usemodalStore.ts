import { create } from 'zustand';
import { useCartStore } from './useCartStore';

interface ModalStore {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  confirmClear: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  isOpen: false,
  openModal: () => set({ isOpen: true }),
  closeModal: () => set({ isOpen: false }),
  confirmClear: () => {
    useCartStore.getState().clearCart();
    set({ isOpen: false });
  },
}));