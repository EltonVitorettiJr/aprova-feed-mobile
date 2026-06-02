import { router } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { UserInitialsAvatar } from '@/src/features/admin/components/UserInitialsAvatar';
import { clientCopy } from '@/src/features/client/config/clientCopy';
import { useAuthUser } from '@/src/hooks/useAuthUser';
import { getTimeGreeting } from '@/src/utils/postPresentation';

type ClientHeaderProps = {
  showAvatar?: boolean;
};

export const ClientHeader: React.FC<ClientHeaderProps> = ({ showAvatar = true }) => {
  const insets = useSafeAreaInsets();
  const { data: user, isLoading } = useAuthUser();
  const greeting = getTimeGreeting();

  const handleProfilePress = () => {
    router.push('/(client)/profile');
  };

  return (
    <View
      className="flex-row items-center justify-between bg-admin-background px-5 pb-4"
      style={{ paddingTop: insets.top + 8 }}
    >
      <Text className="flex-1 text-xl font-bold text-admin-text" numberOfLines={2}>
        {user?.name ? `${greeting}, ${user.name}` : greeting}
      </Text>

      {showAvatar ? (
        isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : user?.name ? (
          <Pressable
            onPress={handleProfilePress}
            accessibilityRole="button"
            accessibilityLabel={clientCopy.header.profileAccessibility}
          >
            <UserInitialsAvatar name={user.name} />
          </Pressable>
        ) : null
      ) : null}
    </View>
  );
};
