import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { adminCopy } from '@/src/features/admin/config/adminCopy';
import { useAuthUser } from '@/src/hooks/useAuthUser';
import { getInitialsFromName } from '@/src/utils/getInitialsFromName';

const TAB_META: Record<
  string,
  { label: string; iconFocused: 'home' | 'person'; iconOutline: 'home-outline' | 'person-outline' }
> = {
  index: { label: adminCopy.nav.home, iconFocused: 'home', iconOutline: 'home-outline' },
  profile: {
    label: adminCopy.nav.profile,
    iconFocused: 'person',
    iconOutline: 'person-outline',
  },
};

const HIDDEN_ROUTES = new Set(['create-post', 'two', 'post', 'posts']);

export const AdminBottomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const { data: user } = useAuthUser();
  const focusedRoute = state.routes[state.index];

  if (
    HIDDEN_ROUTES.has(focusedRoute.name) ||
    focusedRoute.name.startsWith('post') ||
    focusedRoute.name.startsWith('posts')
  ) {
    return null;
  }

  const visibleRoutes = state.routes.filter(
    (route) =>
      !HIDDEN_ROUTES.has(route.name) &&
      !route.name.startsWith('post') &&
      !route.name.startsWith('posts'),
  );

  return (
    <View
      className="border-t border-admin-border bg-admin-surface-muted"
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}
    >
      {visibleRoutes.map((route) => {
        const routeIndex = state.routes.findIndex((r) => r.key === route.key);
        const isFocused = state.index === routeIndex;
        const meta = TAB_META[route.name];
        if (!meta) return null;

        const { options } = descriptors[route.key];
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={styles.tab}
            accessibilityRole="button"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? meta.label}
          >
            <View style={[styles.iconPill, isFocused && styles.iconPillActive]}>
              {route.name === 'profile' && user?.name ? (
                <Text
                  style={[
                    styles.profileInitials,
                    { color: isFocused ? '#1C1C1E' : '#FFFFFF' },
                  ]}
                >
                  {getInitialsFromName(user.name)}
                </Text>
              ) : (
                <Ionicons
                  name={isFocused ? meta.iconFocused : meta.iconOutline}
                  size={22}
                  color={isFocused ? '#1C1C1E' : '#FFFFFF'}
                />
              )}
            </View>
            <Text
              className="mt-1 text-xs font-medium"
              style={{ color: isFocused ? '#FFFFFF' : '#9CA3AF' }}
            >
              {meta.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingTop: 10,
    paddingHorizontal: 24,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  iconPill: {
    minWidth: 56,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  iconPillActive: {
    backgroundColor: '#C5E3F6',
    borderRadius: 10,
  },
  profileInitials: {
    fontSize: 14,
    fontWeight: '700',
  },
});
