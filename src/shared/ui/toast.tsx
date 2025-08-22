import { createContext, useContext, type ReactNode } from "react";
import { toast, ToastContainer } from "react-toastify";
import type { ToastOptions, TypeOptions } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

interface ToastMessage extends Omit<ToastOptions, "type"> {
  type?: TypeOptions;
}

interface ToastContextType {
  showToast: (message: string, options?: ToastMessage) => void;
  showSuccess: (message?: string, options?: ToastMessage) => void;
  showInfo: (message?: string, options?: ToastMessage) => void;
  showError: (message?: string, options?: ToastMessage) => void;
  showWarning: (message?: string, options?: ToastMessage) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const showToast = (
    message: string,
    { type = "default", ...options }: ToastMessage = {}
  ) => {
    toast(message, { type, ...options });
  };

  const showSuccess = (message = "Success!", options: ToastMessage = {}) =>
    showToast(message, { type: "success", ...options });

  const showInfo = (message = "Info", options: ToastMessage = {}) =>
    showToast(message, { type: "info", ...options });

  const showError = (
    message = "An error occurred",
    options: ToastMessage = {}
  ) => showToast(message, { type: "error", ...options });

  const showWarning = (message = "Warning!", options: ToastMessage = {}) =>
    showToast(message, { type: "warning", ...options });

  return (
    <ToastContext.Provider
      value={{
        showToast,
        showSuccess,
        showInfo,
        showError,
        showWarning,
      }}
    >
      {children}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }

  return context;
};
