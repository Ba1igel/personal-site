import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { interceptLinkClicks } from "./router";
import "./styles.css";

document.addEventListener("click", interceptLinkClicks);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
