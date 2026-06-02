import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { authCopy, type AuthTab } from '@/src/features/auth/config/authCopy';
import { cn } from '@/src/utils/cn';

type AuthTabSwitcherProps = {
  activeTab: AuthTab;
  onTabChange: (tab: AuthTab) => void;
  loginLabel?: string;
  registerLabel?: string;
};

// NativeWind: shadow-* condicional em Pressable quebra o contexto do Expo Router.
const activeTabStyle = StyleSheet.create({
  pill: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
});

export const AuthTabSwitcher: React.FC<AuthTabSwitcherProps> = ({
  activeTab,
  onTabChange,
  loginLabel = authCopy.tabs.login,
  registerLabel = authCopy.tabs.register,
}) => {
  return (
    <View className="mb-6 flex-row rounded-full bg-auth-track p-1">
      <Pressable
        className="flex-1 items-center rounded-full py-3"
        style={activeTab === 'login' ? activeTabStyle.pill : undefined}
        onPress={() => onTabChange('login')}
        accessibilityRole="button"
        accessibilityState={{ selected: activeTab === 'login' }}
      >
        <Text
          className={cn(
            'text-auth-tab font-medium text-auth-tab-inactive',
            activeTab === 'login' && 'font-semibold text-auth-primaryText',
          )}
        >
          {loginLabel}
        </Text>
      </Pressable>
      <Pressable
        className="flex-1 items-center rounded-full py-3"
        style={activeTab === 'register' ? activeTabStyle.pill : undefined}
        onPress={() => onTabChange('register')}
        accessibilityRole="button"
        accessibilityState={{ selected: activeTab === 'register' }}
      >
        <Text
          className={cn(
            'text-auth-tab font-medium text-auth-tab-inactive',
            activeTab === 'register' && 'font-semibold text-auth-primaryText',
          )}
        >
          {registerLabel}
        </Text>
      </Pressable>
    </View>
  );
};
