type ElapsedSecondsRounding = 'floor' | 'round';

export const nowMs = () => Date.now();

export const getCurrentIsoTimestamp = () => new Date().toISOString();

export const getElapsedSeconds = (
  startTimeMs: number,
  {
    endTimeMs = nowMs(),
    rounding = 'round',
  }: {
    endTimeMs?: number;
    rounding?: ElapsedSecondsRounding;
  } = {}
) => {
  const elapsedSeconds = (endTimeMs - startTimeMs) / 1000;
  return rounding === 'floor'
    ? Math.floor(elapsedSeconds)
    : Math.round(elapsedSeconds);
};
