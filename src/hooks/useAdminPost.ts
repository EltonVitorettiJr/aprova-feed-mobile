import { useQuery } from '@tanstack/react-query';

import { fetchPosts } from '@/src/services/postService';

export const useAdminPost = (postId: string) => {
  return useQuery({
    queryKey: ['admin', 'post', postId],
    queryFn: async () => {
      const posts = await fetchPosts();
      return posts.find((post) => post.id === postId) ?? null;
    },
    enabled: Boolean(postId),
  });
};
