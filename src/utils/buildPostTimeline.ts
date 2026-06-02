import type { ApiPostStatus, ClientPost } from '@/src/features/client/types/post';
import { formatPostDateLong } from '@/src/utils/postPresentation';

export type TimelineStep = {
  id: string;
  title: string;
  description?: string;
  dateLabel: string;
  completed: boolean;
  current: boolean;
};

function toDate(value?: string): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatStepDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function buildPostTimeline(post: ClientPost): TimelineStep[] {
  const createdAt = toDate(post.createdAt) ?? toDate(post.scheduled_date) ?? new Date();
  const updatedAt = toDate(post.updatedAt) ?? createdAt;
  const scheduledAt = toDate(post.scheduled_date);

  const events: Array<{
    id: string;
    at: Date;
    title: string;
    description?: string;
    completed: boolean;
  }> = [
    {
      id: 'created',
      at: createdAt,
      title: 'Post criado',
      description: 'Enviado para aprovação do cliente',
      completed: true,
    },
  ];

  if (post.status === 'ADJUSTMENT_NEEDED') {
    events.push({
      id: 'adjustment',
      at: updatedAt,
      title: 'Cliente solicitou ajuste',
      description: post.feedback,
      completed: true,
    });
    events.push({
      id: 'revision',
      at: updatedAt,
      title: 'Aguardando correção',
      description: 'Edite o post e reenvie ao cliente',
      completed: false,
    });
  } else if (post.status === 'APPROVED') {
    events.push({
      id: 'approved',
      at: updatedAt,
      title: 'Cliente aprovou o post',
      description: 'Conteúdo liberado para publicação',
      completed: true,
    });
  } else {
    events.push({
      id: 'pending',
      at: updatedAt,
      title: 'Aguardando aprovação do cliente',
      description: 'O cliente precisa revisar e aprovar',
      completed: false,
    });
  }

  if (scheduledAt) {
    const isPublished = scheduledAt.getTime() <= Date.now() && post.status === 'APPROVED';
    events.push({
      id: 'scheduled',
      at: scheduledAt,
      title: isPublished ? 'Publicação realizada' : 'Publicação prevista',
      description: formatPostDateLong(scheduledAt),
      completed: isPublished,
    });
  }

  const sorted = [...events].sort((a, b) => a.at.getTime() - b.at.getTime());
  const currentIndex = sorted.findIndex((step) => !step.completed);

  return sorted.map((step, index) => ({
    id: step.id,
    title: step.title,
    description: step.description,
    dateLabel: formatStepDate(step.at),
    completed: step.completed,
    current: currentIndex === -1 ? index === sorted.length - 1 : index === currentIndex,
  }));
}

export type AdminPostFilterSlug = 'pending' | 'approved' | 'adjustments';

export const ADMIN_FILTER_TO_STATUS: Record<AdminPostFilterSlug, ApiPostStatus> = {
  pending: 'PENDING',
  approved: 'APPROVED',
  adjustments: 'ADJUSTMENT_NEEDED',
};

export function isAdminPostFilterSlug(value: string): value is AdminPostFilterSlug {
  return value in ADMIN_FILTER_TO_STATUS;
}
