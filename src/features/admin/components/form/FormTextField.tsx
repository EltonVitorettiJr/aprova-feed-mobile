import React from 'react';
import { TextInput } from 'react-native';

import { FormFieldShell } from '@/src/features/admin/components/form/FormFieldShell';
import { colors } from '@/src/styles/colors';

type FormTextFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences' | 'words';
};

export const FormTextField: React.FC<FormTextFieldProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
}) => {
  return (
    <FormFieldShell label={label}>
      <TextInput
        className="min-h-[52px] rounded-xl border border-admin-border bg-admin-surface px-4 py-3 text-base text-admin-text"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
      />
    </FormFieldShell>
  );
};
