import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';

import { cn } from '@/src/utils/cn';
import { colors } from '@/src/styles/colors';

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  disabled = false,
  loading = false,
  className,
  children,
}) => {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      className={cn(
        'min-h-[52px] items-center justify-center rounded-full bg-auth-primary py-4 active:bg-auth-primary-dark',
        isDisabled && 'opacity-50',
        className,
      )}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {children}
      {loading ? (
        <ActivityIndicator color={colors.textOnDark} />
      ) : (
        <Text className="text-auth-button font-semibold text-auth-text-dark">{label}</Text>
      )}
    </Pressable>
  );
};
