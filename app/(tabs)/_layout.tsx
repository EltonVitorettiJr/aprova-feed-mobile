import { Tabs } from 'expo-router';
import React from 'react';

import { AdminBottomTabBar } from '@/src/features/admin/components/AdminBottomTabBar';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <AdminBottomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil' }} />
      <Tabs.Screen name="create-post" options={{ href: null }} />
      <Tabs.Screen name="post/[id]" options={{ href: null }} />
      <Tabs.Screen name="posts/[status]" options={{ href: null }} />
      <Tabs.Screen name="two" options={{ href: null }} />
    </Tabs>
  );
}
