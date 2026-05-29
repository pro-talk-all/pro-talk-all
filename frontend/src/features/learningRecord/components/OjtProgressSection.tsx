import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { formatDotDateValue } from '@/shared/lib/date';
import type { PolicyEntity } from '@/features/companySetting';
import { getBoundedOjtProgressCount, type OjtProgressDto } from '@/features/ojt';

interface OjtProgressSectionProps {
  ojtProgress: OjtProgressDto | null;
  ojtPolicy: PolicyEntity | null;
  isOjtLoading: boolean;
  ojtProgressBarPercent: number;
  roundedOjtProgressPercent: number;
  canShowOjtCertificate: boolean;
  onOpenCertificate: () => void;
}

export function OjtProgressSection({
  ojtProgress,
  ojtPolicy,
  isOjtLoading,
  ojtProgressBarPercent,
  roundedOjtProgressPercent,
  canShowOjtCertificate,
  onOpenCertificate,
}: OjtProgressSectionProps) {
  return (
    <section className="w-full">
      <h1 className="font-nexon text-2xl font-bold text-p-black mb-4">OJT 진행 현황</h1>

      {isOjtLoading ? (
        <div className="py-10 flex items-center justify-center">
          <LoadingSpinner size="md" />
        </div>
      ) : !ojtProgress || !ojtPolicy ? (
        <div className="py-8 text-sm text-gray-500">진행 중인 OJT 정보가 없습니다.</div>
      ) : (
        <div className="rounded-2xl bg-p-white p-4">
          <div className="hidden md:grid grid-cols-[1.6fr_1fr_1fr_1fr_1.5fr_1.2fr_0.9fr] px-4 py-3 text-sm font-semibold text-gray-800">
            <div>교육명</div>
            <div>필수 학습 단어</div>
            <div>시뮬레이션</div>
            <div>총점</div>
            <div>달성도</div>
            <div>유효기간</div>
            <div className="text-right">증명서</div>
          </div>

          <div className="rounded-xl bg-p-gray-2 p-4 md:p-5 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_1fr_1.5fr_1.2fr_0.9fr] gap-3 items-center text-sm">
              <div className="font-semibold text-gray-900">{`${ojtPolicy.year}년도 ${ojtPolicy.version}`}</div>

              <div className="text-gray-900">
                {getBoundedOjtProgressCount(ojtProgress.passDeckCount, ojtPolicy.reqDecCount)} / {ojtPolicy.reqDecCount}
              </div>

              <div className="text-gray-900">
                {getBoundedOjtProgressCount(ojtProgress.simulCount, ojtPolicy.reqSimulCount)} / {ojtPolicy.reqSimulCount}
              </div>

              <div className="text-gray-900">{ojtProgress.totalScore} / 100</div>

              <div className="flex items-center gap-3">
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gray-600 rounded-full transition-all duration-500"
                    style={{ width: `${ojtProgressBarPercent}%` }}
                  />
                </div>
                <span className="font-semibold text-gray-900 min-w-[42px]">{roundedOjtProgressPercent}%</span>
              </div>

              <div className="text-gray-900">
                {formatDotDateValue(ojtPolicy.effectiveFrom)} ~ {formatDotDateValue(ojtPolicy.effectiveTo)}
              </div>

              <div className="md:text-right">
                {canShowOjtCertificate ? (
                  <button
                    type="button"
                    onClick={onOpenCertificate}
                    className="px-4 py-2 rounded-xl bg-gray-300 hover:bg-gray-400 text-gray-900 font-semibold transition-colors"
                  >
                    보기
                  </button>
                ) : (
                  <span className="text-gray-500 font-semibold">미충족</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
