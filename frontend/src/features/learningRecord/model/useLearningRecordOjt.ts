import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import type { UserInfo } from '@/features/auth';
import type { PolicyEntity } from '@/features/companySetting';
import {
  calculateOjtProgressPercent,
  getLatestOjtCertification,
  getOjtProgressBarPercent,
  getRoundedOjtProgressPercent,
  isOjtProgressComplete,
  type OjtCertificateData,
  type OjtCertificationDto,
  type OjtProgressDto,
  ojtApi,
} from '@/features/ojt';

interface UseLearningRecordOjtOptions {
  userInfo?: UserInfo | null;
  isCompanyMember: boolean;
  refreshKey?: string;
}

export function useLearningRecordOjt({
  userInfo,
  isCompanyMember,
  refreshKey,
}: UseLearningRecordOjtOptions) {
  const [ojtProgress, setOjtProgress] = useState<OjtProgressDto | null>(null);
  const [ojtPolicy, setOjtPolicy] = useState<PolicyEntity | null>(null);
  const [ojtCertifications, setOjtCertifications] = useState<OjtCertificationDto[]>([]);
  const [isOjtLoading, setIsOjtLoading] = useState(false);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [certificateData, setCertificateData] = useState<OjtCertificateData | null>(null);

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
      } catch {
        setOjtProgress(null);
        setOjtPolicy(null);
        setOjtCertifications([]);
        toast.error('OJT 진행 정보를 불러오는데 실패했습니다.');
      } finally {
        setIsOjtLoading(false);
      }
    };

    fetchOjt();
  }, [isCompanyMember, userInfo?.userId, refreshKey]);

  const ojtProgressPercent = useMemo(() => {
    if (!ojtProgress || !ojtPolicy) return 0;
    return calculateOjtProgressPercent(ojtProgress, ojtPolicy, { precision: 1 });
  }, [ojtProgress, ojtPolicy]);

  const handleOpenCertificate = () => {
    if (!ojtCertifications.length) {
      toast.info('발급된 인증서가 없습니다.');
      return;
    }

    const latest = getLatestOjtCertification(ojtCertifications);
    if (!latest) return;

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

  return {
    ojtProgress,
    ojtPolicy,
    isOjtLoading,
    ojtProgressBarPercent: getOjtProgressBarPercent(ojtProgressPercent),
    roundedOjtProgressPercent: getRoundedOjtProgressPercent(ojtProgressPercent),
    canShowOjtCertificate: isOjtProgressComplete(ojtProgressPercent) && ojtCertifications.length > 0,
    handleOpenCertificate,
    isCertModalOpen,
    setIsCertModalOpen,
    certificateData,
  };
}
