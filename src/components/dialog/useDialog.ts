import { useCallback } from 'react';

import { dialog, showDialog } from '@/src/components/dialog/dialogController';
import type {
  AlertDialogOptions,
  ConfirmDialogOptions,
  DialogOptions,
} from '@/src/components/dialog/types';

export const useDialog = () => {
  const openDialog = useCallback((options: DialogOptions) => {
    showDialog(options);
  }, []);

  const alert = useCallback(
    (options: AlertDialogOptions) => dialog.alert(options),
    [],
  );

  const confirm = useCallback(
    (options: ConfirmDialogOptions) => dialog.confirm(options),
    [],
  );

  const confirmAsync = useCallback(
    (options: ConfirmDialogOptions) => dialog.confirmAsync(options),
    [],
  );

  return {
    showDialog: openDialog,
    hideDialog: dialog.hide,
    alert,
    confirm,
    confirmAsync,
  };
};
