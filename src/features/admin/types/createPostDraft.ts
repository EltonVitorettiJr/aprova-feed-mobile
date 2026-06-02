import type { ClientOption } from '@/src/features/admin/types/client';

export type CreatePostDraft = {
  client: ClientOption;
  imageUri: string;
  caption: string;
  scheduledDate: string;
};
