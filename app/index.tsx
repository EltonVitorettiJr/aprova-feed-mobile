import { router, useFocusEffect } from 'expo-router';
import React, { useCallback } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LoginScreen } from '@/src/features/auth/screens/LoginScreen';
import { getStoredAuthUser, restoreAuthSession } from '@/src/services/authSessionService';
import { getHomeRouteForUser } from '@/src/utils/getHomeRouteForUser';

export default function LoginRoute() {
  useFocusEffect(
    useCallback(() => {
      let active = true;

      const redirectIfAuthenticated = async () => {
        await restoreAuthSession();
        const user = await getStoredAuthUser();
        if (active && user) {
          router.replace(getHomeRouteForUser(user));
        }
      };

      void redirectIfAuthenticated();

      return () => {
        active = false;
      };
    }, []),
  );

  return (
    <SafeAreaProvider>
      <LoginScreen />
    </SafeAreaProvider>
  );
}
