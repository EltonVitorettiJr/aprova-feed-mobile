export type PostStatusLabel = 'PENDENTE' | 'AJUSTE' | 'APROVADO';

export type SummaryMetric = {
  count: number;
  subtitle: string;
};

export type AdminDashboardSummary = {
  pending: SummaryMetric;
  adjustments: SummaryMetric;
  approved: SummaryMetric;
};

export type LatestPostItem = {
  id: string;
  title: string;
  date: string;
  status: PostStatusLabel;
};

export type AdminDashboard = {
  summary: AdminDashboardSummary;
  latestPosts: LatestPostItem[];
};
