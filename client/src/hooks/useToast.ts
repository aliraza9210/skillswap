import { useState, useEffect, useCallback } from 'react';

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

let toastListeners: Array<(toasts: ToastItem[]) => void> = [];
let toastsState: ToastItem[] = [];

const notify = () => {
  toastListeners.forEach((l) => l([...toastsState]));
};

export const toast = {
  show(message: string, type: ToastItem['type'] = 'info') {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastItem = { id, type, message };
    toastsState = [...toastsState, newToast];
    notify();

    setTimeout(() => {
      toastsState = toastsState.filter((t) => t.id !== id);
      notify();
    }, 4000);
  },
  success(msg: string) {
    this.show(msg, 'success');
  },
  error(msg: string) {
    this.show(msg, 'error');
  },
  info(msg: string) {
    this.show(msg, 'info');
  },
  warning(msg: string) {
    this.show(msg, 'warning');
  },
  remove(id: string) {
    toastsState = toastsState.filter((t) => t.id !== id);
    notify();
  },
};

export const useToast = () => {
  const [toasts, setToasts] = useState<ToastItem[]>(toastsState);

  useEffect(() => {
    toastListeners.push(setToasts);
    return () => {
      toastListeners = toastListeners.filter((l) => l !== setToasts);
    };
  }, []);

  const removeToast = useCallback((id: string) => {
    toast.remove(id);
  }, []);

  return { toasts, toast, removeToast };
};
