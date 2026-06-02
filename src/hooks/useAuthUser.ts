import { useQuery } from '@tanstack/react-query';

import { getStoredAuthUser } from '@/src/services/authSessionService';

export function useAuthUser() {
  return useQuery({
    queryKey: ['auth', 'user'],
    queryFn: getStoredAuthUser,
    staleTime: Infinity,
  });
}
