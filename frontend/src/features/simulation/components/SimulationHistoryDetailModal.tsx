import { useSimulationHistoryDetail } from '../model/useSimulationHistoryDetail';
import {
  SimulationDetailEmptyState,
  SimulationDetailHeader,
} from './SimulationHistoryDetailSections';
import { ScenarioInfoCard, WrittenMailCard } from './SimulationHistoryMailCards';
import { FeedbackCard, ScoreRadarCard, TotalScoreCard } from './SimulationHistoryScoreCards';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';

interface SimulationHistoryDetailModalProps {
  simulAttemptId: string;
  onClose: () => void;
}

export function SimulationHistoryDetailModal({ simulAttemptId, onClose }: SimulationHistoryDetailModalProps) {
  const { detail, isLoading, error } = useSimulationHistoryDetail(simulAttemptId);

  if (!simulAttemptId) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[84vh] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <SimulationDetailHeader
          detail={detail}
          isLoading={isLoading}
          error={error}
          onClose={onClose}
        />

        <div className="flex-1 overflow-y-auto p-6 pb-10 bg-p-gray-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <LoadingSpinner size="lg" />
            </div>
          ) : detail ? (
            <div className="space-y-8">
              <TotalScoreCard detail={detail} />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <ScenarioInfoCard detail={detail} />
                  <WrittenMailCard detail={detail} />
                </div>

                <div className="space-y-6">
                  <ScoreRadarCard detail={detail} />
                  <FeedbackCard detail={detail} />
                </div>
              </div>
            </div>
          ) : (
            <SimulationDetailEmptyState error={error} />
          )}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/95 to-white/0" />
      </div>
    </div>
  );
}
