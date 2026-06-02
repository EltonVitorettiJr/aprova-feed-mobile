import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { authCopy } from '@/src/features/auth/config/authCopy';
import { colors } from '@/src/styles/colors';

type AuthHeaderProps = {
  title?: string;
  subtitle?: string;
  onBackPress?: () => void;
};

const PATTERN_BLOCKS = [
  { top: 8, right: 24, width: 14, height: 14 },
  { top: 28, right: 48, width: 10, height: 10 },
  { top: 16, right: 72, width: 18, height: 18 },
  { top: 44, right: 32, width: 12, height: 12 },
  { top: 52, right: 64, width: 8, height: 8 },
] as const;

const HEADER_MIN_HEIGHT = 260;

export const AuthHeader: React.FC<AuthHeaderProps> = ({
  title = authCopy.header.title,
  subtitle = authCopy.header.subtitle,
  onBackPress,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="bg-auth-header px-6 pb-8"
      style={{
        minHeight: HEADER_MIN_HEIGHT,
        paddingTop: insets.top + 8,
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <View className="absolute inset-0 items-end" pointerEvents="none">
        {PATTERN_BLOCKS.map((block, index) => (
          <View
            key={index}
            className="absolute rounded-sm bg-white/[0.04]"
            style={block}
          />
        ))}
      </View>

      {onBackPress ? (
        <Pressable
          className="absolute left-6 z-10 h-10 w-10 items-center justify-center rounded-full border border-white/25"
          style={{ top: insets.top + 8 }}
          onPress={onBackPress}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Ionicons name="chevron-back" size={22} color={colors.textOnDark} />
        </Pressable>
      ) : null}

      <View className="flex-row items-center" style={{ gap: 4 }}>
        <Image
          source={require('../../../../assets/images/logo.png')}
          style={{ width: 96, height: 96 }}
          resizeMode="contain"
          accessibilityLabel="Logo AprovaFeed"
        />

        <View className="min-w-0 flex-1 shrink">
          <Text className="mb-1 text-auth-title text-auth-text-dark">{title}</Text>
          <Text className="text-auth-subtitle leading-5 text-auth-muted">{subtitle}</Text>
        </View>
      </View>
    </View>
  );
};
