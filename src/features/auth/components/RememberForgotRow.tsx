import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { authCopy } from '@/src/features/auth/config/authCopy';
import { cn } from '@/src/utils/cn';

type RememberForgotRowProps = {
  rememberMe: boolean;
  onRememberMeChange: (value: boolean) => void;
  onForgotPassword?: () => void;
  rememberLabel?: string;
  forgotLabel?: string;
};

export const RememberForgotRow: React.FC<RememberForgotRowProps> = ({
  rememberMe,
  onRememberMeChange,
  onForgotPassword,
  rememberLabel = authCopy.options.rememberMe,
  forgotLabel = authCopy.options.forgotPassword,
}) => {
  return (
    <View className="mb-6 mt-1 flex-row items-center justify-between">
      <Pressable
        className="flex-row items-center"
        onPress={() => onRememberMeChange(!rememberMe)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: rememberMe }}
      >
        <View
          className={cn(
            'mr-2 h-[18px] w-[18px] items-center justify-center rounded border-[1.5px] border-auth-border',
            rememberMe && 'border-auth-primary bg-auth-primary',
          )}
        >
          {rememberMe && (
            <Text className="-mt-px text-[11px] font-bold text-auth-text-dark">✓</Text>
          )}
        </View>
        <Text className="text-auth-link text-auth-secondary">{rememberLabel}</Text>
      </Pressable>
      <Pressable onPress={onForgotPassword} accessibilityRole="link">
        <Text className="text-auth-link font-medium text-auth-primary">{forgotLabel}</Text>
      </Pressable>
    </View>
  );
};
