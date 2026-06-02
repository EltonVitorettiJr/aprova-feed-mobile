import { useCallback } from 'react';

import { toast } from '@/src/components/toast/toastController';
import type { ToastOptions } from '@/src/components/toast/types';

export const useToast = () => {
  const showToast = useCallback((options: ToastOptions) => {
    toast.show(options);
  }, []);

  const success = useCallback(
    (message: string, title?: string) => toast.success(message, title),
    [],
  );

  const error = useCallback(
    (message: string, title?: string) => toast.error(message, title),
    [],
  );

  const warning = useCallback(
    (message: string, title?: string) => toast.warning(message, title),
    [],
  );

  const info = useCallback(
    (message: string, title?: string) => toast.info(message, title),
    [],
  );

  return {
    showToast,
    success,
    error,
    warning,
    info,
  };
};
