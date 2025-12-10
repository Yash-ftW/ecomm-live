import { Product, ProductWithCount } from "@/types/product";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartStore = {
  cartItems: Product[];
  addCartItems: (product: ProductWithCount) => void;
  removeAllCartItem: (id: number) => void;
  reduceCartItem: (id: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cartItems: [],
      addCartItems: (product: ProductWithCount) =>
        set((state) => {
          const existingItem = state.cartItems.find(
            (item) => item.id === product.id
          );

          if (existingItem) {
            return {
              cartItems: state.cartItems.map((cartItem) =>
                cartItem.id === product.id
                  ? {
                      ...cartItem,
                      quantity: cartItem.quantity ? cartItem.quantity + 1 : 1,
                    }
                  : cartItem
              ),
            };
          }
          return {
            cartItems: [...state.cartItems, { ...product, quantity: 1 }],
          };
        }),

      reduceCartItem: (id: number) =>
        set((state) => {
          return {
            cartItems: state.cartItems.map((cartItem) =>
              cartItem.id === id
                ? {
                    ...cartItem,
                    quantity: cartItem.quantity ? cartItem.quantity - 1 : 1,
                  }
                : cartItem
            ),
          };
        }),

      removeAllCartItem: (id: number) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== id),
        }));
      },
      clearCart: () => {
        set(() => ({
          cartItems: [],
        }));
      },
    }),
    {
      name: "cart",
    }
  )
);
