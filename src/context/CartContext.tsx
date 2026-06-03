/** @format */

// @refresh reset
import { createContext } from "react";
import type { ReactNode } from "react";
import { useCartState } from "../hooks/useCartState";

export const CartContext = createContext<
  ReturnType<typeof useCartState> | undefined
>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const cartState = useCartState();
  return (
    <CartContext.Provider value={cartState}>{children}</CartContext.Provider>
  );
};
