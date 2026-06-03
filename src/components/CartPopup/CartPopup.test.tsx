/** @format */

import { describe, test, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { CartPopup } from "./CartPopup";
import { TestWrapper } from "../../test/test-utils";

describe("CartPopup", () => {
  const onClose = vi.fn();

  beforeEach(() => {
    onClose.mockClear();
    localStorage.clear();
  });

  test("shows empty cart message", () => {
    render(
      <TestWrapper>
        <CartPopup
          opened={true}
          onClose={onClose}
        />
      </TestWrapper>,
    );
    expect(screen.getByText(/Cart is empty/i)).toBeInTheDocument();
  });

  test("displays cart items", () => {
    const cart = [
      { id: 1, name: "Carrot", price: 2.5, image: "carrot.jpg", quantity: 2 },
    ];
    localStorage.setItem("cart", JSON.stringify(cart));
    render(
      <TestWrapper>
        <CartPopup
          opened={true}
          onClose={onClose}
        />
      </TestWrapper>,
    );
    expect(screen.getByText("Carrot")).toBeInTheDocument();
    expect(screen.getByDisplayValue("2")).toBeInTheDocument();
    expect(screen.getByText("$5.00")).toBeInTheDocument();
  });
});
