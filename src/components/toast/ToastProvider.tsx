import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

import { ToastView } from '@/src/components/toast/ToastView';
import {
  registerToastHandler,
  unregisterToastHandler,
} from '@/src/components/toast/toastController';
import type { ToastItem, ToastOptions } from '@/src/components/toast/types';

const DEFAULT_DURATION_MS = 3200;

type ToastProviderProps = {
  children: React.ReactNode;
};

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toast, setToast] = useState<ToastItem | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const show = useCallback(
    (options: ToastOptions) => {
      const variant = options.variant ?? 'info';
      const duration = options.duration ?? DEFAULT_DURATION_MS;

      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }

      setToast({
        id: `${Date.now()}`,
        message: options.message,
        title: options.title,
        variant,
        duration,
      });

      hideTimerRef.current = setTimeout(() => {
        setToast(null);
        hideTimerRef.current = null;
      }, duration);
    },
    [],
  );

  useEffect(() => {
    registerToastHandler(show);
    return () => {
      unregisterToastHandler();
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, [show]);

  return (
    <View style={{ flex: 1 }}>
      {children}
      <ToastView toast={toast} onDismiss={dismiss} />
    </View>
  );
};
