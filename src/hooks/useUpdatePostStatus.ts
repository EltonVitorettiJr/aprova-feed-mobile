import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { UpdatePostStatusPayload } from '@/src/features/client/types/post';
import { updatePost } from '@/src/services/postService';

export const useUpdatePostStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, status, feedback }: UpdatePostStatusPayload) =>
      updatePost(postId, { status, feedback }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['client'] });
    },
  });
};
