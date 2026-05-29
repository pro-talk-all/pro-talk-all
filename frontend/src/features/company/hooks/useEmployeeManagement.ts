import { useState } from 'react';
import { toast } from 'sonner';
import { companyApi } from '../api/companyApi';
import { useEmployeeManagementData } from './useEmployeeManagementData';
import {
  EMPLOYEE_MANAGEMENT_ITEMS_PER_PAGE,
  filterEmployeeManagementItems,
  getIsEmployeeConfirmProcessing,
  markEmployeeCompleted,
  type CompanyEmployeeManagementItem,
  type PendingEmployeeConfirmation,
} from '../model/employeeManagement';
import {
  getLatestOjtCertification,
  ojtApi,
  type OjtCertificateData,
} from '@/features/ojt';
import { getTotalPages, paginateItems } from '@/shared/lib/pagination';
import { getCurrentIsoTimestamp } from '@/shared/lib/time';

interface UseEmployeeManagementOptions {
  companyId?: string;
  companyName?: string;
}

export function useEmployeeManagement({
  companyId,
  companyName = '회사',
}: UseEmployeeManagementOptions = {}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [certifyingId, setCertifyingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [certificateData, setCertificateData] = useState<OjtCertificateData | null>(null);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingEmployeeConfirmation>(null);
  const { employees, setEmployees, isLoading, error } = useEmployeeManagementData(companyId);

  const handleSearchTermChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const filteredEmployees = filterEmployeeManagementItems(employees, searchTerm);

  const totalPages = getTotalPages(filteredEmployees.length, EMPLOYEE_MANAGEMENT_ITEMS_PER_PAGE);
  const paginatedEmployees = paginateItems(filteredEmployees, currentPage, EMPLOYEE_MANAGEMENT_ITEMS_PER_PAGE);

  const handleDeleteEmployee = async (employee: CompanyEmployeeManagementItem) => {
    if (!companyId) {
      toast.error('기업 정보를 찾을 수 없습니다.');
      setPendingConfirmation(null);
      return;
    }

    try {
      setDeletingId(employee.id);
      await companyApi.removeEmployee(companyId, employee.id);
      setEmployees((prev) => prev.filter((currentEmployee) => currentEmployee.id !== employee.id));
      toast.success('직원을 삭제했습니다.');
    } catch {
      toast.error('직원 삭제에 실패했습니다.');
    } finally {
      setDeletingId(null);
      setPendingConfirmation(null);
    }
  };

  const handleCertifyEmployee = async (employee: CompanyEmployeeManagementItem) => {
    if (!companyId || !employee.policyId) {
      toast.error('수료 처리에 필요한 정보를 찾을 수 없습니다.');
      setPendingConfirmation(null);
      return;
    }

    try {
      setCertifyingId(employee.id);

      await ojtApi.issueCertification({
        userId: employee.id,
        policyId: employee.policyId,
        finalScore: employee.ojtProgressPercentage,
      });

      const certResponse = await ojtApi.getUserCertifications(employee.id);
      const latestCert = getLatestOjtCertification(certResponse.certifications);

      setEmployees((prev) => markEmployeeCompleted(prev, employee.id));

      setCertificateData({
        employeeName: employee.name,
        companyName,
        issuedAt: latestCert?.issuedAt ?? getCurrentIsoTimestamp(),
        certificationId: latestCert?.certificationId ?? '-',
        policyId: latestCert?.policyId ?? employee.policyId,
        finalScore: employee.ojtProgressPercentage,
      });
      setIsCertificateOpen(true);

      toast.success(`${employee.name}님 수료 인증서가 발급되었습니다.`);
    } catch {
      toast.error('수료 처리에 실패했습니다.');
    } finally {
      setCertifyingId(null);
      setPendingConfirmation(null);
    }
  };

  const handleConfirmAction = async () => {
    if (!pendingConfirmation) return;

    if (pendingConfirmation.type === 'delete') {
      await handleDeleteEmployee(pendingConfirmation.employee);
      return;
    }

    await handleCertifyEmployee(pendingConfirmation.employee);
  };

  const requestDeleteEmployee = (employee: CompanyEmployeeManagementItem) => {
    setPendingConfirmation({ type: 'delete', employee });
  };

  const requestCertifyEmployee = (employee: CompanyEmployeeManagementItem) => {
    setPendingConfirmation({ type: 'certify', employee });
  };

  const isConfirmProcessing = getIsEmployeeConfirmProcessing(
    pendingConfirmation,
    deletingId,
    certifyingId
  );

  return {
    searchTerm,
    handleSearchTermChange,
    paginatedEmployees,
    totalPages,
    currentPage,
    setCurrentPage,
    isLoading,
    error,
    deletingId,
    certifyingId,
    certificateData,
    isCertificateOpen,
    setIsCertificateOpen,
    pendingConfirmation,
    setPendingConfirmation,
    handleConfirmAction,
    requestDeleteEmployee,
    requestCertifyEmployee,
    isConfirmProcessing,
  };
}
