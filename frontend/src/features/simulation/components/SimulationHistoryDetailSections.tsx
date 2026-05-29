import { AlertCircle, X } from 'lucide-react';
import type { SimulationResultDetailResponseDto } from '../types/simulation.types';

interface SimulationDetailHeaderProps {
  detail: SimulationResultDetailResponseDto | null;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
}

export function SimulationDetailHeader({
  detail,
  isLoading,
  error,
  onClose,
}: SimulationDetailHeaderProps) {
  return (
    <div className="flex items-start justify-between px-8 pt-6 p-3 border-b border-gray-100 bg-gray-50/50">
      <div>
        <h2 className="text-xl font-bold text-gray-900 font-nexon">시뮬레이션 상세 결과</h2>
        <p className="text-sm text-gray-500 mt-1">
          {isLoading ? '로딩 중...' : detail ? detail.userSubject : error ?? '기록을 불러올 수 없습니다.'}
        </p>
      </div>
      <button
        onClick={onClose}
        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
}

export function SimulationDetailEmptyState({ error }: { error: string | null }) {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
      <AlertCircle className="w-12 h-12 mb-3 opacity-20" />
      <p>{error ?? '상세 정보를 찾을 수 없습니다.'}</p>
    </div>
  );
}
