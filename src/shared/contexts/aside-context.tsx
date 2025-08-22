import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface AsideContextType {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
}

const AsideContext = createContext<AsideContextType | undefined>(undefined);

export const useAside = () => {
  const context = useContext(AsideContext);
  if (!context) {
    throw new Error("useAside must be used within AsideProvider");
  }
  return context;
};

export const AsideProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((prev) => !prev);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return (
    <AsideContext.Provider value={{ isOpen, toggle, open, close }}>
      {children}
    </AsideContext.Provider>
  );
};
