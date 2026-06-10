import type { CreatePostPayload, UpdatePostPayload } from '@/src/features/admin/types/client';
import type { ApiPostStatus, ClientPost } from '@/src/features/client/types/post';
import { api } from '@/src/services/api';
import { resolveImageUrl } from '@/src/utils/resolveImageUrl';

type PostApiRecord = {
  _id: string;
  clientId?: string;
  caption: string;
  image_urls: string[];
  scheduled_date: string;
  status: ApiPostStatus;
  feedback?: string;
  video_script?: string;
  createdAt?: string;
  updatedAt?: string;
};

function mapPostRecord(record: PostApiRecord): ClientPost {
  return {
    id: record._id,
    caption: record.caption,
    image_urls: record.image_urls
      .map((url) => resolveImageUrl(url))
      .filter((url): url is string => Boolean(url)),
    scheduled_date: record.scheduled_date,
    status: record.status,
    feedback: record.feedback,
    video_script: record.video_script,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    clientId: record.clientId,
  };
}

export const createPost = async (payload: CreatePostPayload): Promise<void> => {
  await api.post('/post', payload);
};

export const fetchPosts = async (status?: ApiPostStatus): Promise<ClientPost[]> => {
  const { data } = await api.get<PostApiRecord[]>('/post', {
    params: status ? { status } : undefined,
  });
  return data.map(mapPostRecord);
};

export const updatePost = async (
  postId: string,
  body: { status?: ApiPostStatus; feedback?: string },
): Promise<ClientPost> => {
  const { data } = await api.patch<PostApiRecord>(`/post/${postId}`, body);
  return mapPostRecord(data);
};

export const adminPatchPost = async (postId: string, body: UpdatePostPayload): Promise<ClientPost> => {
  const { data } = await api.patch<PostApiRecord>(`/post/${postId}`, body);
  return mapPostRecord(data);
}

export const deletePost = async (postId: string): Promise<void> => {
  await api.delete(`/post/${postId}`);
}
