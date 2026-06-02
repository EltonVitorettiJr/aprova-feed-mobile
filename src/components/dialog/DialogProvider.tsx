import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';

import { DialogView } from '@/src/components/dialog/DialogView';
import {
  registerDialogHandlers,
  unregisterDialogHandlers,
} from '@/src/components/dialog/dialogController';
import type { DialogButton, DialogOptions, DialogState } from '@/src/components/dialog/types';

type DialogProviderProps = {
  children: React.ReactNode;
};

export const DialogProvider: React.FC<DialogProviderProps> = ({ children }) => {
  const [dialog, setDialog] = useState<DialogState | null>(null);

  const dismiss = useCallback(() => {
    setDialog(null);
  }, []);

  const show = useCallback((options: DialogOptions) => {
    setDialog({
      id: `${Date.now()}`,
      dismissable: options.dismissable ?? true,
      title: options.title,
      message: options.message,
      buttons: options.buttons,
    });
  }, []);

  const handleButtonPress = useCallback(
    (button: DialogButton) => {
      button.onPress?.();
      dismiss();
    },
    [dismiss],
  );

  useEffect(() => {
    registerDialogHandlers(show, dismiss);
    return unregisterDialogHandlers;
  }, [dismiss, show]);

  return (
    <View style={{ flex: 1 }}>
      {children}
      <DialogView
        dialog={dialog}
        onDismiss={dismiss}
        onButtonPress={handleButtonPress}
      />
    </View>
  );
};
