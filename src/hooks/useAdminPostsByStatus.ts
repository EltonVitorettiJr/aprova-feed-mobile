import { useQuery } from '@tanstack/react-query';

import type { ApiPostStatus } from '@/src/features/client/types/post';
import { fetchPosts } from '@/src/services/postService';
import { toLatestPostItem } from '@/src/utils/postPresentation';

export const useAdminPostsByStatus = (status: ApiPostStatus) => {
  return useQuery({
    queryKey: ['admin', 'posts', status],
    queryFn: async () => {
      const posts = await fetchPosts(status);
      return posts.map(toLatestPostItem);
    },
  });
};
