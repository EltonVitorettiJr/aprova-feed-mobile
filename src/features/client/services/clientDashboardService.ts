import type { ClientDashboard, ClientPost } from '@/src/features/client/types/post';
import { fetchPosts } from '@/src/services/postService';
import { toLatestPostItem } from '@/src/utils/postPresentation';

function buildSummary(posts: ClientPost[]): ClientDashboard['summary'] {
  const pendingCount = posts.filter((post) => post.status === 'PENDING').length;
  const approvedCount = posts.filter((post) => post.status === 'APPROVED').length;
  const adjustmentsCount = posts.filter((post) => post.status === 'ADJUSTMENT_NEEDED').length;

  return {
    pending: {
      count: pendingCount,
      subtitle: `${pendingCount} aguardando sua revisão`,
    },
    approved: {
      count: approvedCount,
      subtitle: `${approvedCount} aprovados por você`,
    },
    adjustments: {
      count: adjustmentsCount,
      subtitle: `${adjustmentsCount} com ajuste pedido`,
    },
  };
}

export const fetchClientDashboard = async (): Promise<ClientDashboard> => {
  const posts = await fetchPosts();

  return {
    summary: buildSummary(posts),
    latestPosts: posts.slice(0, 10).map(toLatestPostItem),
  };
};
