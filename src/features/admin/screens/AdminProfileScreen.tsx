import React from 'react';
import { ActivityIndicator, Pressable, StatusBar, Text, View } from 'react-native';

import { AdminHeader } from '@/src/features/admin/components/AdminHeader';
import { UserInitialsAvatar } from '@/src/features/admin/components/UserInitialsAvatar';
import { adminCopy } from '@/src/features/admin/config/adminCopy';
import { useAuthUser } from '@/src/hooks/useAuthUser';
import { useSignOut } from '@/src/hooks/useSignOut';
import { colors } from '@/src/styles/colors';

export const AdminProfileScreen: React.FC = () => {
  const { data: user, isLoading } = useAuthUser();
  const requestSignOut = useSignOut();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <ActivityIndicator color={colors.textOnDark} size="large" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <AdminHeader />

      <View className="flex-1 items-center px-5 pt-16">
        {user?.name ? (
          <UserInitialsAvatar name={user.name} size={80} />
        ) : null}
        <Text className="mt-6 text-xl font-bold text-admin-text">
          {user?.name ?? adminCopy.profile.fallbackName}
        </Text>
        {user?.email ? (
          <Text className="mt-2 text-base text-admin-muted">{user.email}</Text>
        ) : null}

        <Pressable
          className="mt-12 rounded-full border border-admin-border px-8 py-3"
          onPress={requestSignOut}
          accessibilityRole="button"
        >
          <Text className="text-base font-semibold text-admin-text">
            {adminCopy.profile.logoutButton}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
