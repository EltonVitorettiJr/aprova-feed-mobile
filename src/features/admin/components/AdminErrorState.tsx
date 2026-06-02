import React from 'react';
import { Pressable, Text, View } from 'react-native';

type AdminErrorStateProps = {
  message: string;
  onRetry?: () => void;
};

export const AdminErrorState: React.FC<AdminErrorStateProps> = ({ message, onRetry }) => {
  return (
    <View className="flex-1 items-center justify-center px-8">
      <Text className="mb-6 text-center text-base text-admin-muted">{message}</Text>
      {onRetry && (
        <Pressable
          className="rounded-full bg-admin-surface px-6 py-3"
          onPress={onRetry}
          accessibilityRole="button"
          accessibilityLabel="Tentar novamente"
        >
          <Text className="font-semibold text-admin-text">Tentar novamente</Text>
        </Pressable>
      )}
    </View>
  );
};
