import { router, useFocusEffect } from 'expo-router';
import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StatusBar,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdminErrorState } from '@/src/features/admin/components/AdminErrorState';
import { AdminFab } from '@/src/features/admin/components/AdminFab';
import { AdminHeader } from '@/src/features/admin/components/AdminHeader';
import { LatestPostsSection } from '@/src/features/admin/components/LatestPostsSection';
import { SummaryStatCard } from '@/src/features/admin/components/SummaryStatCard';
import { adminCopy } from '@/src/features/admin/config/adminCopy';
import { useAdminDashboard } from '@/src/features/admin/hooks/useAdminDashboard';
import { colors } from '@/src/styles/colors';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';

export const AdminHomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const summarySectionHeight = windowHeight * 0.5;
  const { data, isLoading, isError, error, isRefetching, refetch } = useAdminDashboard();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  const handleCreatePost = useCallback(() => {
    router.push('/(tabs)/create-post');
  }, []);

  const handlePostPress = useCallback((postId: string) => {
    router.push(`/(tabs)/post/${postId}`);
  }, []);

  const handlePendingList = useCallback(() => {
    router.push('/(tabs)/posts/pending');
  }, []);

  const handleAdjustmentsList = useCallback(() => {
    router.push('/(tabs)/posts/adjustments');
  }, []);

  const handleApprovedList = useCallback(() => {
    router.push('/(tabs)/posts/approved');
  }, []);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <ActivityIndicator color={colors.textOnDark} size="large" />
      </View>
    );
  }

  if (isError || !data) {
    return (
      <View className="flex-1 bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <AdminHeader />
        <AdminErrorState
          message={getApiErrorMessage(error, adminCopy.errors.dashboard)}
          onRetry={handleRefresh}
        />
      </View>
    );
  }

  const { summary, latestPosts } = data;

  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <AdminHeader />

      <View
        className="flex-row gap-3 px-5 pb-4 mt-10"
        style={{ height: summarySectionHeight }}
      >
        <View className="flex-1 gap-3">
          <View className="flex-1">
            <SummaryStatCard
              title={adminCopy.summary.pending}
              subtitle={summary.pending.subtitle}
              badgeCount={summary.pending.count}
              accent
              onPress={handlePendingList}
            />
          </View>
          <View className="flex-1">
            <SummaryStatCard
              title={adminCopy.summary.adjustments}
              subtitle={summary.adjustments.subtitle}
              badgeCount={summary.adjustments.count}
              onPress={handleAdjustmentsList}
            />
          </View>
        </View>
        <View className="flex-1">
          <SummaryStatCard
            title={adminCopy.summary.approved}
            subtitle={summary.approved.subtitle}
            onPress={handleApprovedList}
          />
        </View>
      </View>

      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: insets.bottom + 160 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={handleRefresh}
            tintColor={colors.textOnDark}
          />
        }
      >
        <LatestPostsSection
          posts={latestPosts}
          onPostPress={handlePostPress}
          onViewAllPress={handlePendingList}
        />
      </ScrollView>

      <AdminFab onPress={handleCreatePost} />
    </View>
  );
};
