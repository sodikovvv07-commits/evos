


import { create } from 'zustand';

export const useStore = create((set) => ({
    // --- Savat holati ---
    cart: [],
    isCartOpen: false, 
    setIsCartOpen: (val) => set({ isCartOpen: val }),

    // --- Savat mantig'i ---
    addToCart: (product) => set((state) => {
        const existing = state.cart.find((item) => item.id === product.id);
        if (existing) {
            return {
                cart: state.cart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                ),
            };
        }
        return { cart: [...state.cart, { ...product, quantity: 1 }] };
    }),

    removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter((item) => item.id !== id)
    })),

    updateQuantity: (id, amount) => set((state) => ({
        cart: state.cart.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
        )
    })),

    isLogin: false,
    setIsLogin: (val) => set({ isLogin: val }),
}));