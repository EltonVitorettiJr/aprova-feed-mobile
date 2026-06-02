import { router } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { UserInitialsAvatar } from '@/src/features/admin/components/UserInitialsAvatar';
import { adminCopy } from '@/src/features/admin/config/adminCopy';
import { useAuthUser } from '@/src/hooks/useAuthUser';

export const AdminHeader: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { data: user, isLoading } = useAuthUser();

  const handleProfilePress = () => {
    router.push('/(tabs)/profile');
  };

  return (
    <View
      className="flex-row items-center justify-between bg-admin-background px-5 pb-4"
      style={{ paddingTop: insets.top + 8 }}
    >
      <Text className="text-xl font-bold text-admin-text">{adminCopy.brand}</Text>

      {isLoading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : user?.name ? (
        <Pressable
          onPress={handleProfilePress}
          accessibilityRole="button"
          accessibilityLabel={adminCopy.header.profileAccessibility}
        >
          <UserInitialsAvatar name={user.name} />
        </Pressable>
      ) : null}
    </View>
  );
};
