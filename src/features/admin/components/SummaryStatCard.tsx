import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { ArrowCircleButton } from '@/src/features/admin/components/ArrowCircleButton';
import { cn } from '@/src/utils/cn';

type SummaryStatCardProps = {
  title: string;
  subtitle: string;
  onPress?: () => void;
  badgeCount?: number;
  accent?: boolean;
};

export const SummaryStatCard: React.FC<SummaryStatCardProps> = ({
  title,
  subtitle,
  onPress,
  badgeCount = 0,
  accent = false,
}) => {
  const showBadge = badgeCount > 0;

  return (
    <Pressable
      className={cn(
        'relative flex-1 rounded-2xl border p-4',
        accent
          ? 'border-admin-primary-dark bg-admin-primary'
          : 'border-admin-border bg-admin-surface',
      )}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${subtitle}${showBadge ? `, ${badgeCount} pendentes` : ''}`}
    >
      {showBadge ? (
        <View className="absolute -right-1 -top-1 z-10 min-h-[22px] min-w-[22px] items-center justify-center rounded-full bg-red-500 px-1.5">
          <Text className="text-xs font-bold text-white">
            {badgeCount > 99 ? '99+' : badgeCount}
          </Text>
        </View>
      ) : null}

      <Text className="text-sm font-medium text-admin-text">{title}</Text>
      <View className={cn('mt-auto flex-1 flex-row items-end justify-between pt-6')}>
        <Text
          className={cn(
            'flex-1 pr-2 text-xs',
            accent ? 'text-white/90' : 'text-admin-muted',
          )}
        >
          {subtitle}
        </Text>
        <ArrowCircleButton onPress={onPress} />
      </View>
    </Pressable>
  );
};
