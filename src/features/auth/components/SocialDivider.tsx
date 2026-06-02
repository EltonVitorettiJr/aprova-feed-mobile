import React from 'react';
import { Text, View } from 'react-native';

export const SocialDivider: React.FC<SocialDividerProps> = ({
  label = 'Ou continue com',
}) => {
  return (
    <View className="mb-4 mt-2 flex-row items-center">
      <View className="h-px flex-1 bg-auth-divider" />
      <Text className="mx-4 text-auth-divider text-auth-muted">{label}</Text>
      <View className="h-px flex-1 bg-auth-divider" />
    </View>
  );
};
