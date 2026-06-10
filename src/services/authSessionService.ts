import { api, setApiAuthToken } from '@/src/services/api';
import { deleteSecureItem, getSecureItem, setSecureItem } from '@/src/services/secureStorage';

const TOKEN_KEY = 'aprova_feed_token';
const USER_KEY = 'aprova_feed_user';

export type AuthUser = {
  _id: string;
  email: string;
  name: string;
  isAdmin: boolean;
};

type AuthResponse = {
  user: AuthUser;
  token: string;
};

const persistAuthUser = async (user: AuthUser): Promise<void> => {
  await setSecureItem(
    USER_KEY,
    JSON.stringify({ _id: user._id, email: user.email, name: user.name, isAdmin: user.isAdmin }),
  );
};

export const getStoredAuthUser = async (): Promise<AuthUser | null> => {
  const raw = await getSecureItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
};

export const restoreAuthSession = async (): Promise<string | null> => {
  const token = await getSecureItem(TOKEN_KEY);
  if (token) {
    setApiAuthToken(token);
  }
  return token;
};

export const signIn = async (email: string, password: string): Promise<AuthResponse> => {
  const { data } = await api.post<AuthResponse>('/auth/login', {
    email: email.trim().toLowerCase(),
    password,
  });

  await setSecureItem(TOKEN_KEY, data.token);
  await persistAuthUser(data.user);
  setApiAuthToken(data.token);
  return data;
};

export const registerClient = async (payload: {
  email: string;
  password: string;
  name: string;
}): Promise<void> => {
  await api.post('/auth/register', {
    email: payload.email.trim().toLowerCase(),
    password: payload.password,
    name: payload.name.trim(),
  });
};

const safeDelete = async (key: string): Promise<void> => {
  try {
    await deleteSecureItem(key);
  } catch {
    // Chave inexistente ou storage indisponível — segue com o logout.
  }
};

export const saveAuthUser = async (user: AuthUser): Promise<void> => {
  await persistAuthUser(user);
};

export const clearAuthSession = async (): Promise<void> => {
  await Promise.all([safeDelete(TOKEN_KEY), safeDelete(USER_KEY)]);
  setApiAuthToken(null);
};

export const signInWithGoogle = async (email: string, name: string, avatarUrl: string): Promise<AuthResponse> => {
  const { data } = await api.post<AuthResponse>('/google-login', { email, name, avatarUrl });

  await setSecureItem(TOKEN_KEY, data.token);

  await persistAuthUser(data.user);

  setApiAuthToken(data.token);

  return data;
};
