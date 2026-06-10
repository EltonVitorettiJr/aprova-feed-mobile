import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, StatusBar, View } from 'react-native';

import { toast } from '@/src/components/toast';
import { AdminErrorState } from '@/src/features/admin/components/AdminErrorState';
import { PostForm } from '@/src/features/admin/components/postForm';
import { useAdminPost } from '@/src/hooks/useAdminPost';
import type { CreatePostDraft } from '@/src/features/admin/types/createPostDraft';
import { uploadImageFromUri } from '@/src/services/uploadService';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';
import { colors } from '@/src/styles/colors';
import { adminPatchPost } from '@/src/services/postService';

export const AdminEditPostScreen: React.FC = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const postId = typeof id === 'string' ? id : '';

  const { data: post, isLoading, isError, error, refetch } = useAdminPost(postId);
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCancel = useCallback(() => {
    router.back();
  }, []);

  const handleSubmit = useCallback(async (draft: CreatePostDraft) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      let finalImageUrl = draft.imageUri;

      // Se a URI não começar com "http", significa que o usuário escolheu uma foto NOVA da galeria.
      // Se começar com "http", ele não mexeu na foto, então não precisamos fazer upload de novo!
      if (draft.imageUri && !draft.imageUri.startsWith('http')) {
        finalImageUrl = await uploadImageFromUri(draft.imageUri);
      }

      await adminPatchPost(postId, { 
        caption: draft.caption,
        clientId: draft.client.id,
        image_urls: [finalImageUrl],
        scheduled_date: draft.scheduledDate,
        status: "PENDING",
       });

      toast.success('Post editado com sucesso!');
      router.back();
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Erro ao editar o post'));
    } finally {
      setIsSubmitting(false);
    }
  }, [postId, isSubmitting]);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <ActivityIndicator color={colors.textOnDark} size="large" />
      </View>
    );
  }

  if (isError || !post) {
    return (
      <View className="flex-1 bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <AdminErrorState message={getApiErrorMessage(error, 'Erro ao carregar o post')} onRetry={() => refetch()} />
      </View>
    );
  }

  // 3. A MÁGICA FINAL: Entrega os dados pro formulário se auto-preencher!
  return (
    <PostForm
      initialData={post} 
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      isSubmitting={isSubmitting}
    />
  );
};