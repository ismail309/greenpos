import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Providers from "./app/providers";
import "./styles/globals.css";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Providers />
    <Toaster position="top-right" />
  </StrictMode>,
);
