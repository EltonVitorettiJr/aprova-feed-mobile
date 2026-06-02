import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/src/styles/colors';
import { cn } from '@/src/utils/cn';

type SocialProvider = 'google' | 'facebook';

type SocialAuthButtonProps = {
  provider: SocialProvider;
  label: string;
  onPress?: () => void;
};

export const SocialAuthButton: React.FC<SocialAuthButtonProps> = ({
  provider,
  label,
  onPress,
}) => {
  const iconColor = provider === 'google' ? colors.googleBlue : colors.facebook;
  const iconName = provider === 'google' ? 'google' : 'facebook';

  return (
    <Pressable
      className={cn(
        'flex-1 flex-row items-center justify-center gap-2 rounded-full border border-auth-border bg-auth-card px-4 py-3.5 active:opacity-85',
      )}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <View className="w-[22px] items-center">
        <FontAwesome name={iconName} size={18} color={iconColor} />
      </View>
      <Text className="text-auth-social font-medium text-auth-primaryText">{label}</Text>
    </Pressable>
  );
};
