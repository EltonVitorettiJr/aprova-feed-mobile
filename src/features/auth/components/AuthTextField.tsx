import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, TextInput, TextInputProps, View } from 'react-native';

import { colors } from '@/src/styles/colors';
import { cn } from '@/src/utils/cn';

type AuthTextFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  onToggleSecure?: () => void;
  keyboardType?: TextInputProps['keyboardType'];
  autoCapitalize?: TextInputProps['autoCapitalize'];
  icon?: keyof typeof Ionicons.glyphMap;
};

export const AuthTextField: React.FC<AuthTextFieldProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  onToggleSecure,
  keyboardType = 'default',
  autoCapitalize = 'none',
  icon = 'mail-outline',
}) => {
  const hasValue = value.length > 0;

  return (
    <View className="mb-4 min-h-[58px] flex-row items-center rounded-xl border border-auth-border bg-auth-card px-4 py-[10px]">
      <View className="mr-2 pt-0.5">
        <Ionicons name={icon} size={20} color={colors.textMuted} />
      </View>
      <View className="flex-1 justify-center">
        {(hasValue || placeholder) && (
          <Text className="mb-0.5 text-auth-label text-auth-muted">{label}</Text>
        )}
        <TextInput
          className={cn(
            'p-0 text-auth-input text-auth-primaryText',
            !hasValue && 'py-1',
          )}
          value={value}
          onChangeText={onChangeText}
          placeholder={hasValue ? undefined : (placeholder ?? label)}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />
      </View>
      {onToggleSecure && (
        <Pressable
          onPress={onToggleSecure}
          className="pl-2 py-1"
          accessibilityRole="button"
          accessibilityLabel={secureTextEntry ? 'Mostrar senha' : 'Ocultar senha'}
        >
          <Ionicons
            name={secureTextEntry ? 'eye-outline' : 'eye-off-outline'}
            size={20}
            color={colors.textMuted}
          />
        </Pressable>
      )}
    </View>
  );
};
