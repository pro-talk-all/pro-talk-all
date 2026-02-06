import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, Calendar as CalendarIcon, Info } from 'lucide-react';
import { YearlyCalendar } from '@/shared/ui/yearly-calendar';
import { DatePickerPopup } from '@/shared/ui/date-picker-popup';
import { TooltipInfo } from '@/shared/ui/tooltip-info';
import { WaveTemperature } from '@/shared/ui/wave-temperature';
import { PentagonChart } from '@/shared/ui/pentagon-chart';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { learningStatisticsApi, type LearningStatisticsResponseDto } from '@/features/learningRecord/api/learningStatisticsApi';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { ojtApi, type OjtCertificationDto, type OjtProgressDto } from '@/features/ojt/api/ojtApi';
import type { PolicyEntity } from '@/features/companySetting/api/policyApi';
import { OjtCertificationModal, type OjtCertificateData } from '@/pages/companyAdmin/OjtCertificationModal';
import { toast } from 'sonner';

interface SkillData {
  name: string;
  score: number;
  description: string;
}

interface CircularProgressProps {
  score: number;
  size?: number;
}

const CircularProgress: React.FC<CircularProgressProps> = ({ score, size = 52 }) => {
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90">
        <circle
          className="text-gray-100"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
        <circle
          className="text-primary"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-900">
        {score}
      </span>
    </div>
  );
};

const formatDate = (dateString?: string) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
};

const calcOjtProgressPercent = (progress: OjtProgressDto, policy: PolicyEntity) => {
  let sum = 0;
  let count = 0;

  const deckPercent = policy.reqDecCount > 0
    ? Math.min((progress.passDeckCount ?? 0) / policy.reqDecCount, 1) * 100
    : 100;
  sum += deckPercent;
  count += 1;

  const simulPercent = policy.reqSimulCount > 0
    ? Math.min((progress.simulCount ?? 0) / policy.reqSimulCount, 1) * 100
    : 100;
  sum += simulPercent;
  count += 1;

  const scorePercent = policy.minScore > 0
    ? Math.min((progress.totalScore ?? 0) / policy.minScore, 1) * 100
    : 100;
  sum += scorePercent;
  count += 1;

  return count > 0 ? Math.round((sum / count) * 10) / 10 : 0;
};

