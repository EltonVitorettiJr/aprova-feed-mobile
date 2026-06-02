import type {
  AlertDialogOptions,
  ConfirmDialogOptions,
  DialogOptions,
} from '@/src/components/dialog/types';

type ShowDialogHandler = (options: DialogOptions) => void;
type HideDialogHandler = () => void;

let showDialogHandler: ShowDialogHandler | null = null;
let hideDialogHandler: HideDialogHandler | null = null;

export const registerDialogHandlers = (
  show: ShowDialogHandler,
  hide: HideDialogHandler,
) => {
  showDialogHandler = show;
  hideDialogHandler = hide;
};

export const unregisterDialogHandlers = () => {
  showDialogHandler = null;
  hideDialogHandler = null;
};

export const showDialog = (options: DialogOptions) => {
  showDialogHandler?.(options);
};

export const hideDialog = () => {
  hideDialogHandler?.();
};

export const dialog = {
  show: showDialog,
  hide: hideDialog,

  alert: ({ title, message, buttonLabel = 'OK', onPress }: AlertDialogOptions) => {
    showDialog({
      title,
      message,
      dismissable: true,
      buttons: [{ label: buttonLabel, variant: 'primary', onPress }],
    });
  },

  confirm: ({
    title,
    message,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    confirmVariant = 'primary',
    onConfirm,
    onCancel,
  }: ConfirmDialogOptions) => {
    showDialog({
      title,
      message,
      dismissable: true,
      buttons: [
        { label: cancelLabel, variant: 'ghost', onPress: onCancel },
        {
          label: confirmLabel,
          variant: confirmVariant,
          onPress: onConfirm,
        },
      ],
    });
  },

  confirmAsync: (options: ConfirmDialogOptions): Promise<boolean> =>
    new Promise((resolve) => {
      showDialog({
        title: options.title,
        message: options.message,
        dismissable: true,
        buttons: [
          {
            label: options.cancelLabel ?? 'Cancelar',
            variant: 'ghost',
            onPress: () => {
              options.onCancel?.();
              resolve(false);
            },
          },
          {
            label: options.confirmLabel ?? 'Confirmar',
            variant: options.confirmVariant ?? 'primary',
            onPress: () => {
              options.onConfirm?.();
              resolve(true);
            },
          },
        ],
      });
    }),
};
