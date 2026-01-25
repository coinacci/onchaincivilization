import { createContext, useContext, useState, type ReactNode } from "react";

interface InfoMenuContextType {
  isOpen: boolean;
  openInfoMenu: () => void;
  closeInfoMenu: () => void;
  setIsOpen: (open: boolean) => void;
}

const InfoMenuContext = createContext<InfoMenuContextType | undefined>(undefined);

export function InfoMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  
  const openInfoMenu = () => setIsOpen(true);
  const closeInfoMenu = () => setIsOpen(false);
  
  return (
    <InfoMenuContext.Provider value={{ isOpen, openInfoMenu, closeInfoMenu, setIsOpen }}>
      {children}
    </InfoMenuContext.Provider>
  );
}

export function useInfoMenuContext() {
  const context = useContext(InfoMenuContext);
  if (context === undefined) {
    throw new Error("useInfoMenuContext must be used within an InfoMenuProvider");
  }
  return context;
}
