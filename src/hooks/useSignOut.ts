import { router } from 'expo-router';
import { useCallback } from 'react';

import { dialog } from '@/src/components/dialog';
import { signOutCopy } from '@/src/config/signOutCopy';

/**
 * Abre o diálogo de confirmação e, se confirmado, encerra a sessão.
 */
export function useSignOut() {
  return useCallback(() => {
    dialog.confirm({
      title: signOutCopy.title,
      message: signOutCopy.message,
      cancelLabel: signOutCopy.cancel,
      confirmLabel: signOutCopy.confirm,
      confirmVariant: 'danger',
      onConfirm: () => {
        router.replace('/logout');
      },
    });
  }, []);
}
