import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import CartProvider from "./context/providers/CartProvider.jsx";
import ProductProvider from "./context/providers/ProductProvider.jsx";
import RouteProvider from "./context/providers/RouteProvider.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouteProvider>
      <ProductProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </ProductProvider>
    </RouteProvider>
  </StrictMode>,
);
