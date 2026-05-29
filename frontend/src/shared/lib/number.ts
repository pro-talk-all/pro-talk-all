export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const clampPercent = (value: number | null | undefined) => clamp(value ?? 0, 0, 100);
