export type DialogButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

export type DialogButton = {
  label: string;
  variant?: DialogButtonVariant;
  onPress?: () => void;
};

export type DialogOptions = {
  title: string;
  message?: string;
  buttons: DialogButton[];
  /** Toque fora fecha o diálogo (padrão: true) */
  dismissable?: boolean;
};

export type DialogState = DialogOptions & {
  id: string;
};

export type ConfirmDialogOptions = {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmVariant?: 'primary' | 'danger';
  onConfirm?: () => void;
  onCancel?: () => void;
};

export type AlertDialogOptions = {
  title: string;
  message?: string;
  buttonLabel?: string;
  onPress?: () => void;
};
