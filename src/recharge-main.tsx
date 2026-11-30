import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Recharge from "./Recharge";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Recharge />
  </StrictMode>,
);
