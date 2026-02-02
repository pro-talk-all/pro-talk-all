import { useState, useEffect } from 'react';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { companyApi } from '@/features/company/api/companyApi';
import type { EmployeeSummaryDto } from '@/features/company/types/company.types';
import type { DashboardEmployeeData } from './types';
import type { EmployeeDetailData } from '../EmployeeDetailModal';

// API 응답을 프론트엔드 타입으로 변환
const mapEmployeeToData = (employee: EmployeeSummaryDto): DashboardEmployeeData => {
  return {
    id: employee.userId,
    employeeId: employee.userId.slice(0, 8), // UUID 앞 8자리를 사원번호로 사용
    name: employee.name,
    progress: 0, // TODO: 백엔드에서 점수 API 추가 시 연동
    comprehension: 0,
    accuracy: 0,
    mannerScore: 0,
    expression: 0,
    clarity: 0,
    learnedWords: 0,
    completedSimulations: 0,
  };
};

export function useDashboard() {
  const userInfo = useAuthStore((state) => state.userInfo);

  const [employees, setEmployees] = useState<DashboardEmployeeData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeDetailData | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      const companyId = userInfo?.company?.companyId;
      if (!companyId) {
        setIsLoading(false);
        setError('기업 정보를 찾을 수 없습니다.');
        return;
      }

      try {
        setIsLoading(true);
        const response = await companyApi.getEmployees(companyId);
        const mappedEmployees = response.employees.map(mapEmployeeToData);
        setEmployees(mappedEmployees);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch employees:', err);
        setError('직원 목록을 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployees();
  }, [userInfo?.company?.companyId]);

  const handleEmployeeClick = async (employee: DashboardEmployeeData) => {
    const companyId = userInfo?.company?.companyId;
    if (!companyId) return;

    try {
      const detail = await companyApi.getEmployeeDetail(companyId, employee.id);
      setSelectedEmployee({
        employeeId: employee.employeeId,
        name: detail.name,
        comprehension: 0,
        accuracy: 0,
        mannerScore: Math.round(detail.mannerTemp),
        expression: 0,
        clarity: 0,
        learnedWords: 0,
        completedSimulations: 0,
      });
      setIsModalOpen(true);
    } catch (err) {
      console.error('Failed to fetch employee detail:', err);
    }
  };

  const totalPages = Math.ceil(employees.length / itemsPerPage);
  const paginatedEmployees = employees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
    handleEmployeeClick
  };
}
