import type { ClientOption } from '@/src/features/admin/types/client';
import { api } from '@/src/services/api';

type ApiUser = {
  _id: string;
  name: string;
  email: string;
  isAdmin: boolean;
};

export const fetchClients = async (): Promise<ClientOption[]> => {
  const { data } = await api.get<ApiUser[]>('/user');

  return data
    .filter((user) => !user.isAdmin)
    .map((user) => ({
      id: user._id,
      name: user.name,
      email: user.email,
    }));
};
