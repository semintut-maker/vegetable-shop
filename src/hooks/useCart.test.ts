/** @format */

import { describe, test, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCartState } from "./useCartState";
import type { Product } from "../types";

describe("useCartState", () => {
  const product: Product = {
    id: 1,
    name: "Carrot",
    price: 2.5,
    image: "carrot.jpg",
  };

  beforeEach(() => {
    localStorage.clear();
  });

  test("adds product to cart", () => {
    const { result } = renderHook(() => useCartState());
    act(() => {
      result.current.addToCart(product, 3);
    });
    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].quantity).toBe(3);
    expect(result.current.totalItems).toBe(3);
    expect(result.current.totalPrice).toBe(7.5);
  });

  test("increases quantity if product already in cart", () => {
    const { result } = renderHook(() => useCartState());
    act(() => {
      result.current.addToCart(product, 2);
      result.current.addToCart(product, 1);
    });
    expect(result.current.cart[0].quantity).toBe(3);
    expect(result.current.totalItems).toBe(3);
  });

  test("removes item from cart", () => {
    const { result } = renderHook(() => useCartState());
    act(() => {
      result.current.addToCart(product, 2);
      result.current.removeItem(1);
    });
    expect(result.current.cart).toHaveLength(0);
    expect(result.current.totalItems).toBe(0);
  });

  test("updates quantity", () => {
    const { result } = renderHook(() => useCartState());
    act(() => {
      result.current.addToCart(product, 2);
      result.current.updateQuantity(1, 5);
    });
    expect(result.current.cart[0].quantity).toBe(5);
  });
});
