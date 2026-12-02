import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/padrao.css";
import "./css/novos-estilos.css";
import "./css/bootstrap.css";
import App from "./App.jsx";

try {
  const t = localStorage.getItem("tema") || "claro";
  document.documentElement.dataset.tema = t;
} catch {
  // localStorage indisponível: segue no tema claro
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
