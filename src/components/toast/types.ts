export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export type ToastOptions = {
  message: string;
  title?: string;
  variant?: ToastVariant;
  /** Duração em ms antes de sumir (padrão: 3200) */
  duration?: number;
};

export type ToastItem = ToastOptions & {
  id: string;
  variant: ToastVariant;
};
