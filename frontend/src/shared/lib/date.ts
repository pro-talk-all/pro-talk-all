type DateTimeArray = [number, number, number, number?, number?, number?];

const pad2 = (value: number) => String(value).padStart(2, '0');

const KOREAN_DATE_TIME_OPTIONS: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
};

export const toDate = (value: Date | string | DateTimeArray) => {
  if (value instanceof Date) {
    return value;
  }

  if (Array.isArray(value)) {
    const [year, month, day, hour = 0, minute = 0, second = 0] = value;
    return new Date(year, month - 1, day, hour, minute, second);
  }

  return new Date(value);
};

export const isValidDate = (date: Date) => !Number.isNaN(date.getTime());

export const toTimestamp = (value?: Date | string | DateTimeArray | null) => {
  if (!value) return 0;

  const date = toDate(value);
  return isValidDate(date) ? date.getTime() : 0;
};

export const compareDateDesc = (
  left?: Date | string | DateTimeArray | null,
  right?: Date | string | DateTimeArray | null
) => toTimestamp(right) - toTimestamp(left);

export const isSameCalendarDate = (left: Date, right: Date) =>
  left.getFullYear() === right.getFullYear()
  && left.getMonth() === right.getMonth()
  && left.getDate() === right.getDate();

export const formatDotDate = (date: Date) =>
  `${date.getFullYear()}.${pad2(date.getMonth() + 1)}.${pad2(date.getDate())}`;

export const formatDotDateValue = (
  value?: Date | string | DateTimeArray | null,
  {
    fallback = '-',
    invalidFallback,
  }: {
    fallback?: string;
    invalidFallback?: string;
  } = {}
) => {
  if (!value) return fallback;

  const date = toDate(value);
  return isValidDate(date) ? formatDotDate(date) : invalidFallback ?? String(value);
};

export const formatIsoDate = (date: Date) =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;

export const formatDotYearMonth = (date: Date) =>
  `${date.getFullYear()}. ${pad2(date.getMonth() + 1)}`;

export const formatKoreanDate = (date: Date) =>
  `${date.getFullYear()}년 ${pad2(date.getMonth() + 1)}월 ${pad2(date.getDate())}일`;

export const formatKoreanDateTimeValue = (
  value?: Date | string | DateTimeArray | null,
  {
    fallback = '-',
    invalidFallback,
  }: {
    fallback?: string;
    invalidFallback?: string;
  } = {}
) => {
  if (!value) return fallback;

  const date = toDate(value);
  return isValidDate(date)
    ? date.toLocaleString('ko-KR', KOREAN_DATE_TIME_OPTIONS)
    : invalidFallback ?? String(value);
};

export const formatLocalDateTime = (date: Date) =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}T${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
