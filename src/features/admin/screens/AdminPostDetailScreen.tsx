import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdminErrorState } from '@/src/features/admin/components/AdminErrorState';
import { AdminScreenHeader } from '@/src/features/admin/components/AdminScreenHeader';
import { PostTimeline } from '@/src/features/admin/components/PostTimeline';
import { adminCopy } from '@/src/features/admin/config/adminCopy';
import { useClients } from '@/src/features/admin/hooks/useClients';
import { useAdminPost } from '@/src/hooks/useAdminPost';
import { buildPostTimeline } from '@/src/utils/buildPostTimeline';
import { mapPostStatusLabel } from '@/src/utils/postPresentation';
import { colors } from '@/src/styles/colors';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';
import { Feather } from '@expo/vector-icons';
import { deletePost } from '@/src/services/postService';
import { toast } from '@/src/components/toast';

export const AdminPostDetailScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const postId = typeof id === 'string' ? id : '';
  const { data: post, isLoading, isError, error, refetch } = useAdminPost(postId);
  const { data: clients } = useClients();

  const handleBack = useCallback(() => {
    router.back();
  }, []);

  const handleDelete = useCallback(() => {
  Alert.alert(
    'Excluir Post',
    'Tem certeza que deseja excluir este post? Esta ação não pode ser desfeita.',
    [
      { text: 'Cancelar', style: 'cancel' },
      { 
        text: 'Excluir', 
        style: 'destructive', 
        onPress: async () => {
          await deletePost(postId);

          toast.success('Post excluído com sucesso!');

          router.back();
        } 
      }
    ]
  );
}, [postId]);

  const handleEdit = useCallback(() => {
    router.push({
      pathname: '/(tabs)/edit/[id]',
      params: { id: postId }
    });
  }, [postId]);

  const clientName = useMemo(() => {
    if (!post?.clientId || !clients) return undefined;
    return clients.find((client) => client.id === post.clientId)?.name;
  }, [clients, post?.clientId]);

  const timelineSteps = useMemo(
    () => (post ? buildPostTimeline(post) : []),
    [post],
  );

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
        <AdminScreenHeader title={adminCopy.postDetail.title} onBackPress={handleBack} />
        <AdminErrorState
          message={getApiErrorMessage(error, adminCopy.errors.dashboard)}
          onRetry={() => refetch()}
        />
      </View>
    );
  }

  if (!post) {
    return (
      <View className="flex-1 bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <AdminScreenHeader title={adminCopy.postDetail.title} onBackPress={handleBack} />
        <AdminErrorState message={adminCopy.postDetail.notFound} onRetry={handleBack} />
      </View>
    );
  }

  const imageUrl = post.image_urls[0];
  const statusLabel = mapPostStatusLabel(post.status);

  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <View className="relative justify-end">
        <AdminScreenHeader title={adminCopy.postDetail.title} onBackPress={handleBack} />
        
        <Pressable 
          onPress={handleDelete} 
          hitSlop={15}
          className="absolute right-5 bottom-4" 
        >
          <Feather name="trash-2" size={24} color="#D32F2F" />
        </Pressable>
      </View>

      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="rounded-2xl bg-admin-surface p-4">
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={{ width: '100%', height: 200, borderRadius: 12 }}
              resizeMode="cover"
              accessibilityLabel="Imagem do post"
            />
          ) : null}
          <Text className="mt-3 text-lg font-bold text-admin-text" numberOfLines={3}>
            {post.caption}
          </Text>
          {clientName ? (
            <Text className="mt-1 text-sm text-admin-muted">
              {adminCopy.postDetail.clientLabel}: {clientName}
            </Text>
          ) : null}
          <View className="relative justify-end">
            <View className="mt-3 self-start rounded-full bg-admin-background px-3 py-1">
              <Text className="text-xs font-semibold text-admin-text">{statusLabel}</Text>
            </View>

            <Pressable 
              onPress={handleEdit} 
              hitSlop={15}
              className="absolute right-5 bottom-3"
            >
              <Feather name="edit" size={24} color="#7a9482" />
            </Pressable>
          </View>
        </View>

        <Text className="mb-2 mt-6 text-lg font-bold text-admin-text">
          {adminCopy.postDetail.timelineTitle}
        </Text>
        <PostTimeline steps={timelineSteps} />
      </ScrollView>
    </View>
  );
};
