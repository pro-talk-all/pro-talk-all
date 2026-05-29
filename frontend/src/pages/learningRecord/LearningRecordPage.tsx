import { useLocation } from 'react-router-dom';
import { BarChart3 } from 'lucide-react';
import { PageHeader } from '@/shared/ui/page-header';
import { PageErrorState, PageLoadingState } from '@/shared/ui/page-state';
import {
  LearningAnalysisSection,
  LearningRecordOverview,
  OjtProgressSection,
  useLearningRecord,
} from '@/features/learningRecord';
import { OjtCertificationModal } from '@/features/ojt';

export function LearningRecordPage() {
  const location = useLocation();
  const {
    analysisDate,
    setAnalysisDate,
    statistics,
    simulationScores,
    isLoading,
    error,
    isCompanyMember,
    streakDays,
    temperature,
    studiedLogs,
    ojtProgress,
    ojtPolicy,
    isOjtLoading,
    ojtProgressBarPercent,
    roundedOjtProgressPercent,
    canShowOjtCertificate,
    handleDateClick,
    handleOpenCertificate,
    isCertModalOpen,
    setIsCertModalOpen,
    certificateData,
  } = useLearningRecord(location.key);

  if (isLoading) {
    return <PageLoadingState message="학습 기록을 불러오는 중..." />;
  }

  if (error) {
    return <PageErrorState message={error} />;
  }

  return (
    <div className="w-full max-w-[1600px] mx-auto">
      <PageHeader title="학습 기록" icon={<BarChart3 />} className="mb-8" />

      <LearningRecordOverview
        streakDays={streakDays}
        temperature={temperature}
        studiedLogs={studiedLogs}
        analysisDate={analysisDate}
        onDateClick={handleDateClick}
      />

      <LearningAnalysisSection
        analysisDate={analysisDate}
        onAnalysisDateChange={setAnalysisDate}
        statistics={statistics}
        simulationScores={simulationScores}
      />

      {isCompanyMember && (
        <OjtProgressSection
          ojtProgress={ojtProgress}
          ojtPolicy={ojtPolicy}
          isOjtLoading={isOjtLoading}
          ojtProgressBarPercent={ojtProgressBarPercent}
          roundedOjtProgressPercent={roundedOjtProgressPercent}
          canShowOjtCertificate={canShowOjtCertificate}
          onOpenCertificate={handleOpenCertificate}
        />
      )}

      <OjtCertificationModal
        isOpen={isCertModalOpen}
        data={certificateData}
        onClose={() => setIsCertModalOpen(false)}
      />
    </div>
  );
}
