/** @format */

import React from "react";
import { MantineProvider } from "@mantine/core";
import type { MantineThemeOverride } from "@mantine/core";
import { CartProvider } from "../context/CartContext";

const theme: MantineThemeOverride = {
  colors: {
    brand: [
      "#eafeee",
      "#dbf2e0",
      "#b1e2c0",
      "#94d0a1",
      "#74c286",
      "#5fb974",
      "#54b46a",
      "#439e58",
      "#388d4d",
      "#2a7a3f",
    ],
  },
  primaryColor: "brand",
  primaryShade: 6,
};

export const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <MantineProvider theme={theme}>
      <CartProvider>{children}</CartProvider>
    </MantineProvider>
  );
};
