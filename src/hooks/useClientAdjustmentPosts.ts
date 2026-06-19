import { useQuery } from '@tanstack/react-query';

import { fetchPosts } from '@/src/services/postService';
import { toLatestPostItem } from '@/src/utils/postPresentation';

export const useClientAdjustmentPosts = () => {
  return useQuery({
    queryKey: ['client', 'posts', 'adjustment'],
    queryFn: async () => {
      const posts = await fetchPosts('ADJUSTMENT_NEEDED');
      return posts.map(toLatestPostItem);
    },
  });
};
