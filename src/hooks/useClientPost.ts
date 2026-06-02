import { useQuery } from '@tanstack/react-query';

import { fetchPosts } from '@/src/services/postService';

export const useClientPost = (postId: string) => {
  return useQuery({
    queryKey: ['client', 'posts', postId],
    queryFn: async () => {
      const posts = await fetchPosts();
      return posts.find((post) => post.id === postId) ?? null;
    },
    enabled: Boolean(postId),
  });
};
