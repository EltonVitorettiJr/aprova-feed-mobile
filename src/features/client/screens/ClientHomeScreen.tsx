import { router } from 'expo-router';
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
import { LatestPostsSection } from '@/src/features/admin/components/LatestPostsSection';
import { SummaryStatCard } from '@/src/features/admin/components/SummaryStatCard';
import { ClientHeader } from '@/src/features/client/components/ClientHeader';
import { clientCopy } from '@/src/features/client/config/clientCopy';
import { useClientDashboard } from '@/src/hooks/useClientDashboard';
import { colors } from '@/src/styles/colors';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';

export const ClientHomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const summarySectionHeight = windowHeight * 0.5;
  const { data, isLoading, isError, error, isRefetching, refetch } = useClientDashboard();

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  const handlePostPress = useCallback((postId: string) => {
    router.push(`/(client)/post/${postId}`);
  }, []);

  const handlePendingPress = useCallback(() => {
    router.push('/(client)/pending');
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
        <ClientHeader />
        <AdminErrorState
          message={getApiErrorMessage(error, clientCopy.errors.dashboard)}
          onRetry={handleRefresh}
        />
      </View>
    );
  }

  const { summary, latestPosts } = data;

  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <ClientHeader />

      <View
        className="mt-10 flex-row gap-3 px-5 pb-4"
        style={{ height: summarySectionHeight }}
      >
        <View className="flex-1 gap-3">
          <View className="flex-1">
            <SummaryStatCard
              title={clientCopy.summary.pending}
              subtitle={summary.pending.subtitle}
              badgeCount={summary.pending.count}
              accent
              onPress={handlePendingPress}
            />
          </View>
          <View className="flex-1">
            <SummaryStatCard
              title={clientCopy.summary.adjustments}
              subtitle={summary.adjustments.subtitle}
            />
          </View>
        </View>
        <View className="flex-1">
          <SummaryStatCard
            title={clientCopy.summary.approved}
            subtitle={summary.approved.subtitle}
          />
        </View>
      </View>

      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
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
          title={clientCopy.latestPosts.title}
          viewAllLabel={clientCopy.latestPosts.viewAll}
          onPostPress={handlePostPress}
          onViewAllPress={handlePendingPress}
        />
      </ScrollView>
    </View>
  );
};
