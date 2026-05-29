import type { PolicyEntity } from '@/features/companySetting';
import { clampPercent } from '@/shared/lib/number';
import type { OjtProgressDto } from '../types/ojt.types';

type OjtProgressInput = Pick<OjtProgressDto, 'passDeckCount' | 'simulCount' | 'totalScore'>;
type OjtPolicyInput = Pick<PolicyEntity, 'reqDecCount' | 'reqSimulCount' | 'minScore'>;

interface CalculateOjtProgressPercentOptions {
  precision?: number;
}

const toPercent = (current: number | null | undefined, required: number) => {
  if (required <= 0) return 100;
  return clampPercent(((current ?? 0) / required) * 100);
};

const roundToPrecision = (value: number, precision: number) => {
  const multiplier = 10 ** precision;
  return Math.round(value * multiplier) / multiplier;
};

export const calculateOjtProgressPercent = (
  progress: OjtProgressInput,
  policy: OjtPolicyInput,
  options: CalculateOjtProgressPercentOptions = {}
) => {
  const progressParts = [
    toPercent(progress.passDeckCount, policy.reqDecCount),
    toPercent(progress.simulCount, policy.reqSimulCount),
    toPercent(progress.totalScore, policy.minScore),
  ];

  const percent = progressParts.reduce((sum, value) => sum + value, 0) / progressParts.length;

  return options.precision == null ? percent : roundToPrecision(percent, options.precision);
};

export const isOjtProgressComplete = (progressPercent: number) => progressPercent >= 100;

export const getBoundedOjtProgressCount = (
  current: number | null | undefined,
  required: number
) => Math.min(current ?? 0, required);

export const getOjtProgressBarPercent = (progressPercent: number) =>
  clampPercent(progressPercent);

export const getRoundedOjtProgressPercent = (progressPercent: number) =>
  Math.round(getOjtProgressBarPercent(progressPercent));

export const formatOjtProgressPercent = (
  progressPercent: number,
  precision = 1
) => `${getOjtProgressBarPercent(progressPercent).toFixed(precision)}%`;
