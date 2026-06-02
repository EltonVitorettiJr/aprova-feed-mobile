import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/src/styles/colors';

type AdminScreenHeaderProps = {
  title: string;
  onBackPress: () => void;
  backAccessibility?: string;
};

export const AdminScreenHeader: React.FC<AdminScreenHeaderProps> = ({
  title,
  onBackPress,
  backAccessibility = 'Voltar',
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-row items-center bg-admin-background px-5 pb-4"
      style={{ paddingTop: insets.top + 8 }}
    >
      <Pressable
        className="flex-row items-center"
        onPress={onBackPress}
        accessibilityRole="button"
        accessibilityLabel={backAccessibility}
      >
        <Ionicons name="chevron-back" size={22} color={colors.textOnDark} />
        <Text className="ml-1 text-base font-medium text-admin-text">{title}</Text>
      </Pressable>
    </View>
  );
};
