import { Tabs } from 'expo-router';
import React from 'react';

import { ClientBottomTabBar } from '@/src/features/client/components/ClientBottomTabBar';

export default function ClientLayout() {
  return (
    <Tabs
      // @ts-expect-error Conflito de tipagem de cor entre Expo Router e React Navigation
      tabBar={(props) => <ClientBottomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil' }} />
      <Tabs.Screen name="pending" options={{ href: null }} />
      <Tabs.Screen name="post/[id]" options={{ href: null }} />
    </Tabs>
  );
}
