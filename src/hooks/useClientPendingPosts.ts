import { useQuery } from '@tanstack/react-query';

import { fetchPosts } from '@/src/services/postService';
import { toLatestPostItem } from '@/src/utils/postPresentation';

export const useClientPendingPosts = () => {
  return useQuery({
    queryKey: ['client', 'posts', 'pending'],
    queryFn: async () => {
      const posts = await fetchPosts('PENDING');
      return posts.map(toLatestPostItem);
    },
  });
};
