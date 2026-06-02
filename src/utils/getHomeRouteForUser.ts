import type { AuthUser } from '@/src/services/authSessionService';

export type AppHomeRoute = '/(tabs)' | '/(client)';

export const getHomeRouteForUser = (user: AuthUser): AppHomeRoute =>
  user.isAdmin ? '/(tabs)' : '/(client)';
