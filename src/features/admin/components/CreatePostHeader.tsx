import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { UserInitialsAvatar } from '@/src/features/admin/components/UserInitialsAvatar';
import { createPostCopy } from '@/src/features/admin/config/createPostCopy';
import { useAuthUser } from '@/src/hooks/useAuthUser';
import { colors } from '@/src/styles/colors';

type CreatePostHeaderProps = {
  onBackPress: () => void;
  title?: string;
};

export const CreatePostHeader: React.FC<CreatePostHeaderProps> = ({
  onBackPress,
  title = createPostCopy.header.formTitle,
}) => {
  const insets = useSafeAreaInsets();
  const { data: user, isLoading } = useAuthUser();

  return (
    <View
      className="flex-row items-center justify-between bg-admin-background px-5 pb-4"
      style={{ paddingTop: insets.top + 8 }}
    >
      <Pressable
        className="flex-row items-center"
        onPress={onBackPress}
        accessibilityRole="button"
        accessibilityLabel={createPostCopy.header.backAccessibility}
      >
        <Ionicons name="chevron-back" size={22} color={colors.textOnDark} />
        <Text className="ml-1 text-base font-medium text-admin-text">{title}</Text>
      </Pressable>

      {isLoading ? (
        <ActivityIndicator color={colors.textOnDark} />
      ) : user?.name ? (
        <UserInitialsAvatar name={user.name} />
      ) : null}
    </View>
  );
};
