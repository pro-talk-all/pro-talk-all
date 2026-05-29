import { useEffect, useState } from 'react';
import { companyApi } from '../api/companyApi';
import {
  buildEmployeeManagementItems,
  type CompanyEmployeeManagementItem,
} from '../model/employeeManagement';
import { policyApi } from '@/features/companySetting';
import { ojtApi } from '@/features/ojt';

export function useEmployeeManagementData(companyId?: string) {
  const [employees, setEmployees] = useState<CompanyEmployeeManagementItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      if (!companyId) {
        setIsLoading(false);
        setError('기업 정보를 찾을 수 없습니다.');
        return;
      }

      try {
        setIsLoading(true);

        const [employeeResponse, policyResponse, progressResponse] = await Promise.all([
          companyApi.getEmployees(companyId),
          policyApi.getPolicies().catch(() => ({ policies: [] })),
          ojtApi.getCompanyOjtProgressList().catch(() => ({ progressList: [] })),
        ]);

        setEmployees(buildEmployeeManagementItems(
          employeeResponse.employees,
          policyResponse.policies,
          progressResponse.progressList
        ));
        setError(null);
      } catch {
        setError('직원 목록을 불러오는 데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployees();
  }, [companyId]);

  return {
    employees,
    setEmployees,
    isLoading,
    error,
  };
}
