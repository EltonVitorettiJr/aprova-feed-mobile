import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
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
import { AdminScreenHeader } from '@/src/features/admin/components/AdminScreenHeader';
import { PostListItem } from '@/src/features/admin/components/PostListItem';
import { adminCopy } from '@/src/features/admin/config/adminCopy';
import { useAdminPostsByStatus } from '@/src/hooks/useAdminPostsByStatus';
import {
  ADMIN_FILTER_TO_STATUS,
  isAdminPostFilterSlug,
  type AdminPostFilterSlug,
} from '@/src/utils/buildPostTimeline';
import { colors } from '@/src/styles/colors';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';

const LIST_COPY: Record<
  AdminPostFilterSlug,
  { title: string; empty: string }
> = {
  pending: {
    title: adminCopy.postLists.pending,
    empty: adminCopy.postLists.pendingEmpty,
  },
  approved: {
    title: adminCopy.postLists.approved,
    empty: adminCopy.postLists.approvedEmpty,
  },
  adjustments: {
    title: adminCopy.postLists.adjustments,
    empty: adminCopy.postLists.adjustmentsEmpty,
  },
};

export const AdminPostsListScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { status: statusSlug } = useLocalSearchParams<{ status: string }>();
  const filterSlug = isAdminPostFilterSlug(statusSlug ?? '') ? statusSlug : 'pending';

  if (!isAdminPostFilterSlug(filterSlug)) {
    return <Text>Filtro de postagem inválido.</Text>; 
  }

  const apiStatus = ADMIN_FILTER_TO_STATUS[filterSlug];
  const copy = LIST_COPY[filterSlug];

  const { data: posts, isLoading, isError, error, isRefetching, refetch } =
    useAdminPostsByStatus(apiStatus);

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  const handleBack = useCallback(() => {
    router.back();
  }, []);

  const handlePostPress = useCallback((postId: string) => {
    router.push(`/(tabs)/post/${postId}`);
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
        <AdminScreenHeader title={copy.title} onBackPress={handleBack} />
        <AdminErrorState
          message={getApiErrorMessage(error, adminCopy.errors.dashboard)}
          onRetry={() => refetch()}
        />
      </View>
    );
  }

  const items = posts ?? [];

  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <AdminScreenHeader title={copy.title} onBackPress={handleBack} />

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
        {items.length === 0 ? (
          <Text className="text-center text-base text-admin-muted">{copy.empty}</Text>
        ) : (
          items.map((post) => (
            <PostListItem key={post.id} post={post} onPress={handlePostPress} />
          ))
        )}
      </ScrollView>
    </View>
  );
};
