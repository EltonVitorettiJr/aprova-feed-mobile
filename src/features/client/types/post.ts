export type ApiPostStatus = 'PENDING' | 'APPROVED' | 'ADJUSTMENT_NEEDED';

export type ClientPost = {
  id: string;
  caption: string;
  image_urls: string[];
  scheduled_date: string;
  status: ApiPostStatus;
  feedback?: string;
  video_script?: string;
  createdAt?: string;
  updatedAt?: string;
  clientId?: string;
};

export type ClientDashboardSummary = {
  pending: { count: number; subtitle: string };
  approved: { count: number; subtitle: string };
  adjustments: { count: number; subtitle: string };
};

export type ClientDashboard = {
  summary: ClientDashboardSummary;
  latestPosts: {
    id: string;
    title: string;
    date: string;
    status: 'PENDENTE' | 'AJUSTE' | 'APROVADO';
  }[];
};

export type UpdatePostStatusPayload = {
  postId: string;
  status: ApiPostStatus;
  feedback?: string;
};
