import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { policyApi } from '../api/policyApi';
import {
  organizeCompanyPolicies,
  type CompanyPolicy,
  type CompanyPolicyInput,
} from '../model/policy';

export function useCompanySetting() {
  const [cultureFit, setCultureFit] = useState('');
  const [loading, setLoading] = useState(true);
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
  const [isCultureFitModalOpen, setIsCultureFitModalOpen] = useState(false);
  const [currentActivePolicy, setCurrentActivePolicy] = useState<CompanyPolicy | null>(null);
  const [previousPolicies, setPreviousPolicies] = useState<CompanyPolicy[]>([]);

  const fetchPolicies = useCallback(async () => {
    try {
      setLoading(true);
      const response = await policyApi.getPolicies();
      const organizedPolicies = organizeCompanyPolicies(response.policies);

      setCurrentActivePolicy(organizedPolicies.currentActivePolicy);
      setPreviousPolicies(organizedPolicies.previousPolicies);
    } catch {
      toast.error('정책 목록을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCultureFit = useCallback(async () => {
    try {
      const data = await policyApi.getCultureFit();
      setCultureFit(data);
    } catch {
      toast.error('컬쳐핏을 불러오는데 실패했습니다.');
    }
  }, []);

  useEffect(() => {
    fetchPolicies();
    fetchCultureFit();
  }, [fetchPolicies, fetchCultureFit]);

  const handlePolicySubmit = async (newPolicy: CompanyPolicyInput) => {
    try {
      await policyApi.registerPolicy({
        year: newPolicy.year,
        version: newPolicy.version,
        reqDecCount: newPolicy.requiredWordCount,
        reqSimulCount: newPolicy.requiredSimulationCount,
        minScore: newPolicy.minScore,
        effectiveFrom: newPolicy.startDate,
        effectiveTo: newPolicy.endDate,
      });
      toast.success('정책이 등록되었습니다.');
      await fetchPolicies();
    } catch {
      toast.error('정책 등록에 실패했습니다.');
    }
  };

  const handleCultureFitSubmit = async (text: string) => {
    try {
      await policyApi.updateCultureFit(text);
      toast.success('컬쳐핏이 저장되었습니다.');
      await fetchCultureFit();
    } catch {
      toast.error('컬쳐핏 저장에 실패했습니다.');
    }
  };

  return {
    cultureFit,
    loading,
    isPolicyModalOpen,
    setIsPolicyModalOpen,
    isCultureFitModalOpen,
    setIsCultureFitModalOpen,
    currentActivePolicy,
    previousPolicies,
    handlePolicySubmit,
    handleCultureFitSubmit,
  };
}
