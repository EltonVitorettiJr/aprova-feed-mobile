import React from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type { DialogButton, DialogButtonVariant, DialogState } from '@/src/components/dialog/types';
import { colors } from '@/src/styles/colors';
import { cn } from '@/src/utils/cn';

type DialogViewProps = {
  dialog: DialogState | null;
  onDismiss: () => void;
  onButtonPress: (button: DialogButton) => void;
};

const BUTTON_STYLES: Record<
  DialogButtonVariant,
  { container: string; label: string }
> = {
  primary: {
    container: 'border-2 border-admin-primary bg-admin-primary-soft',
    label: 'text-admin-primary',
  },
  secondary: {
    container: 'border border-admin-border bg-admin-surface',
    label: 'text-admin-text',
  },
  danger: {
    container: 'border-2 border-red-400/60 bg-red-500/15',
    label: 'text-red-400',
  },
  ghost: {
    container: 'border border-transparent bg-transparent',
    label: 'text-admin-muted',
  },
};

export const DialogView: React.FC<DialogViewProps> = ({
  dialog,
  onDismiss,
  onButtonPress,
}) => {
  const dismissable = dialog?.dismissable !== false;

  return (
    <Modal
      visible={!!dialog}
      transparent
      animationType="fade"
      onRequestClose={dismissable ? onDismiss : undefined}
      statusBarTranslucent
    >
      <Pressable
        style={styles.overlay}
        onPress={dismissable ? onDismiss : undefined}
        accessibilityRole="button"
        accessibilityLabel="Fechar diálogo"
      >
        <Pressable
          style={styles.card}
          onPress={(event) => event.stopPropagation()}
          accessibilityViewIsModal
        >
          {dialog ? (
            <>
              <Text style={styles.title}>{dialog.title}</Text>
              {dialog.message ? (
                <Text style={styles.message}>{dialog.message}</Text>
              ) : null}

              <View
                style={[
                  styles.actions,
                  dialog.buttons.length > 2 && styles.actionsStacked,
                ]}
              >
                {dialog.buttons.map((button, index) => {
                  const variant = button.variant ?? 'secondary';
                  const stylesForVariant = BUTTON_STYLES[variant];

                  return (
                    <Pressable
                      key={`${button.label}-${index}`}
                      className={cn(
                        'min-h-[48px] flex-1 items-center justify-center rounded-full px-4 py-3',
                        stylesForVariant.container,
                        dialog.buttons.length > 2 && 'w-full flex-none',
                      )}
                      onPress={() => onButtonPress(button)}
                      accessibilityRole="button"
                      accessibilityLabel={button.label}
                    >
                      <Text
                        className={cn(
                          'text-center text-base font-semibold',
                          stylesForVariant.label,
                        )}
                      >
                        {button.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </>
          ) : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#4B5563',
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textOnDark,
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  actionsStacked: {
    flexDirection: 'column',
  },
});
