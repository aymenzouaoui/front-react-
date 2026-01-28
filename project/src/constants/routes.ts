/**
 * Chemins et noms de routes de l'application
 */
export const ROUTES = {
  LANDING: '/',
  HOME: '/home',
} as const;

export type RouteKey = keyof typeof ROUTES;
