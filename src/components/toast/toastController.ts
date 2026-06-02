import type { ToastOptions } from '@/src/components/toast/types';

type ShowToastHandler = (options: ToastOptions) => void;

let showToastHandler: ShowToastHandler | null = null;

export const registerToastHandler = (handler: ShowToastHandler) => {
  showToastHandler = handler;
};

export const unregisterToastHandler = () => {
  showToastHandler = null;
};

/** Exibe toast de qualquer lugar (telas, services, etc.) */
export const showToast = (options: ToastOptions) => {
  showToastHandler?.(options);
};

export const toast = {
  show: showToast,
  success: (message: string, title?: string) =>
    showToast({ message, title, variant: 'success' }),
  error: (message: string, title?: string) =>
    showToast({ message, title, variant: 'error' }),
  warning: (message: string, title?: string) =>
    showToast({ message, title, variant: 'warning' }),
  info: (message: string, title?: string) =>
    showToast({ message, title, variant: 'info' }),
};
