import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { clientCopy } from '@/src/features/client/config/clientCopy';
import { colors } from '@/src/styles/colors';

type ClientPostHeaderProps = {
  onBackPress: () => void;
  title?: string;
};

export const ClientPostHeader: React.FC<ClientPostHeaderProps> = ({
  onBackPress,
  title = clientCopy.postDetail.title,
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
        accessibilityLabel={clientCopy.postDetail.backAccessibility}
      >
        <Ionicons name="chevron-back" size={22} color={colors.textOnDark} />
        <Text className="ml-1 text-base font-medium text-admin-text">{title}</Text>
      </Pressable>
    </View>
  );
};
