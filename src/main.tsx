/** @format */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { CartProvider } from "./context/CartContext";
import type { MantineThemeOverride } from "@mantine/core";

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

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MantineProvider theme={theme}>
      <CartProvider>
        <App />
      </CartProvider>
    </MantineProvider>
  </React.StrictMode>,
);
