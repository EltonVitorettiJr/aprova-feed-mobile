import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { CreatePostPayload } from '@/src/features/admin/types/client';
import { createPost } from '@/src/services/postService';

export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePostPayload) => createPost(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
    },
  });
};
