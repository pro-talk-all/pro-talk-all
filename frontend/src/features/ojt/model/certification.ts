import type { OjtCertificationDto } from '../types/ojt.types';
import { compareDateDesc } from '@/shared/lib/date';

export const getLatestOjtCertification = (
  certifications?: OjtCertificationDto[] | null
) => (
  certifications?.length
    ? [...certifications].sort((left, right) => compareDateDesc(left.issuedAt, right.issuedAt))[0]
    : undefined
);