export const LearningRecordPage: React.FC = () => {
  const { userInfo } = useAuthStore();
  const location = useLocation();
  const isCompanyMember = Boolean(userInfo?.company?.companyId);

  const [analysisDate, setAnalysisDate] = useState<Date | undefined>(new Date());
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  const [statistics, setStatistics] = useState<LearningStatisticsResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isMannerTooltipOpen, setIsMannerTooltipOpen] = useState(false);
  const mannerTooltipRef = useRef<HTMLDivElement>(null);

  const [ojtProgress, setOjtProgress] = useState<OjtProgressDto | null>(null);
  const [ojtPolicy, setOjtPolicy] = useState<PolicyEntity | null>(null);
  const [ojtCertifications, setOjtCertifications] = useState<OjtCertificationDto[]>([]);
  const [isOjtLoading, setIsOjtLoading] = useState(false);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [certificateData, setCertificateData] = useState<OjtCertificateData | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setIsDatePickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchStatistics = async () => {
      if (!userInfo?.userId) {
        setError('사용자 정보를 찾을 수 없습니다.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const data = await learningStatisticsApi.getLearningStatistics(userInfo.userId);
        setStatistics(data);
      } catch (err) {
        console.error('Failed to fetch learning statistics:', err);
        setError('학습 기록을 불러오는 데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStatistics();
  }, [userInfo?.userId, location.key]);

  useEffect(() => {
    const fetchOjt = async () => {
      if (!isCompanyMember || !userInfo?.userId) return;

      try {
        setIsOjtLoading(true);

        const progressResponse = await ojtApi.getUserOjtProgress(userInfo.userId);
        const latestProgress = progressResponse.progressList?.[0] ?? null;
        setOjtProgress(latestProgress);

        if (latestProgress?.policyId) {
          const policy = await ojtApi.getCompanyOjtPolicyById(latestProgress.policyId);
          setOjtPolicy(policy);
        } else {
          setOjtPolicy(null);
        }

        try {
          const certResponse = await ojtApi.getUserCertifications(userInfo.userId);
          setOjtCertifications(certResponse.certifications ?? []);
        } catch {
          setOjtCertifications([]);
        }
      } catch (err) {
        console.error('Failed to fetch OJT progress:', err);
      } finally {
        setIsOjtLoading(false);
      }
    };

    fetchOjt();
  }, [isCompanyMember, userInfo?.userId, location.key]);

  const isSameDate = (logDateStr: string, targetDate: Date) => {
    const [y, m, d] = logDateStr.split('-').map(Number);
    return y === targetDate.getFullYear() && (m - 1) === targetDate.getMonth() && d === targetDate.getDate();
  };

  const streakDays = statistics?.streakDays || 0;
  const temperature = userInfo?.mannerTemp ?? 36.5;

  let displayedLearnedWords = 0;
  let displayedCompletedSimulations = 0;
  if (analysisDate) {
    const targetLog = statistics?.studiedLogs?.find((log) => isSameDate(log.date, analysisDate));
    if (targetLog) {
      displayedLearnedWords = targetLog.correctVocabCount;
      displayedCompletedSimulations = targetLog.simulationCount;
    }
  } else {
    displayedLearnedWords = statistics?.totalVocabCount || 0;
    displayedCompletedSimulations = statistics?.totalSimulCount || 0;
  }

  const skills: SkillData[] = statistics ? [
    { name: '이해력', score: statistics.scoreComprehension, description: '말이나 글의 핵심을 정확히 이해하고 파악하는 능력입니다.' },
    { name: '정확성', score: statistics.scoreAccuracy, description: '문법과 표현을 상황에 맞게 정확히 사용하는 능력입니다.' },
    { name: '공적 매너', score: statistics.scoreEtiquette, description: '공식 상황에서 적절한 말투와 태도를 유지하는 능력입니다.' },
    { name: '표현력', score: statistics.scoreExpression, description: '의도를 풍부하고 자연스럽게 전달하는 능력입니다.' },
    { name: '명확성', score: statistics.scoreClarity, description: '핵심을 모호함 없이 명확하게 전달하는 능력입니다.' },
  ] : [];

  const chartData = skills.map((s) => s.score);
  const chartLabels = skills.map((s) => s.name);
  const studiedLogs = statistics?.studiedLogs || [];

  const ojtProgressPercent = useMemo(() => {
    if (!ojtProgress || !ojtPolicy) return 0;
    return calcOjtProgressPercent(ojtProgress, ojtPolicy);
  }, [ojtProgress, ojtPolicy]);

  const handleOpenCertificate = () => {
    if (!ojtCertifications.length) {
      toast.info('발급된 인증서가 없습니다.');
      return;
    }

    const latest = [...ojtCertifications].sort(
      (a, b) => new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime()
    )[0];

    setCertificateData({
      employeeName: userInfo?.name ?? '사용자',
      companyName: userInfo?.company?.companyName ?? '회사',
      issuedAt: latest.issuedAt,
      certificationId: latest.certificationId,
      policyId: ojtProgress?.policyId ?? ojtPolicy?.policyId ?? '-',
      finalScore: latest.finalScore ?? ojtProgress?.totalScore ?? 0,
    });
    setIsCertModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-600">학습 기록을 불러오는 중...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1600px] mx-auto">

      <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-p-blue-light rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-p-blue-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
          </div>
          <h1 className="font-nexon text-2xl font-bold text-p-black">학습 기록</h1>
      </div>


      <section className="w-full lg:h-[38%] lg:min-h-[280px] flex flex-col lg:flex-row gap-4 mb-12">
        <div className="bf- w-full lg:w-[30%] lg:min-w-[260px] flex flex-col sm:flex-row lg:flex-col gap-4">
          <div className="bg-p-white rounded-2xl shadow-custom border border-gray-200 flex-1 p-5 flex flex-col justify-center min-h-[120px]">
            <div className="flex items-start justify-between mb-2">
              <span className="text-2xl">🔥</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">연속 학습 {streakDays} 일째</h3>
            <p className="font-medium text-sm text-p-gray-6">학습 습관을 유지하고 있어요</p>
          </div>

          <div className="bg-p-white rounded-[10px] shadow-custom border border-gray-200 flex-1 relative flex flex-col z-10 min-h-[120px]">
            <div className="p-5 z-20">
              <div className="flex items-center gap-1 mb-4 relative z-30" ref={mannerTooltipRef}>
                <span className="text-sm text-p-gray-6 font-medium">현재 매너 온도</span>
                <button
                  onClick={() => setIsMannerTooltipOpen(!isMannerTooltipOpen)}
                  className="p-0.5 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <Info className="w-4 h-4 text-gray-400 cursor-help" />
                </button>
                <TooltipInfo
                  title="매너온도 정보"
                  description="이해력, 정확성, 공적 매너, 표현력, 명확성 점수를 기반으로 산출됩니다."
                  isOpen={isMannerTooltipOpen}
                  onClose={() => setIsMannerTooltipOpen(false)}
                  className="bottom-full left-[85px] mb-2"
                />
              </div>
              <div className="text-4xl font-bold text-primary">{temperature}°C</div>
            </div>
            <div className="absolute inset-0 overflow-hidden rounded-[10px]">
              <WaveTemperature temperature={temperature} className="absolute inset-0" />
            </div>
          </div>
        </div>

        <div className="bg-p-white rounded-[10px] shadow-custom border border-gray-200 flex-1 p-4 flex items-center overflow-hidden min-h-[200px]">
          <YearlyCalendar year={new Date().getFullYear()} studiedLogs={studiedLogs} className="w-full" />
        </div>
      </section>

      <section className="flex-1 flex flex-col gap-3 lg:min-h-[480px] mb-12">
        <div className="flex flex-wrap justify-between items-center gap-2 shrink-0 mb-4">
          <h1 className="font-nexon text-2xl font-bold text-p-black">사용자 분석 기록</h1>
          <div className="flex gap-2">
            <div className="relative" ref={datePickerRef}>
              <button
                onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs text-gray-700 hover:bg-gray-50 transition shadow-sm"
              >
                <CalendarIcon className="w-3.5 h-3.5" />
                {analysisDate
                  ? `${analysisDate.getFullYear()}.${String(analysisDate.getMonth() + 1).padStart(2, '0')}.${String(analysisDate.getDate()).padStart(2, '0')}`
                  : '날짜 선택'}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {isDatePickerOpen && (
                <DatePickerPopup
                  selected={analysisDate}
                  onSelect={setAnalysisDate}
                  onClose={() => setIsDatePickerOpen(false)}
                />
              )}
            </div>
            <button
              onClick={() => setAnalysisDate(undefined)}
              className={`bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs text-gray-700 hover:bg-gray-50 transition font-medium shadow-sm ${!analysisDate ? 'bg-gray-100 font-bold' : ''}`}
            >
              전체
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row w-full gap-4 flex-1 min-h-0">
          <div className="flex flex-col gap-4 w-full lg:w-[60%]">
            <div className="grid grid-cols-2 gap-4 shrink-0">
              <div className="bg-p-white rounded-[10px] shadow-custom border border-gray-200 px-5 py-4 flex flex-col justify-center">
                <p className="text-xs text-gray-500 mb-1">맞힌 단어</p>
                <div className="text-2xl font-bold text-gray-900">{displayedLearnedWords}개</div>
              </div>
              <div className="bg-p-white rounded-[10px] shadow-custom border border-gray-200 px-5 py-4 flex flex-col justify-center">
                <p className="text-xs text-gray-500 mb-1">완료한 시뮬레이션</p>
                <div className="text-2xl font-bold text-gray-900">{displayedCompletedSimulations}개</div>
              </div>
            </div>

            <div className="bg-p-white rounded-[10px] shadow-custom border border-gray-200 flex-1 flex items-center justify-center relative min-h-[280px] lg:min-h-0 p-4">
              <PentagonChart data={chartData} labels={chartLabels} />
            </div>
          </div>

          <div className="bg-p-white rounded-[10px] shadow-custom border border-gray-200 w-full lg:w-[40%] flex flex-col justify-center p-5 gap-0 overflow-y-auto min-h-[300px] lg:min-h-0">
            {skills.map((skill, index) => (
              <div key={index} className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0 last:pb-0 first:pt-0">
                <CircularProgress score={skill.score} size={48} />
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-bold text-primary mb-0.5">{skill.name}</h4>
                  <p className="text-[11px] text-gray-500 leading-tight line-clamp-2">{skill.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isCompanyMember && (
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
                    {Math.min(ojtProgress.passDeckCount ?? 0, ojtPolicy.reqDecCount)} / {ojtPolicy.reqDecCount}
                  </div>

                  <div className="text-gray-900">
                    {Math.min(ojtProgress.simulCount ?? 0, ojtPolicy.reqSimulCount)} / {ojtPolicy.reqSimulCount}
                  </div>

                  <div className="text-gray-900">{ojtProgress.totalScore} / 100</div>

                  <div className="flex items-center gap-3">
                    <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gray-600 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(ojtProgressPercent, 100)}%` }}
                      />
                    </div>
                    <span className="font-semibold text-gray-900 min-w-[42px]">{Math.round(ojtProgressPercent)}%</span>
                  </div>

                  <div className="text-gray-900">
                    {formatDate(ojtPolicy.effectiveFrom)} ~ {formatDate(ojtPolicy.effectiveTo)}
                  </div>

                  <div className="md:text-right">
                    {ojtProgressPercent >= 100 && ojtCertifications.length > 0 ? (
                      <button
                        onClick={handleOpenCertificate}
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
      )}
      <OjtCertificationModal
        isOpen={isCertModalOpen}
        data={certificateData}
        onClose={() => setIsCertModalOpen(false)}
      />
    </div>
  );
};

export default LearningRecordPage;
