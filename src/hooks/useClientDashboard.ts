import { useQuery } from '@tanstack/react-query';

import { fetchClientDashboard } from '@/src/features/client/services/clientDashboardService';

export const useClientDashboard = () => {
  return useQuery({
    queryKey: ['client', 'dashboard'],
    queryFn: fetchClientDashboard,
  });
};
