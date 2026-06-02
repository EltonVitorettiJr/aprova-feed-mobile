import { useMutation, useQueryClient } from '@tanstack/react-query';

import { saveAuthUser } from '@/src/services/authSessionService';
import { updateCurrentUser } from '@/src/services/userService';

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCurrentUser,
    onSuccess: async (user) => {
      await saveAuthUser(user);
      queryClient.setQueryData(['auth', 'user'], user);
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });
};
