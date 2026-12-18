import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { ToastContext } from "./toastContext";

const TOAST_STYLES = {
  success: {
    Icon: CheckCircle2,
    title: "Success",
  },
  warning: {
    Icon: AlertTriangle,
    title: "Notice",
  },
  error: {
    Icon: AlertTriangle,
    title: "Something went wrong",
  },
  info: {
    Icon: Info,
    title: "Update",
  },
};

function ToastItem({ item, onDismiss }) {
  const { Icon, title } = TOAST_STYLES[item.type];

  useEffect(() => {
    const timeoutId = window.setTimeout(() => onDismiss(item.id), item.duration);
    return () => window.clearTimeout(timeoutId);
  }, [item.duration, item.id, onDismiss]);

  return (
    <div className={`app-toast app-toast-${item.type}`} role="status">
      <span className="app-toast-icon" aria-hidden="true">
        <Icon size={19} />
      </span>
      <div className="app-toast-copy">
        <strong>{title}</strong>
        <p>{item.message}</p>
      </div>
      <button
        type="button"
        className="app-toast-dismiss"
        onClick={() => onDismiss(item.id)}
        aria-label="Dismiss notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback((message, options = {}) => {
    const id = ++nextId.current;
    setToasts((current) => [
      ...current,
      {
        id,
        message,
        type: TOAST_STYLES[options.type] ? options.type : "info",
        duration: options.duration ?? 4500,
      },
    ]);
    return id;
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="app-toast-stack" aria-live="polite" aria-relevant="additions">
        {toasts.map((item) => (
          <ToastItem key={item.id} item={item} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

