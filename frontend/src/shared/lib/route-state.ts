export type RouteStateRecord = Record<string, unknown>;

export const isRouteStateRecord = (value: unknown): value is RouteStateRecord =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export const getRouteStateRecord = (
  state: unknown,
  key: string
): RouteStateRecord | undefined => {
  if (!isRouteStateRecord(state)) return undefined;

  const value = state[key];
  return isRouteStateRecord(value) ? value : undefined;
};

export const getRouteStateString = (state: unknown, key: string) => {
  if (!isRouteStateRecord(state)) return undefined;

  const value = state[key];
  return typeof value === 'string' ? value : undefined;
};

export const getRouteStatePathname = (
  state: unknown,
  key: string,
  fallback: string
) => getRouteStateString(getRouteStateRecord(state, key), 'pathname') ?? fallback;

export const getRouteStateNumber = (state: unknown, key: string) => {
  if (!isRouteStateRecord(state)) return undefined;

  const value = state[key];
  return typeof value === 'number' ? value : undefined;
};
