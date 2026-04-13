"use client";

import { createContext, useContext, useEffect, useReducer, useCallback } from "react";
import type { Product } from "./products";

export type CartItem = {
  product: Product;
  quantity: number;
  size: string;
  flavor: string;
};

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: "ADD"; item: CartItem }
  | { type: "REMOVE"; productId: string; size: string; flavor: string }
  | { type: "UPDATE_QTY"; productId: string; size: string; flavor: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE":
      return { items: action.items };

    case "ADD": {
      const existing = state.items.findIndex(
        (i) =>
          i.product.id === action.item.product.id &&
          i.size === action.item.size &&
          i.flavor === action.item.flavor
      );
      if (existing >= 0) {
        const items = [...state.items];
        items[existing] = {
          ...items[existing],
          quantity: items[existing].quantity + action.item.quantity,
        };
        return { items };
      }
      return { items: [...state.items, action.item] };
    }

    case "REMOVE":
      return {
        items: state.items.filter(
          (i) =>
            !(
              i.product.id === action.productId &&
              i.size === action.size &&
              i.flavor === action.flavor
            )
        ),
      };

    case "UPDATE_QTY": {
      if (action.quantity <= 0) {
        return {
          items: state.items.filter(
            (i) =>
              !(
                i.product.id === action.productId &&
                i.size === action.size &&
                i.flavor === action.flavor
              )
          ),
        };
      }
      return {
        items: state.items.map((i) =>
          i.product.id === action.productId &&
          i.size === action.size &&
          i.flavor === action.flavor
            ? { ...i, quantity: action.quantity }
            : i
        ),
      };
    }

    case "CLEAR":
      return { items: [] };

    default:
      return state;
  }
}

type CartContextType = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addItem: (product: Product, size: string, flavor: string, quantity?: number) => void;
  removeItem: (productId: string, size: string, flavor: string) => void;
  updateQty: (productId: string, size: string, flavor: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("nm-cart");
      if (stored) {
        dispatch({ type: "HYDRATE", items: JSON.parse(stored) });
      }
    } catch {}
  }, []);

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem("nm-cart", JSON.stringify(state.items));
  }, [state.items]);

  const addItem = useCallback(
    (product: Product, size: string, flavor: string, quantity = 1) => {
      dispatch({ type: "ADD", item: { product, size, flavor, quantity } });
    },
    []
  );

  const removeItem = useCallback(
    (productId: string, size: string, flavor: string) => {
      dispatch({ type: "REMOVE", productId, size, flavor });
    },
    []
  );

  const updateQty = useCallback(
    (productId: string, size: string, flavor: string, quantity: number) => {
      dispatch({ type: "UPDATE_QTY", productId, size, flavor, quantity });
    },
    []
  );

  const clear = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ items: state.items, totalItems, subtotal, addItem, removeItem, updateQty, clear }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
