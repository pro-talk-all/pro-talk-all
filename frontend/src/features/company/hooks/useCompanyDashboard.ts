import { useState } from 'react';
import { toast } from 'sonner';
import { companyApi } from '../api/companyApi';
import { useCompanyDashboardData } from './useCompanyDashboardData';
import {
  buildDashboardEmployeeDetail,
  DASHBOARD_ITEMS_PER_PAGE,
  type DashboardEmployeeData,
} from '../model/dashboard';
import type { EmployeeDetailData } from '../model/employeeDetail';
import { ojtApi } from '@/features/ojt';
import { getTotalPages, paginateItems } from '@/shared/lib/pagination';

interface UseCompanyDashboardOptions {
  companyId?: string;
}

const getEmployeeDashboardRequirements = async (policyId?: string) => {
  if (!policyId) {
    return { reqDecCount: 0, reqSimulCount: 0 };
  }

  try {
    const policy = await ojtApi.getCompanyOjtPolicyById(policyId);
    return {
      reqDecCount: policy.reqDecCount,
      reqSimulCount: policy.reqSimulCount,
    };
  } catch {
    return { reqDecCount: 0, reqSimulCount: 0 };
  }
};

export function useCompanyDashboard({ companyId }: UseCompanyDashboardOptions = {}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeDetailData | null>(null);
  const { employees, isLoading, error } = useCompanyDashboardData(companyId);

  const handleEmployeeClick = async (employee: DashboardEmployeeData) => {
    if (!companyId) return;

    try {
      const detail = await companyApi.getEmployeeDetail(companyId, employee.id);
      const requirements = await getEmployeeDashboardRequirements(employee.policyId);
      setSelectedEmployee(buildDashboardEmployeeDetail(employee, detail, requirements));
      setIsModalOpen(true);
    } catch {
      toast.error('직원 상세 정보를 불러오는데 실패했습니다.');
    }
  };

  const totalPages = getTotalPages(employees.length, DASHBOARD_ITEMS_PER_PAGE);
  const paginatedEmployees = paginateItems(employees, currentPage, DASHBOARD_ITEMS_PER_PAGE);

  return {
    employees,
    paginatedEmployees,
    totalPages,
    currentPage,
    setCurrentPage,
    isLoading,
    error,
    isModalOpen,
    setIsModalOpen,
    selectedEmployee,
    handleEmployeeClick,
  };
}
