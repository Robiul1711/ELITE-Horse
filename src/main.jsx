import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import router from "./router/router";
import { Toaster } from "react-hot-toast";
import AllValueProvider from "./providers/AllValueProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AllValueProvider>
      <Toaster position="top-center" reverseOrder={false} />
      <RouterProvider router={router} />
    </AllValueProvider>
  </StrictMode>
);
