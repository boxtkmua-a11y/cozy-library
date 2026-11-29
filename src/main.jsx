import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { getTheme } from "./services/storage";

import "./index.css";
import App from "./App.jsx";
import "./styles/led.css";

// Применяем сохранённую тему до первой отрисовки, чтобы не было мигания
document.documentElement.dataset.theme = getTheme();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
