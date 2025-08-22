import { createRoot } from "react-dom/client";
import { Provider as ReduxProvider } from "react-redux";
import { RouterProvider as Router } from "react-router";

import { store } from "./app-store.ts";
import { router } from "./app-router.tsx";

import { ToastProvider } from "@/shared/ui";

import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <ReduxProvider store={store}>
    <ToastProvider>
      <Router router={router} />
    </ToastProvider>
  </ReduxProvider>
);
