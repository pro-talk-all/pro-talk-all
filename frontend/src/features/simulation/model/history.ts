import type { SimulationResultResponseDto } from '../types/simulation.types';
import { isSameCalendarDate, isValidDate, toDate } from '@/shared/lib/date';

export type SimulationHistoryRecord = SimulationResultResponseDto;

const isSimulationRecordOnDate = (
  record: SimulationHistoryRecord,
  selectedDate: Date
) => {
  if (!record.createdAt) return false;

  const recordDate = toDate(record.createdAt);
  return isValidDate(recordDate) && isSameCalendarDate(recordDate, selectedDate);
};

export const filterSimulationHistoryByDate = (
  records: SimulationHistoryRecord[],
  selectedDate?: Date | null
) => {
  if (!selectedDate) return records;

  return records.filter((record) => isSimulationRecordOnDate(record, selectedDate));
};
