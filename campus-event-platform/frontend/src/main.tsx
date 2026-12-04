import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Fonts are bundled with the app (no Google Fonts request), so they work offline too
import "@fontsource-variable/manrope";
import "@fontsource-variable/bricolage-grotesque";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
