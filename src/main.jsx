import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CalculadoraGorjeta from "./CalculadoraGorjeta";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CalculadoraGorjeta />
  </StrictMode>
);