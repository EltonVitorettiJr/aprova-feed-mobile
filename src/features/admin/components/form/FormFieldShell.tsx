import React, { type ReactNode } from 'react';
import { Text, View } from 'react-native';

type FormFieldShellProps = {
  label: string;
  children: ReactNode;
};

export const FormFieldShell: React.FC<FormFieldShellProps> = ({ label, children }) => {
  return (
    <View className="mb-5">
      <Text className="mb-2 text-sm font-semibold text-admin-text">{label}</Text>
      {children}
    </View>
  );
};
