/** @format */

import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductCard } from "./ProductCard";
import { TestWrapper } from "../../test/test-utils";
import type { Product } from "../../types";

describe("ProductCard", () => {
  const product: Product = {
    id: 1,
    name: "Broccoli - 1 kg",
    price: 120,
    image: "broccoli.jpg",
  };
  const mockAddToCart = vi.fn();

  const renderWithWrapper = (ui: React.ReactElement) =>
    render(<TestWrapper>{ui}</TestWrapper>);

  test("renders product info", () => {
    renderWithWrapper(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
      />,
    );
    expect(screen.getByText("Broccoli")).toBeInTheDocument();
    expect(screen.getByText("1 kg")).toBeInTheDocument();
    expect(screen.getByText("$120")).toBeInTheDocument();
  });

  test("increments quantity", async () => {
    renderWithWrapper(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
      />,
    );
    const plusButton = screen.getByRole("button", { name: /increase/i });
    await userEvent.click(plusButton);
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  test("decrements quantity", async () => {
    renderWithWrapper(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
      />,
    );
    const minusButton = screen.getByRole("button", { name: /decrease/i });
    await userEvent.click(minusButton);
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  test("calls onAddToCart with correct quantity", async () => {
    renderWithWrapper(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
      />,
    );
    const addButton = screen.getByRole("button", { name: /add to cart/i });
    await userEvent.click(addButton);
    expect(mockAddToCart).toHaveBeenCalledWith(product, 1);
  });
});
