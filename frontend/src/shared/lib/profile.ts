import { formatDotDate, isValidDate, toDate } from '@/shared/lib/date';

export const toDigitsOnly = (value: string) => value.replace(/\D/g, '');

export const formatPhoneInput = (value: string) => {
  const digits = toDigitsOnly(value).slice(0, 11);

  if (digits.length > 7) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  }

  if (digits.length > 3) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  }

  return digits;
};

export const formatKoreanPhoneNumber = (phone?: string | null) => {
  if (!phone) return '-';

  const digits = toDigitsOnly(phone);
  if (digits.length === 11) {
    return `${digits.slice(0, 3)} - ${digits.slice(3, 7)} - ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `${digits.slice(0, 3)} - ${digits.slice(3, 6)} - ${digits.slice(6)}`;
  }

  return phone;
};

export const formatBirthDate = (birth?: string | null) => {
  if (!birth) return '-';

  const digits = toDigitsOnly(birth);
  if (digits.length === 8) {
    return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6)}`;
  }

  const date = toDate(birth);
  return isValidDate(date) ? formatDotDate(date) : birth;
};
