import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdminErrorState } from '@/src/features/admin/components/AdminErrorState';
import { Button } from '@/src/components/Button';
import { dialog } from '@/src/components/dialog';
import { toast } from '@/src/components/toast';
import { ClientPostHeader } from '@/src/features/client/components/ClientPostHeader';
import { SocialPostPreview } from '@/src/features/client/components/SocialPostPreview';
import { clientCopy } from '@/src/features/client/config/clientCopy';
import { useClientPost } from '@/src/hooks/useClientPost';
import { useUpdatePostStatus } from '@/src/hooks/useUpdatePostStatus';
import { useAuthUser } from '@/src/hooks/useAuthUser';
import { colors } from '@/src/styles/colors';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';

export const ClientPostDetailScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const postId = typeof id === 'string' ? id : '';
  const { data: user } = useAuthUser();
  const { data: post, isLoading, isError, error, refetch } = useClientPost(postId);
  const updatePostMutation = useUpdatePostStatus();
  const [showAdjustmentModal, setShowAdjustmentModal] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleBack = useCallback(() => {
    router.back();
  }, []);

  const handleApprove = useCallback(() => {
    if (!post) return;

    dialog.confirm({
      title: clientCopy.postDetail.approveConfirmTitle,
      message: clientCopy.postDetail.approveConfirmMessage,
      confirmLabel: clientCopy.postDetail.approveConfirmButton,
      cancelLabel: 'Cancelar',
      onConfirm: async () => {
        try {
          await updatePostMutation.mutateAsync({
            postId: post.id,
            status: 'APPROVED',
          });
          toast.success(clientCopy.postDetail.approveSuccess);
          router.back();
        } catch (mutationError) {
          toast.error(
            getApiErrorMessage(mutationError, clientCopy.postDetail.actionError),
          );
        }
      },
    });
  }, [post, updatePostMutation]);

  const handleSubmitAdjustment = useCallback(async () => {
    if (!post) return;

    const trimmedFeedback = feedback.trim();
    if (!trimmedFeedback) {
      toast.warning(clientCopy.postDetail.adjustmentValidation);
      return;
    }

    try {
      await updatePostMutation.mutateAsync({
        postId: post.id,
        status: 'ADJUSTMENT_NEEDED',
        feedback: trimmedFeedback,
      });
      setShowAdjustmentModal(false);
      setFeedback('');
      toast.success(clientCopy.postDetail.adjustmentSuccess);
      router.back();
    } catch (mutationError) {
      toast.error(getApiErrorMessage(mutationError, clientCopy.postDetail.actionError));
    }
  }, [feedback, post, updatePostMutation]);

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
        <ClientPostHeader onBackPress={handleBack} />
        <AdminErrorState
          message={getApiErrorMessage(error, clientCopy.errors.dashboard)}
          onRetry={() => refetch()}
        />
      </View>
    );
  }

  if (!post) {
    return (
      <View className="flex-1 bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <ClientPostHeader onBackPress={handleBack} />
        <AdminErrorState message={clientCopy.postDetail.notFound} onRetry={handleBack} />
      </View>
    );
  }

  const authorName = user?.name ?? 'Você';
  const imageUrl = post.image_urls[0];
  const isPending = post.status === 'PENDING';
  const statusMessage =
    post.status === 'APPROVED'
      ? clientCopy.postDetail.statusApproved
      : post.status === 'ADJUSTMENT_NEEDED'
        ? clientCopy.postDetail.statusAdjustment
        : clientCopy.postDetail.statusPending;

  const bottomBarPadding = insets.bottom + 12;

  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <ClientPostHeader onBackPress={handleBack} />

      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{
          paddingBottom: isPending ? bottomBarPadding + 140 : insets.bottom + 24,
          paddingTop: 8,
        }}
        showsVerticalScrollIndicator={false}
      >
        {imageUrl ? (
          <SocialPostPreview
            authorName={authorName}
            caption={post.caption}
            imageUrl={imageUrl}
            scheduledDate={post.scheduled_date}
          />
        ) : (
          <View className="rounded-2xl border border-admin-border bg-admin-surface px-4 py-8">
            <Text className="text-center text-admin-muted">Este post não possui imagem.</Text>
          </View>
        )}

        <Text className="mt-5 text-sm text-admin-muted">{statusMessage}</Text>

        {post.feedback ? (
          <View className="mt-4 rounded-xl bg-admin-surface px-4 py-3">
            <Text className="text-xs font-semibold text-admin-muted">
              {clientCopy.postDetail.feedbackLabel}
            </Text>
            <Text className="mt-1 text-sm text-admin-text">{post.feedback}</Text>
          </View>
        ) : null}
      </ScrollView>

      {isPending ? (
        <View
          className="absolute bottom-0 left-0 right-0 border-t border-admin-border bg-admin-background px-5 pt-3"
          style={{ paddingBottom: bottomBarPadding }}
        >
          <Button
            label={clientCopy.postDetail.approve}
            onPress={handleApprove}
            loading={updatePostMutation.isPending}
          />
          <Pressable
            className="mt-3 min-h-[52px] items-center justify-center rounded-full border border-admin-border bg-admin-surface px-6 py-4"
            onPress={() => setShowAdjustmentModal(true)}
            disabled={updatePostMutation.isPending}
            accessibilityRole="button"
            accessibilityLabel={clientCopy.postDetail.requestAdjustment}
          >
            <Text className="font-semibold text-admin-text">
              {clientCopy.postDetail.requestAdjustment}
            </Text>
          </Pressable>
        </View>
      ) : null}

      <Modal
        visible={showAdjustmentModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowAdjustmentModal(false)}
      >
        <Pressable
          className="flex-1 justify-end bg-black/60"
          onPress={() => setShowAdjustmentModal(false)}
        >
          <Pressable
            className="rounded-t-3xl bg-admin-surface px-5 pb-8 pt-5"
            style={{ paddingBottom: insets.bottom + 20 }}
            onPress={(event) => event.stopPropagation()}
          >
            <Text className="mb-3 text-lg font-bold text-admin-text">
              {clientCopy.postDetail.requestAdjustment}
            </Text>
            <TextInput
              className="min-h-[120px] rounded-xl border border-admin-border bg-admin-background px-4 py-3 text-base text-admin-text"
              placeholder={clientCopy.postDetail.adjustmentPlaceholder}
              placeholderTextColor={colors.textMuted}
              value={feedback}
              onChangeText={setFeedback}
              multiline
              textAlignVertical="top"
            />
            <View className="mt-4 gap-3">
              <Button
                label={clientCopy.postDetail.adjustmentConfirm}
                onPress={handleSubmitAdjustment}
                loading={updatePostMutation.isPending}
              />
              <Pressable
                className="items-center py-2"
                onPress={() => setShowAdjustmentModal(false)}
                accessibilityRole="button"
              >
                <Text className="font-medium text-admin-muted">
                  {clientCopy.postDetail.adjustmentCancel}
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};
