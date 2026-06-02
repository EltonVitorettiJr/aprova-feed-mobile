import React from 'react';
import { TextInput, View } from 'react-native';

import { FormFieldShell } from '@/src/features/admin/components/form/FormFieldShell';
import { colors } from '@/src/styles/colors';

type FormTextAreaFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
};

export const FormTextAreaField: React.FC<FormTextAreaFieldProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
}) => {
  return (
    <FormFieldShell label={label}>
      <View className="min-h-[120px] rounded-xl border border-admin-border bg-admin-surface px-4 py-3">
        <TextInput
          className="flex-1 p-0 text-base text-admin-text"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          multiline
          textAlignVertical="top"
        />
      </View>
    </FormFieldShell>
  );
};
