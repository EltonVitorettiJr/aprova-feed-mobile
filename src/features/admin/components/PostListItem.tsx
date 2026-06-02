import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { ArrowCircleButton } from '@/src/features/admin/components/ArrowCircleButton';
import type { LatestPostItem } from '@/src/features/admin/types/adminDashboard';
import { cn } from '@/src/utils/cn';

type PostListItemProps = {
  post: LatestPostItem;
  onPress?: (postId: string) => void;
};

const statusContainerClass: Record<LatestPostItem['status'], string> = {
  PENDENTE: 'bg-admin-pending',
  AJUSTE: 'bg-admin-adjustment',
  APROVADO: 'bg-admin-approved-row',
};

const statusTextClass: Record<LatestPostItem['status'], string> = {
  PENDENTE: 'text-admin-primaryText',
  AJUSTE: 'text-admin-primaryText',
  APROVADO: 'text-admin-text',
};

export const PostListItem: React.FC<PostListItemProps> = ({ post, onPress }) => {
  return (
    <Pressable
      className={cn(
        'mb-3 flex-row items-center justify-between rounded-2xl px-4 py-4',
        statusContainerClass[post.status],
      )}
      onPress={() => onPress?.(post.id)}
      accessibilityRole="button"
      accessibilityLabel={`${post.title}, ${post.date}, ${post.status}`}
    >
      <View className="mr-3 flex-1">
        <Text className={cn('text-base font-semibold', statusTextClass[post.status])}>
          {post.title}
        </Text>
        <Text
          className={cn(
            'mt-1 text-sm',
            statusTextClass[post.status],
            post.status === 'APROVADO' && 'opacity-80',
          )}
        >
          {post.date} • {post.status}
        </Text>
      </View>
      <ArrowCircleButton onPress={() => onPress?.(post.id)} />
    </Pressable>
  );
};
