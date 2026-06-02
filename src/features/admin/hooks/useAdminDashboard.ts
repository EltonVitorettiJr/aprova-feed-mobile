import { useQuery } from '@tanstack/react-query';

import { fetchAdminDashboard } from '@/src/services/adminDashboardService';

export const useAdminDashboard = () => {
  return useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: fetchAdminDashboard,
    staleTime: 1000 * 60 * 2,
  });
};
