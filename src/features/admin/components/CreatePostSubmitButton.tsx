import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/src/styles/colors';
import { cn } from '@/src/utils/cn';

type CreatePostSubmitButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  showIcon?: boolean;
  variant?: 'primary' | 'neutral';
};

export const CreatePostSubmitButton: React.FC<CreatePostSubmitButtonProps> = ({
  label,
  onPress,
  disabled = false,
  loading = false,
  showIcon = false,
  variant = 'primary',
}) => {
  const isDisabled = disabled || loading;
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.button,
        isPrimary ? styles.buttonPrimary : styles.buttonNeutral,
        isDisabled && styles.disabled,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.brandPrimary : colors.textOnDark} />
      ) : (
        <View className="flex-row items-center gap-2">
          {showIcon && isPrimary ? (
            <Ionicons name="send" size={18} color={colors.brandPrimary} />
          ) : null}
          <Text
            className={cn('text-base font-semibold')}
            style={isPrimary ? styles.labelPrimary : styles.labelNeutral}
          >
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  buttonPrimary: {
    borderWidth: 2,
    borderColor: colors.brandPrimary,
    backgroundColor: colors.brandPrimarySoft,
  },
  buttonNeutral: {
    borderWidth: 1,
    borderColor: '#4B5563',
    backgroundColor: '#3A3A3A',
  },
  disabled: {
    opacity: 0.5,
  },
  labelPrimary: {
    color: colors.brandPrimary,
  },
  labelNeutral: {
    color: '#FFFFFF',
  },
});
