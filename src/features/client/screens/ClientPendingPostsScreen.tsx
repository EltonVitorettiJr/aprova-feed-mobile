import { router, useFocusEffect } from 'expo-router';
import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdminErrorState } from '@/src/features/admin/components/AdminErrorState';
import { PostListItem } from '@/src/features/admin/components/PostListItem';
import { ClientPostHeader } from '@/src/features/client/components/ClientPostHeader';
import { clientCopy } from '@/src/features/client/config/clientCopy';
import { useClientPendingPosts } from '@/src/hooks/useClientPendingPosts';
import { colors } from '@/src/styles/colors';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';

export const ClientPendingPostsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { data: posts, isLoading, isError, error, isRefetching, refetch } = useClientPendingPosts();

  const handleBack = useCallback(() => {
    router.back();
  }, []);

  const handlePostPress = useCallback((postId: string) => {
    router.push(`/(client)/post/${postId}`);
  }, []);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <ActivityIndicator color={colors.textOnDark} size="large" />
      </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <ClientPostHeader title={clientCopy.pendingList.title} onBackPress={handleBack} />
        <AdminErrorState
          message={getApiErrorMessage(error, clientCopy.errors.dashboard)}
          onRetry={() => refetch()}
        />
      </View>
    );
  }

  const pendingPosts = posts ?? [];

  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <ClientPostHeader title={clientCopy.pendingList.title} onBackPress={handleBack} />

      <ScrollView
        className="flex-1 px-5 pt-4"
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => refetch()}
            tintColor={colors.textOnDark}
          />
        }
      >
        {pendingPosts.length === 0 ? (
          <Text className="text-center text-base text-admin-muted">
            {clientCopy.pendingList.empty}
          </Text>
        ) : (
          pendingPosts.map((post) => (
            <PostListItem key={post.id} post={post} onPress={handlePostPress} />
          ))
        )}
      </ScrollView>
    </View>
  );
};
