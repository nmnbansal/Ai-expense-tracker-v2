import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CustomToast } from "../components/feedback/CustomToast";

export type ToastType = "success" | "error" | "info";

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, durationMs?: number) => void;
}

interface ToastState {
  visible: boolean;
  message: string;
  type: ToastType;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider = ({ children }: { children: React.ReactNode }): React.JSX.Element => {
  const [toast, setToast] = useState<ToastState>({
    visible: false,
    message: "",
    type: "info"
  });

  const showToast = useCallback((message: string, type: ToastType = "info", durationMs = 2200) => {
    setToast({ visible: true, message, type });

    setTimeout(() => {
      setToast((current) => ({
        ...current,
        visible: false
      }));
    }, durationMs);
  }, []);

  const value = useMemo<ToastContextValue>(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <CustomToast visible={toast.visible} message={toast.message} type={toast.type} />
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
};
