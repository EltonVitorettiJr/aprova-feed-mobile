import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { PostListItem } from '@/src/features/admin/components/PostListItem';
import { adminCopy } from '@/src/features/admin/config/adminCopy';
import type { LatestPostItem } from '@/src/features/admin/types/adminDashboard';

type LatestPostsSectionProps = {
  posts: LatestPostItem[];
  title?: string;
  viewAllLabel?: string;
  onPostPress?: (postId: string) => void;
  onViewAllPress?: () => void;
};

export const LatestPostsSection: React.FC<LatestPostsSectionProps> = ({
  posts,
  title = adminCopy.latestPosts.title,
  viewAllLabel = adminCopy.latestPosts.viewAll,
  onPostPress,
  onViewAllPress,
}) => {
  return (
    <View className="mt-2">
      <View className="mb-4 flex-row items-center justify-between">
        <Text className="text-lg font-bold text-admin-text">{title}</Text>
        <Pressable onPress={onViewAllPress} accessibilityRole="button">
          <Text className="text-xs font-semibold tracking-wide text-admin-muted">
            {viewAllLabel} {'>'}
          </Text>
        </Pressable>
      </View>

      {posts.map((post) => (
        <PostListItem key={post.id} post={post} onPress={onPostPress} />
      ))}
    </View>
  );
};
