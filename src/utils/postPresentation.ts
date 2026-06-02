import type { ApiPostStatus, ClientPost } from '@/src/features/client/types/post';
import type { LatestPostItem, PostStatusLabel } from '@/src/features/admin/types/adminDashboard';

const STATUS_LABEL: Record<ApiPostStatus, PostStatusLabel> = {
  PENDING: 'PENDENTE',
  APPROVED: 'APROVADO',
  ADJUSTMENT_NEEDED: 'AJUSTE',
};

export function formatPostDate(date: string | Date): string {
  const value = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
  }).format(value);
}

export function formatPostDateLong(date: string | Date): string {
  const value = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(value);
}

export function mapPostStatusLabel(status: ApiPostStatus): PostStatusLabel {
  return STATUS_LABEL[status];
}

export function toLatestPostItem(post: ClientPost): LatestPostItem {
  return {
    id: post.id,
    title: post.caption,
    date: formatPostDate(post.scheduled_date),
    status: mapPostStatusLabel(post.status),
  };
}

export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}
