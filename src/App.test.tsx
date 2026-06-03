/** @format */

import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import App from "./App";
import { TestWrapper } from "./test/test-utils";

describe("App", () => {
  test("shows loader initially", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise(() => {})),
    );
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    );
    const loader = await screen.findByTestId("loader");
    expect(loader).toBeInTheDocument();
  });

  test("displays products after loading", async () => {
    const mockResponse = {
      ok: true,
      json: async () => [
        { id: 1, name: "Broccoli - 1 kg", price: 120, image: "broccoli.jpg" },
      ],
    };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(mockResponse));

    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    );

    await waitFor(() => {
      expect(screen.getByText("Broccoli")).toBeInTheDocument();
    });
  });
});
