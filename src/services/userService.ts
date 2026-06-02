import type { AuthUser } from '@/src/services/authSessionService';
import { api } from '@/src/services/api';

export const fetchCurrentUser = async (): Promise<AuthUser> => {
  const { data } = await api.get<AuthUser>('/user/me');
  return data;
};

export const updateCurrentUser = async (payload: {
  name?: string;
  email?: string;
}): Promise<AuthUser> => {
  const { data } = await api.patch<AuthUser>('/user/me', payload);
  return data;
};
