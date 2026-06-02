import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text } from 'react-native';

import { FormFieldShell } from '@/src/features/admin/components/form/FormFieldShell';
import { colors } from '@/src/styles/colors';
import { cn } from '@/src/utils/cn';

type FormPressableFieldProps = {
  label: string;
  placeholder: string;
  value?: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
};

export const FormPressableField: React.FC<FormPressableFieldProps> = ({
  label,
  placeholder,
  value,
  onPress,
  icon = 'chevron-down',
}) => {
  return (
    <FormFieldShell label={label}>
      <Pressable
        className="min-h-[52px] flex-row items-center justify-between rounded-xl border border-admin-border bg-admin-surface px-4 py-3"
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <Text
          className={cn('flex-1 text-base', value ? 'text-admin-text' : 'text-admin-muted')}
          numberOfLines={2}
        >
          {value ?? placeholder}
        </Text>
        <Ionicons name={icon} size={20} color={colors.textMuted} />
      </Pressable>
    </FormFieldShell>
  );
};
