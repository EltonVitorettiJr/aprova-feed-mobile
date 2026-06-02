import { useQuery } from '@tanstack/react-query';

import { fetchClients } from '@/src/services/clientsService';

export const useClients = () => {
  return useQuery({
    queryKey: ['admin', 'clients'],
    queryFn: fetchClients,
    staleTime: 1000 * 60 * 5,
  });
};
