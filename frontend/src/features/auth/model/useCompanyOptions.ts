import { useEffect, useMemo, useState } from 'react';
import { companyApi, filterCompaniesByName, type CompanyDto } from '@/features/company';
import type { MemberType } from './signup';

interface UseCompanyOptionsOptions {
  memberType: MemberType;
  companyName: string;
  setApiError: (message: string | null) => void;
}

const isCorporateMember = (memberType: MemberType) => memberType === 'corporate';

export function useCompanyOptions({
  memberType,
  companyName,
  setApiError,
}: UseCompanyOptionsOptions) {
  const [companies, setCompanies] = useState<CompanyDto[]>([]);
  const [isCompanyListLoading, setIsCompanyListLoading] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);

  useEffect(() => {
    const fetchCompanies = async () => {
      if (!isCorporateMember(memberType) || companies.length > 0) return;

      try {
        setIsCompanyListLoading(true);
        const response = await companyApi.getCompanies();
        setCompanies(response.companies ?? []);
      } catch {
        setApiError('기업 목록을 불러오는데 실패했습니다.');
      } finally {
        setIsCompanyListLoading(false);
      }
    };

    void fetchCompanies();
  }, [companies.length, memberType, setApiError]);

  const filteredCompanies = useMemo(
    () => filterCompaniesByName(companies, companyName),
    [companies, companyName]
  );

  return {
    filteredCompanies,
    isCompanyListLoading,
    isCompanyDropdownOpen,
    setIsCompanyDropdownOpen,
  };
}
