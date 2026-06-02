import type { AdminDashboard } from '@/src/features/admin/types/adminDashboard';
import { api } from '@/src/services/api';

export const fetchAdminDashboard = async (): Promise<AdminDashboard> => {
  const { data } = await api.get<AdminDashboard>('/admin/dashboard');
  return data;
};
