import { Redirect } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StatusBar, View } from 'react-native';

import { clearAuthSession } from '@/src/services/authSessionService';
import { colors } from '@/src/styles/colors';

export default function LogoutRoute() {
  const queryClient = useQueryClient();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void (async () => {
      await clearAuthSession();
      queryClient.clear();
      setReady(true);
    })();
  }, [queryClient]);

  if (!ready) {
    return (
      <View className="flex-1 items-center justify-center bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <ActivityIndicator color={colors.textOnDark} size="large" />
      </View>
    );
  }

  return <Redirect href="/" />;
}
