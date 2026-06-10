import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';

import { toast } from '@/src/components/toast';
import { useCreatePost } from '@/src/features/admin/hooks/useCreatePost';
import type { CreatePostDraft } from '@/src/features/admin/types/createPostDraft';
import { uploadImageFromUri } from '@/src/services/uploadService';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';

// Certifique-se de que o caminho do import está correto para onde você salvou o PostForm
import { PostForm } from '@/src/features/admin/components/postForm';

export const AdminCreatePostFlowScreen: React.FC = () => {
  const createPostMutation = useCreatePost();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCancel = useCallback(() => {
    router.back();
  }, []);

  const handleSubmit = useCallback(async (draft: CreatePostDraft) => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      // 1. Faz o upload da imagem
      const uploadedUrl = await uploadImageFromUri(draft.imageUri);

      // 2. Cria o post no banco de dados
      await createPostMutation.mutateAsync({
        clientId: draft.client.id,
        image_urls: [uploadedUrl],
        caption: draft.caption,
        scheduled_date: draft.scheduledDate,
      });

      // 3. Comemora e volta pra Home
      toast.success('Post criado com sucesso!');
      router.back();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Erro ao criar o post'));
    } finally {
      setIsSubmitting(false);
    }
  }, [createPostMutation, isSubmitting]);

  return (
    <PostForm 
      onSubmit={handleSubmit} 
      onCancel={handleCancel} 
      isSubmitting={isSubmitting} 
      // Não passamos o initialData, então o PostForm sabe que é para CRIAR um post novo
    />
  );
};